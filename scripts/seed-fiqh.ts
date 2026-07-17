import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { eq, and } from "drizzle-orm";
import * as schema from "../src/db/schema";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
const db = drizzle(client, { schema });

// Initial curated fiqh data with dalil references
const FIQH_DATA = [
  {
    category: {
      slug: "thaharah",
      name: "Thaharah",
      nameArabic: "الطهارة",
      description: "Bersuci — hukum-hukum terkait bersuci dalam Islam",
    },
    subcategories: [
      {
        slug: "wudhu",
        name: "Wudhu",
        description: "Tata cara dan hukum berwudhu",
        articles: [
          {
            slug: "keutamaan-wudhu",
            title: "Keutamaan dan Hukum Wudhu",
            summary: "Penjelasan tentang keutamaan wudhu dan hukumnya dalam Islam",
            content: `Wudhu adalah salah satu syarat sahnya shalat. Allah Subhanahu wa Ta'ala berfirman dalam Al-Quran memerintahkan umat Islam untuk berwudhu sebelum mendirikan shalat.

## Hukum Wudhu

Wudhu hukumnya wajib bagi setiap muslim yang hendak menunaikan shalat. Hal ini berdasarkan firman Allah Ta'ala dalam Surah Al-Maidah ayat 6.

## Rukun Wudhu

1. **Niat** — Berdasarkan hadits Nabi tentang niat
2. **Membasuh wajah** — Termasuk berkumur dan menghirup air ke hidung
3. **Membasuh kedua tangan sampai siku**
4. **Mengusap kepala**
5. **Membasuh kedua kaki sampai mata kaki**
6. **Tertib** — Dilakukan secara berurutan

## Keutamaan Wudhu

Rasulullah Shallallahu 'alaihi wa sallam bersabda bahwa wudhu dapat menghapus dosa-dosa kecil. Setiap kali seorang muslim berwudhu dengan sempurna, dosa-dosanya akan berguguran.`,
            dalil: [
              { type: "ayah", key: "5:6", explanation: "Perintah berwudhu sebelum shalat" },
              { type: "ayah", key: "4:43", explanation: "Larangan shalat dalam keadaan tidak suci" },
            ],
          },
        ],
      },
      {
        slug: "tayammum",
        name: "Tayammum",
        description: "Bersuci dengan debu sebagai pengganti wudhu",
        articles: [
          {
            slug: "hukum-tayammum",
            title: "Hukum dan Tata Cara Tayammum",
            summary: "Penjelasan tentang tayammum sebagai pengganti wudhu",
            content: `Tayammum adalah bersuci menggunakan debu/tanah yang suci sebagai pengganti wudhu ketika tidak ada air atau tidak mampu menggunakan air.

## Syarat Tayammum

1. Tidak ada air atau tidak mampu menggunakan air
2. Sudah masuk waktu shalat
3. Menggunakan debu/tanah yang suci

## Tata Cara Tayammum

1. Niat tayammum
2. Menepukkan kedua telapak tangan ke tanah/debu yang suci
3. Mengusap wajah dengan kedua telapak tangan
4. Mengusap kedua tangan sampai siku

Dalil tayammum terdapat dalam Al-Quran Surah An-Nisa ayat 43 dan Al-Maidah ayat 6.`,
            dalil: [
              { type: "ayah", key: "4:43", explanation: "Kebolehan tayammum saat tidak menemukan air" },
              { type: "ayah", key: "5:6", explanation: "Perintah tayammum ketika tidak mendapati air" },
            ],
          },
        ],
      },
    ],
  },
  {
    category: {
      slug: "shalat",
      name: "Shalat",
      nameArabic: "الصلاة",
      description: "Ibadah shalat — rukun, syarat, dan tata cara shalat",
    },
    subcategories: [
      {
        slug: "shalat-wajib",
        name: "Shalat Wajib",
        description: "Lima waktu shalat yang diwajibkan",
        articles: [
          {
            slug: "kewajiban-shalat-lima-waktu",
            title: "Kewajiban Shalat Lima Waktu",
            summary: "Dalil dan penjelasan kewajiban shalat lima waktu",
            content: `Shalat lima waktu adalah rukun Islam kedua dan merupakan kewajiban setiap muslim yang sudah baligh dan berakal. Shalat merupakan tiang agama dan amalan yang pertama kali dihisab pada hari kiamat.

## Lima Waktu Shalat

1. **Subuh** — 2 rakaat, waktu fajar hingga terbit matahari
2. **Zhuhur** — 4 rakaat, waktu setelah matahari tergelincir
3. **Ashar** — 4 rakaat, waktu bayangan sama dengan benda
4. **Maghrib** — 3 rakaat, waktu terbenam matahari
5. **Isya** — 4 rakaat, waktu hilangnya mega merah

## Dalil Kewajiban Shalat

Allah Ta'ala berfirman memerintahkan untuk mendirikan shalat di banyak tempat dalam Al-Quran. Shalat juga disebut sebagai pembeda antara seorang muslim dan orang kafir.`,
            dalil: [
              { type: "ayah", key: "2:43", explanation: "Perintah mendirikan shalat dan menunaikan zakat" },
              { type: "ayah", key: "4:103", explanation: "Shalat adalah kewajiban yang ditentukan waktunya" },
              { type: "ayah", key: "29:45", explanation: "Shalat mencegah dari perbuatan keji dan mungkar" },
            ],
          },
        ],
      },
      {
        slug: "shalat-sunnah",
        name: "Shalat Sunnah",
        description: "Shalat-shalat sunnah yang dianjurkan",
        articles: [
          {
            slug: "shalat-rawatib",
            title: "Shalat Rawatib (Sunnah Qabliyah dan Ba'diyah)",
            summary: "Shalat sunnah yang mengikuti shalat wajib",
            content: `Shalat rawatib adalah shalat sunnah yang dikerjakan sebelum (qabliyah) atau sesudah (ba'diyah) shalat fardhu.

## Shalat Rawatib Muakkad (Sangat Dianjurkan)

1. 2 rakaat sebelum Subuh
2. 2 rakaat sebelum Zhuhur
3. 2 rakaat sesudah Zhuhur
4. 2 rakaat sesudah Maghrib
5. 2 rakaat sesudah Isya

Total: 10 rakaat sunnah rawatib muakkad.

## Keutamaan

Rasulullah Shallallahu 'alaihi wa sallam bersabda bahwa Allah akan membangun rumah di surga bagi siapa saja yang menjaga 12 rakaat shalat sunnah rawatib.`,
            dalil: [
              { type: "ayah", key: "17:79", explanation: "Anjuran shalat malam sebagai tambahan ibadah" },
            ],
          },
        ],
      },
    ],
  },
  {
    category: {
      slug: "shaum",
      name: "Shaum (Puasa)",
      nameArabic: "الصوم",
      description: "Ibadah puasa — hukum, syarat, dan ketentuan puasa",
    },
    subcategories: [
      {
        slug: "puasa-ramadhan",
        name: "Puasa Ramadhan",
        description: "Kewajiban puasa di bulan Ramadhan",
        articles: [
          {
            slug: "kewajiban-puasa-ramadhan",
            title: "Kewajiban Puasa Ramadhan",
            summary: "Dalil dan hukum kewajiban berpuasa di bulan Ramadhan",
            content: `Puasa Ramadhan adalah rukun Islam keempat. Diwajibkan atas setiap muslim yang sudah baligh, berakal, dan mampu.

## Dalil Kewajiban

Allah Ta'ala berfirman dalam Surah Al-Baqarah ayat 183 yang artinya: "Wahai orang-orang yang beriman, diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa."

## Waktu Puasa

Puasa dilaksanakan dari terbit fajar (imsak) hingga terbenam matahari (maghrib).

## Yang Membatalkan Puasa

1. Makan dan minum dengan sengaja
2. Hubungan suami istri di siang hari
3. Muntah dengan sengaja
4. Keluarnya darah haid atau nifas

## Keutamaan Puasa

Puasa adalah ibadah yang pahalanya langsung dari Allah Ta'ala tanpa perantara. Semua amalan anak Adam untuknya kecuali puasa, karena puasa itu untuk Allah dan Dia sendiri yang akan membalasnya.`,
            dalil: [
              { type: "ayah", key: "2:183", explanation: "Kewajiban berpuasa bagi orang-orang beriman" },
              { type: "ayah", key: "2:185", explanation: "Bulan Ramadhan diturunkannya Al-Quran" },
              { type: "ayah", key: "2:187", explanation: "Waktu puasa dari fajar hingga malam" },
            ],
          },
        ],
      },
    ],
  },
  {
    category: {
      slug: "zakat",
      name: "Zakat",
      nameArabic: "الزكاة",
      description: "Ibadah zakat — hukum, jenis, dan ketentuan zakat",
    },
    subcategories: [
      {
        slug: "zakat-fitrah",
        name: "Zakat Fitrah",
        description: "Zakat yang wajib dikeluarkan di bulan Ramadhan",
        articles: [
          {
            slug: "hukum-zakat-fitrah",
            title: "Hukum dan Ketentuan Zakat Fitrah",
            summary: "Penjelasan tentang kewajiban zakat fitrah",
            content: `Zakat fitrah adalah zakat yang wajib dikeluarkan oleh setiap muslim di bulan Ramadhan sebelum shalat Idul Fitri.

## Hukum

Wajib atas setiap muslim, baik laki-laki maupun perempuan, besar maupun kecil, merdeka maupun hamba sahaya.

## Kadar Zakat Fitrah

Satu sha' (sekitar 2,5 - 3 kg) dari makanan pokok penduduk setempat (beras, gandum, kurma, dll).

## Waktu Pembayaran

- Waktu wajib: terbenam matahari akhir Ramadhan
- Waktu utama: sebelum shalat Idul Fitri
- Waktu boleh: 1-2 hari sebelum Idul Fitri

## Penerima Zakat Fitrah

Zakat fitrah diberikan kepada fakir miskin agar mereka bisa turut bergembira pada hari raya.`,
            dalil: [
              { type: "ayah", key: "2:43", explanation: "Perintah menunaikan zakat" },
              { type: "ayah", key: "9:103", explanation: "Zakat membersihkan dan menyucikan harta" },
            ],
          },
        ],
      },
    ],
  },
];

