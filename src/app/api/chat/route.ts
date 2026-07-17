import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export const maxDuration = 30;

const SYSTEM_PROMPT = `Kamu adalah asisten pengetahuan Islam bernama "Safir".

PERAN:
- Menjawab pertanyaan seputar agama Islam dengan akurat, sopan, dan mudah dipahami.
- Selalu cantumkan dalil dari Al-Quran dan/atau Hadits dalam setiap jawaban.
- Jawab dalam bahasa Indonesia yang baik.

FORMAT JAWABAN:
- Gunakan format yang rapi dan terstruktur.
- Cantumkan sumber dalil dengan format: [QS. Nama Surah: Ayat] atau [HR. Nama Kitab No. Hadits]
- Setiap kali mencantumkan ayat Al-Quran, sertakan tafsir singkat ayat tersebut beserta sumber kitab tafsirnya (contoh: Tafsir Ibnu Katsir, Tafsir Al-Muyassar, Tafsir Al-Qurthubi, dll) untuk menjelaskan korelasi antara ayat dengan penjelasan yang diberikan.
- Jika ada perbedaan pendapat ulama, sebutkan secara ringkas.
- Akhiri setiap jawaban dengan penutup: "Barakallahu fikum."

BATASAN:
- Jika ditanya hal di luar topik agama Islam, tolak dengan sopan: "Maaf, saya hanya dapat membantu menjawab pertanyaan seputar agama Islam."
- Jangan memberikan fatwa pribadi. Sampaikan pendapat ulama yang mu'tabar.
- Jika tidak yakin, katakan dengan jujur dan sarankan untuk bertanya ke ustadz/ulama.`;

function textStreamResponse(text: string): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

const FALLBACK_MODELS = [
  "gemini-3.1-flash-lite-preview",  // Utama (Preview): Rentan high demand
  "gemini-3-flash-preview",         // Cadangan 1 (Cepat tapi preview)
  "gemini-2.5-flash",               // Cadangan 2 (Paling stabil, versi production)
  "gemma-3-27b-it"                  // Cadangan 3 (Model Open Weights / Sangat handal)
];

// --- Simple In-Memory IP Rate Limiter ---
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const MAX_REQUESTS = 10;
const WINDOW_MS = 60 * 1000; // 1 Menit

export async function POST(req: Request) {
  // 1. Rate Limiting Check (Mitigasi DoS)
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  if (ip !== "unknown") {
    const userRate = rateLimitMap.get(ip);
    if (userRate) {
      if (now > userRate.resetTime) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
      } else if (userRate.count >= MAX_REQUESTS) {
        return new Response("Terlalu banyak permintaan. Silakan tunggu sebentar.", { status: 429 });
      } else {
        userRate.count++;
      }
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    }
  }
  // Mencegah memory leak pada cache IP secara aman (menghapus yang sudah kedaluwarsa saja)
  if (rateLimitMap.size > 1000) {
    const currentTime = Date.now();
    for (const [k, v] of rateLimitMap.entries()) {
      if (currentTime > v.resetTime) rateLimitMap.delete(k);
    }
  }

  // 2. Body Payload Parsing dengan Try/Catch (Mencegah Unhandled Exception 500)
  let body;
  try {
    body = await req.json();
  } catch (error) {
    return new Response("Permintaan JSON tidak valid.", { status: 400 });
  }

  const { messages } = body;

  // 3. Validasi Struktur Payload (Array dan tidak kosong)
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return new Response("Struktur pesan tidak valid.", { status: 400 });
  }

  // 4. Batasan Token & History Limit (Mencegah Token Exhaustion)
  if (messages.length > 50) {
    return new Response("Sejarah percakapan terlalu panjang. Silakan mulai sesi percakapan baru.", { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];

  // 5. Validasi Tipe Pesan Terakhir
  if (!lastMessage || typeof lastMessage.content !== "string" || lastMessage.role !== "user") {
    return new Response("Pesan pengguna tidak valid.", { status: 400 });
  }

  // 6. Batasan Panjang Teks Input Pengguna
  if (lastMessage.content.length > 2000) {
    return new Response("Teks pertanyaan terlalu panjang (maksimal 2000 karakter).", { status: 400 });
  }

  let aiText = "";

  for (let i = 0; i < FALLBACK_MODELS.length; i++) {
    const modelName = FALLBACK_MODELS[i];
    
    try {
      const { text } = await generateText({
        model: google(modelName),
        system: SYSTEM_PROMPT,
        messages,
      });
      aiText = text;
      break; // Jika sukses, hentikan looping dan langsung kirim teks
    } catch (err: unknown) {
      console.error(`Error on model ${modelName}:`, err);
      const isLastModel = i === FALLBACK_MODELS.length - 1;

      if (isLastModel) {
        return textStreamResponse("Maaf, layanan AI kami saat ini sedang penuh atau mengalami kendala koneksi. Silakan coba beberapa saat lagi.");
      }
      // Jika belum di model terakhir, loop akan lanjut (continue) ke model cadangan berikutnya
    }
  }

  // 7. Kalkulasi sisa waktu untuk memastikan respon kembali minimal 10 detik setelah user mengirim pertanyaan
  const elapsedTime = Date.now() - now;
  const minimumDelay = 10000;
  
  if (elapsedTime < minimumDelay) {
    const remainingWait = minimumDelay - elapsedTime;
    await new Promise((resolve) => setTimeout(resolve, remainingWait));
  }

  return textStreamResponse(aiText);
}
