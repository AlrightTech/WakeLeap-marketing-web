import PhoneFrame from "@/components/PhoneFrame";
import { screenshots, type Screenshot } from "@/lib/screenshots";

/** App screens side by side; scrolls sideways when they do not fit. */
export default function ScreenshotsCarousel({ items = screenshots }: { items?: Screenshot[] }) {
  return (
    <ul
      tabIndex={0}
      aria-label="App screenshots"
      className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
    >
      {items.map((s) => (
        <li key={s.src} className="w-[62%] shrink-0 snap-center sm:w-[34%] md:w-[28%] lg:w-auto">
          <PhoneFrame shot={s} sizes="(max-width: 640px) 62vw, (max-width: 1024px) 34vw, 220px" />
          <p className="mt-4 text-center text-sm font-semibold text-foreground">{s.caption}</p>
        </li>
      ))}
    </ul>
  );
}