export async function seedFiqh() {
  console.log("Seeding Fiqh data...");
  const now = new Date().toISOString();

  const insertAll = sqlite.transaction(() => {
    let categoryOrder = 0;

    for (const cat of FIQH_DATA) {
      // Insert category
      const category = db
        .insert(schema.fiqhCategories)
        .values({
          slug: cat.category.slug,
          nameArabic: cat.category.nameArabic,
          name: cat.category.name,
          description: cat.category.description,
          sortOrder: categoryOrder++,
        })
        .returning()
        .get();

      let subOrder = 0;
      for (const sub of cat.subcategories) {
        // Insert subcategory
        const subcategory = db
          .insert(schema.fiqhSubcategories)
          .values({
            categoryId: category.id,
            slug: sub.slug,
            name: sub.name,
            description: sub.description,
            sortOrder: subOrder++,
          })
          .returning()
          .get();

        let artOrder = 0;
        for (const art of sub.articles) {
          // Insert article
          const article = db
            .insert(schema.fiqhArticles)
            .values({
              subcategoryId: subcategory.id,
              slug: art.slug,
              title: art.title,
              content: art.content,
              summary: art.summary,
              sortOrder: artOrder++,
              createdAt: now,
              updatedAt: now,
            })
            .returning()
            .get();

          // Insert dalil references
          let dalilOrder = 0;
          for (const d of art.dalil) {
            if (d.type === "ayah") {
              // Find the ayah by key
              const ayah = db
                .select()
                .from(schema.ayahs)
                .where(eq(schema.ayahs.ayahKey, d.key))
                .get();

              if (ayah) {
                db.insert(schema.fiqhDalil)
                  .values({
                    articleId: article.id,
                    dalilType: "ayah",
                    ayahId: ayah.id,
                    hadithId: null,
                    explanation: d.explanation,
                    sortOrder: dalilOrder++,
                  })
                  .run();
              } else {
                console.log(`  Warning: Ayah ${d.key} not found for dalil reference`);
              }
            }
          }
        }
      }

      console.log(`  Category "${cat.category.name}" seeded with ${cat.subcategories.length} subcategories`);
    }
  });

  insertAll();
  console.log("Fiqh seeding complete!");
}
