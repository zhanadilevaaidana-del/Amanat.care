export default function SectionHeading({ id, eyebrow, title, subtitle, as: Tag = 'h2' }) {
  return (
    <div className="flex flex-col gap-2 max-w-2xl">
      {eyebrow && <p className="text-sm font-medium text-[#1f7a6d]">{eyebrow}</p>}
      <Tag id={id} className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-balance">
        {title}
      </Tag>
      {subtitle && <p className="text-[#58727a] text-lg leading-relaxed text-pretty">{subtitle}</p>}
    </div>
  );
}
