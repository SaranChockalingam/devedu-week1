import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Bansal() {

  return (
    <Link href="/beer">
      <main className="flex min-h-screen w-full max-w-10xl mx-auto flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start cursor-pointer">
          <h1 className="text-4xl font-bold">Did I hear beer?</h1>
      </main>
    </Link>
  );
}