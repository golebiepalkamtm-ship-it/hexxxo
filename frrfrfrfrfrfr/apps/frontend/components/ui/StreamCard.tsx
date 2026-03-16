import Image from "next/image";
import Link from "next/link";
import type { Stream } from "@/lib/api";
import { PerspectiveCard } from "@/components/PerspectiveCard";

/**
 * Card component for displaying a live stream preview.
 * Wrapped in a PerspectiveCard for 3D mouse-follow effect.
 */
export const StreamCard = ({ name, viewers, isPrivate, img }: Stream) => (
  <PerspectiveCard className="h-full">
    <Link href="/showup" className="block h-full group">
      <article className="luxury-card-pink relative h-full aspect-4/5 overflow-hidden group rounded-4xl">
        <Image
          src={img}
          fill
          className="object-cover transition-transform duration-[20s] group-hover:scale-110"
          alt={`${name} — ${isPrivate ? "Private" : "Live"} stream`}
          sizes="(max-width:768px) 100vw, 25vw"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-6 left-6 flex gap-2">
          <span className="px-3 py-1 bg-black/40 backdrop-blur-md border border-neon-pink rounded-full text-[8px] font-black uppercase tracking-widest text-white">
            {isPrivate ? "🔒 Private" : "🔴 Live"}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 p-8 w-full">
          <h4 className="text-2xl font-serif italic text-white group-hover:text-neon-pink transition-colors">
            {name}
          </h4>
          <div className="flex justify-between items-center mt-3 text-[8px] font-black uppercase tracking-widest text-white/40">
            <span>{viewers} Viewers</span>
            <span className="h-px flex-1 mx-4 bg-white/5" aria-hidden="true" />
            <span className="text-neon-pink">Join →</span>
          </div>
        </div>
      </article>
    </Link>
  </PerspectiveCard>
);
