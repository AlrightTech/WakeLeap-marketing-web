import Section from "@/components/Section";

export type LegalBlock = { heading?: string; paragraphs?: string[]; list?: string[] };

export default function LegalPage({
  title,
  updated,
  blocks,
  email,
}: {
  title: string;
  updated: string;
  blocks: LegalBlock[];
  email: string;
}) {
  return (
    <Section level={1} title={title} subtitle={`Last updated: ${updated}`}>
      <div className="max-w-3xl space-y-4 leading-relaxed text-muted">
        {blocks.map((b, i) => (
          <div key={i} className="space-y-3">
            {b.heading && <h2 className="pt-4 text-xl font-semibold text-foreground">{b.heading}</h2>}
            {b.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {b.list && (
              <ul className="ml-5 list-disc space-y-2">
                {b.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <h2 className="pt-4 text-xl font-semibold text-foreground">Contact</h2>
        <p>
          Email{" "}
          <a href={`mailto:${email}`} className="text-accent hover:underline">
            {email}
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
