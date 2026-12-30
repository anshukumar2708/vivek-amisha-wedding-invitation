import FloralDivider from "@/components/decorations/FloralDivider";
import Reveal from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Rendered in the script face above the main title. */
  script?: string;
  subtitle?: string;
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  script,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto max-w-3xl px-2 text-center">
      {eyebrow ? (
        <p className="eyebrow mb-3">{eyebrow}</p>
      ) : null}

      {script ? (
        <p
          className="font-script text-3xl leading-none text-rose-pink-500 sm:text-4xl"
        >
          {script}
        </p>
      ) : null}

      <h2
        id={id}
        className="festive-text mt-2 text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>

      <FloralDivider className="my-5" />

      {subtitle ? (
        <p
          className="mx-auto max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
