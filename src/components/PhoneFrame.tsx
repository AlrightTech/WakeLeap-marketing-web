import Image from "next/image";
import type { Screenshot } from "@/lib/screenshots";

/** A phone with a real app screen inside. */
export default function PhoneFrame({
  shot,
  priority = false,
  sizes = "(max-width: 768px) 60vw, 280px",
  className = "",
}: {
  shot: Screenshot;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14%/6.5%] border-[6px] border-[#1e1a17] bg-[#1e1a17] shadow-[0_30px_60px_-24px_rgba(115,64,26,0.45)] ${className}`}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        className="block h-auto w-full rounded-[12%/5.6%]"
      />
    </div>
  );
}
