import { Metadata } from "next";
import { ChatInterface } from "@/components/chat/chat-interface";

export const metadata: Metadata = {
  title: "Tanya Safir",
  description: "Tanya Safir untuk menjawab seputar agama Islam, dilengkapi dengan dalil Al-Quran dan Hadits",
};

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <ChatInterface />
    </div>
  );
}
