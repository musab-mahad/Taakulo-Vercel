"use client";

export default function FundraiserStory({
  paragraphs = [],
}: {
  paragraphs?: string[];
}) {
  return (
    <div className="space-y-3 text-sm leading-7 text-fg">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
