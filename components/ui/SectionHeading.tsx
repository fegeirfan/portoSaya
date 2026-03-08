type SectionHeadingProps = {
  label: string;
  title?: string;
  centered?: boolean;
};

export function SectionHeading({ label, title, centered = false }: SectionHeadingProps) {
  return (
    <header>
      <p className={`section-label ${centered ? 'section-label--center' : ''}`}>{label}</p>
      {title ? <h2 className="section-title" dangerouslySetInnerHTML={{ __html: title }} /> : null}
    </header>
  );
}
