import Reveal from "@/components/ui/Reveal";
import ScriptName from "@/components/ui/ScriptName";

/** Names one couple above their part of a section, e.g. "Elder Brother's Wedding". */
export default function CoupleHeading({ label, name }: { label: string; name: string }) {
  return (
    <Reveal className="text-center">
      <p className="eyebrow text-[0.65rem] sm:text-xs">{label}</p>
      <h3 className="mt-2 font-script text-4xl leading-tight text-maroon-700 sm:text-5xl">
        <ScriptName text={name} />
      </h3>
    </Reveal>
  );
}
