import Image from "next/image";
import { Button } from "@/components/ui/button";
import beerImage from "./beer.png";

export default function Beer() {

  return (
    <main className="flex min-h-screen w-full max-w-10xl mx-auto flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image src={beerImage} alt="Beer" width={450} height={450} className="object-center" />
    </main>
  );
}