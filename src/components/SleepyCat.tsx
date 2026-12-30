import Image from "next/image";

/** The sleeping cat from the colour sheet, breathing slowly. */
export function SleepyCat({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="cat-breathe">
        <Image src="/brand/cat.svg" alt="" width={555} height={285} className="h-auto w-full" />
      </div>
      <div className="zzz pointer-events-none absolute top-0 right-[12%] font-display text-xl" aria-hidden>
        <span>z</span>
        <span>z</span>
        <span>z</span>
      </div>
    </div>
  );
}
