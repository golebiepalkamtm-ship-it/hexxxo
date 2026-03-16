interface SectionTitleProps {
  /** Main heading text */
  title: string;
  /** Optional small subtitle displayed to the right */
  sub?: string;
}

/**
 * Reusable section heading with decorative neon gradient divider.
 * Supports GSAP reveal via parent `.section-reveal` / `.gsap-reveal`.
 */
export const SectionTitle = ({ title, sub }: SectionTitleProps) => (
  <div className="flex items-baseline gap-4 md:gap-6 mb-8 md:mb-10 text-split-wrap">
    <h2 className="text-3xl md:text-5xl font-serif font-light italic tracking-tight shrink-0 text-neon-pink drop-shadow-neon-pink">
      {title}
    </h2>
    {sub && (
      <span className="text-[9px] text-white/20 uppercase tracking-[0.6em] font-mono italic opacity-60">
        {sub}
      </span>
    )}
    <div
      className="flex-1 h-px self-center ml-2 opacity-20"
      style={{
        background:
          "linear-gradient(90deg, var(--color-neon-pink), transparent)",
      }}
      aria-hidden="true"
    />
  </div>
);
