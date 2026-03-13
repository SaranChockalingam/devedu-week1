"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {

  function handleClick() {   
    console.log("Button clicked");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-10xl mx-auto flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Button onClick={handleClick} size="lg" className="flex justify-center text-4xl">
          <Link href="/bansal">COMPUDDDAAAAA!</Link>
        </Button>
      </main>
    </div>
  );
}
