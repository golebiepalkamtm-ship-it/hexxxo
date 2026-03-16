import Link from "next/link";
import { FOOTER_GROUPS } from "@/lib/constants/mock-data";

const TRUST_BADGES = ["🔞 18+", "E2EE", "BIOMETRIC", "BLOCKCHAIN"] as const;

/**
 * Site-wide footer with navigation groups, branding, and trust badges.
 * Extracted from page.tsx for reuse and separation of concerns.
 */
export const FooterSection = () => (
  <footer className="border-t border-white/5 bg-background/50 backdrop-blur-3xl py-24 px-12 relative overflow-hidden">
    <div className="max-w-450 mx-auto grid grid-cols-1 md:grid-cols-12 gap-20">
      {/* Branding */}
      <div className="md:col-span-4 space-y-8">
        <h2 className="text-5xl font-serif italic text-white">
          HE<span className="text-neon-pink">XXX</span>O
        </h2>
        <p className="text-[12px] text-white/20 leading-relaxed uppercase tracking-widest font-black max-w-sm">
          The ultimate sanctuary for curated luxury and synchronized
          high-definition desire. Engineered for the elite.
        </p>
      </div>

      {/* Navigation groups */}
      <nav
        className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-12"
        aria-label="Footer navigation"
      >
        {FOOTER_GROUPS.map((group) => (
          <div key={group.title} className="space-y-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40 italic">
              {group.title}
            </h5>
            <ul className="space-y-4">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-neon-pink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>

    {/* Bottom bar */}
    <div className="max-w-450 mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-8">
      <p className="text-[8px] font-black uppercase tracking-[0.8em] text-white/10">
        © 2026 HEXXXO PLATFORM · SYNCED IN LUXURY · 18+
      </p>
      <div className="flex gap-10" role="list" aria-label="Trust badges">
        {TRUST_BADGES.map((tag) => (
          <span
            key={tag}
            role="listitem"
            className="text-[8px] font-black uppercase tracking-widest text-white/15 border border-white/5 px-4 py-2 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </footer>
);
