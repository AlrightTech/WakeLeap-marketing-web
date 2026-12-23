import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { features, getFeature } from "@/lib/features";
import Section from "@/components/Section";
import FAQ from "@/components/FAQ";
import StoreBadges from "@/components/StoreBadges";
import PhoneFrame from "@/components/PhoneFrame";
import { shots } from "@/lib/screenshots";

export const instant = false;

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) return {};
  return buildMetadata({
    title: `${f.title} | WakeLeap`,
    description: f.description,
    path: `/features/${f.slug}`,
    keywords: [
      f.title.toLowerCase(),
      "alarm clock app",
      "alarm app for heavy sleepers",
    ],
  });
}

export default async function FeaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();

  return (
    <>
      <Section level={1} eyebrow={f.premium ? "Premium" : "Free"} title={f.h1} subtitle={f.description}>
        <div className="grid gap-12 lg:grid-cols-[1fr_260px] lg:gap-20">
          <div>
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
              {f.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid max-w-2xl gap-x-8 gap-y-3 sm:grid-cols-2">
              {f.bullets.map((b) => (
                <li key={b} className="border-t border-border pt-3 font-medium text-foreground">
                  {b}
                </li>
              ))}
            </ul>
            <StoreBadges size="md" className="mt-10" location={`feature_${f.slug}`} />
            <Link href="/features" className="mt-6 inline-block font-semibold text-accent hover:underline">
              All features
            </Link>
          </div>
          <PhoneFrame shot={shots[f.shot]} className="mx-auto w-[240px] self-start lg:w-full" sizes="260px" />
        </div>
      </Section>

      <Section title="Questions">
        <div className="max-w-3xl">
          <FAQ items={f.faqs} />
        </div>
      </Section>
    </>
  );
}