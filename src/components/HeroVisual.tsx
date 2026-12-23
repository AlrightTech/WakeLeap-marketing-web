import PhoneFrame from "@/components/PhoneFrame";
import { shots } from "@/lib/screenshots";

/** The ringing alarm in front, the challenge it leads to behind. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] pb-6 lg:max-w-none">
      <div className="ml-auto w-[52%] translate-y-10 lg:mr-2">
        <PhoneFrame shot={shots.math} sizes="(max-width: 1024px) 45vw, 270px" priority />
      </div>
      <div className="absolute left-0 top-0 w-[56%] lg:left-4">
        <PhoneFrame shot={shots.ring} sizes="(max-width: 1024px) 50vw, 290px" priority />
      </div>
    </div>
  );
}
