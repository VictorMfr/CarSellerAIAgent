'use client';

import Chat from "@/components/Chat/Chat";
import UserInput from "@/components/UserInput/UserInput";
import ChatContextProvider from "@/contexts/ChatContext";

export default function Home() {

  return (
    <section className="flex flex-col items-center justify-center h-full gap-10">
      <ChatContextProvider>
        <Chat/>
        <UserInput />
      </ChatContextProvider>
    </section>
  );
}