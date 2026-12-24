import Link from "next/link";
import Reveal from "../Reveal";
import FounderAvatar from "../FounderAvatar";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { href } from "@/lib/site";

type SpeechBlock = {
  eyebrow: string;
  heading: string;
  paragraphs: readonly string[];
  quote: string;
  name: string;
  role: string;
  cta: string;
  photo: string;
};

/**
 * Shared editorial speech layout so both Nico and Tony stand as equal voices:
 * eyebrow, bold display heading, unhurried paragraphs, Georgia italic pull-quote,
 * and avatar signature row.
 */
function FounderSpeech({
  speech,
  lang,
}: {
  speech: SpeechBlock;
  lang: Locale;
}) {
  return (
    <div>
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">
          {speech.eyebrow}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-6 text-balance text-[clamp(1.9rem,4.6vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.035em] text-brand-light">
          {speech.heading}
        </h2>
      </Reveal>

      <div className="mt-10 space-y-6">
        {speech.paragraphs.map((paragraph, index) => (
          <Reveal key={index} delay={0.06 * index} as="p">
            <span className="block text-[1.05rem] leading-[1.85] text-brand-muted">
              {paragraph}
            </span>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} from="scale">
        <blockquote className="mt-14 border-l-2 border-brand-gold pl-6 sm:pl-8">
          <p className="font-serif text-[clamp(1.3rem,3vw,1.9rem)] italic leading-[1.4] text-brand-surface-beige">
            “{speech.quote}”
          </p>
        </blockquote>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex items-center gap-3.5">
            <FounderAvatar name={speech.name} photo={speech.photo} />
            <span>
              <span className="block text-sm font-semibold text-brand-light">
                {speech.name}
              </span>
              <span className="block text-xs text-brand-muted">
                {speech.role}
              </span>
            </span>
          </div>

          <Link
            href={href(lang, "story")}
            className="group inline-flex items-center gap-2 text-sm font-medium text-brand-gold transition-colors hover:text-brand-gold-hover"
          >
            {speech.cta}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </Reveal>
    </div>
  );
}

/**
 * Nico's and Tony's own voices, set apart from the marketing sections with
 * identical editorial weight: warmer ground, narrower measure, and pull-quotes
 * in Georgia italic — the app's serif.
 */
export default function FounderStory({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const nico: SpeechBlock = {
    eyebrow: dict.founder.eyebrow,
    heading: dict.founder.heading,
    paragraphs: dict.founder.paragraphs,
    quote: dict.founder.quote,
    name: dict.founder.name,
    role: dict.founder.role,
    cta: dict.founder.cta,
    photo: "/founder.webp",
  };

  const tony: SpeechBlock = {
    eyebrow: dict.founder.cofounder.eyebrow,
    heading: dict.founder.cofounder.heading,
    paragraphs: dict.founder.cofounder.paragraphs,
    quote: dict.founder.cofounder.quote,
    name: dict.founder.cofounder.name,
    role: dict.founder.cofounder.role,
    cta: dict.founder.cofounder.cta,
    photo: "/tony.jpg",
  };

  return (
    <section className="grain relative overflow-hidden bg-brand-bg px-5 py-28 sm:px-8 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(48% 42% at 78% 8%, rgba(214,176,114,0.1), transparent 68%)",
        }}
      />

      <div className="mx-auto max-w-3xl">
        <FounderSpeech speech={nico} lang={lang} />

        <div className="mt-24 border-t border-white/10 pt-24 sm:mt-28 sm:pt-28">
          <FounderSpeech speech={tony} lang={lang} />
        </div>
      </div>
    </section>
  );
}
