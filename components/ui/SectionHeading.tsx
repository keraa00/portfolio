type Props = {
  eyebrow: string;
  title: string;
  lede?: string;
  id?: string;
};

export default function SectionHeading({ eyebrow, title, lede, id }: Props) {
  return (
    <header className="reveal max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-4 text-[clamp(2.25rem,1.2rem+3.6vw,4rem)] font-bold leading-[0.98] text-fg">
        {title}
      </h2>
      {lede && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>}
    </header>
  );
}
