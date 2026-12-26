import Image from "next/image";

// Pure CSS animation, so it moves even before JavaScript has loaded
export default function Loader() {
  return (
    <div role="status" className="flex flex-col items-center gap-4">
      <span className="relative flex size-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-primary border-t-secondary motion-safe:animate-spin" />
        <Image
          src="/Logo/logo.png"
          alt=""
          width={48}
          height={48}
          priority
          className="size-12 rounded-full object-contain"
        />
      </span>
      <span className="sr-only">Loading</span>
    </div>
  );
}
