"use client";

import React, { useMemo, useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search as SearchIcon,
  User,
  Play,
  ShoppingBag,
  Megaphone,
  Filter,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { searchService } from "@/lib/api";

const CATEGORIES = [
  { id: "ALL", label: "Wszystko", icon: SearchIcon },
  { id: "PROFILE", label: "Modelki", icon: User },
  { id: "STREAM", label: "Live Streams", icon: Play },
  { id: "SHOP", label: "Sklep", icon: ShoppingBag },
  { id: "AD", label: "Ogłoszenia", icon: Megaphone },
];

type SearchItem = {
  id: string;
  type: "PROFILE" | "STREAM" | "AD" | "SHOP";
  name: string;
  category?: string;
  city?: string;
  img: string;
};

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=400&auto=format&fit=crop";

const SearchResultCard = ({ item }: { item: SearchItem }) => {
  const getHref = () => {
    if (item.type === "PROFILE") return `/models/${item.id}`;
    if (item.type === "STREAM") return `/showup/${item.id}`;
    if (item.type === "AD") return `/eskort/${item.id}`;
    if (item.type === "SHOP") return `/shop/${item.id}`;
    return "#";
  };

  return (
    <Link href={getHref()} className="group">
      <div className="glass-card rounded-4xl overflow-hidden border border-white/5 hover:border-hexxxo-pink/40 transition-all duration-500 bg-white/5">
        <div className="aspect-square relative overflow-hidden">
          <Image src={item.img} alt={item.name} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60" />
          
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-xl text-[8px] font-black text-white/60 border border-white/10 uppercase tracking-widest">
              {item.type}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <h4 className="text-lg font-black italic uppercase tracking-tighter text-white group-hover:text-hexxxo-pink transition-colors truncate">{item.name}</h4>
            <div className="flex items-center justify-between mt-1">
              <span className="text-[9px] font-black text-white/30 uppercase tracking-widest italic">
                {item.city || item.category}
              </span>
            </div>
          </div>
        </div>
        <div className="p-4 flex items-center justify-between border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
          <span className="text-[9px] font-black text-white/20 uppercase tracking-widest italic">Pokaż_szczegóły</span>
          <ChevronRight className="w-4 h-4 text-hexxxo-pink" />
        </div>
      </div>
    </Link>
  );
};

function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [activeTab, setActiveTab] = useState("ALL");
  const [isSearching, setIsSearching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SearchItem[]>([]);

  const filtered = useMemo(() => {
    if (activeTab === "ALL") return results;
    return results.filter((r) => r.type === activeTab);
  }, [activeTab, results]);

  useEffect(() => {
    let aborted = false;
    const run = async () => {
      setIsSearching(true);
      setError(null);
      try {
        const data = await searchService.search(
          query,
          activeTab === "ALL" ? undefined : activeTab,
        );
        if (aborted) return;
        const normalized: SearchItem[] = (data || []).map((item) => {
          const base = item as {
            id: string;
            type: "PROFILE" | "STREAM" | "AD" | "SHOP";
            name: string;
            category?: string;
            city?: string;
            img?: string;
            imageUrl?: string;
          };
          return {
            id: base.id,
            type: base.type,
            name: base.name,
            category: base.category,
            city: base.city,
            img: base.img || base.imageUrl || DEFAULT_IMG,
          };
        });
        setResults(normalized);
      } catch (err: unknown) {
        if (aborted) return;
        setError(err instanceof Error ? err.message : "Search failed");
        setResults([]);
      } finally {
        if (aborted) return;
        setIsSearching(false);
      }
    };
    run();

    return () => {
      aborted = true;
    };
  }, [query, activeTab]);

  const renderResults = () => {
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-white/40 gap-4">
          <span className="text-sm font-black uppercase tracking-[0.4em]">BŁĄD_WYSZUKIWANIA</span>
          <span className="text-xs font-mono text-white/30">{error}</span>
        </div>
      );
    }

    if (!isSearching && filtered.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-white/40 gap-4">
          <span className="text-sm font-black uppercase tracking-[0.4em]">BRAK_WYNIKÓW</span>
          <span className="text-xs font-mono text-white/30">Spróbuj innego zapytania lub filtra</span>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((item) => (
          <SearchResultCard key={`${item.type}-${item.id}`} item={item} />
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="p-12 min-h-full">
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-1 bg-hexxxo-pink rounded-full" />
            <span className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">Wyszukiwanie AI_v2</span>
          </div>
          <h1 className="text-6xl font-black italic uppercase tracking-tighter text-white">
            WYNIKI DLA <span className="text-hexxxo-pink">&ldquo;{query}&rdquo;</span>
          </h1>
        </header>

        <div className="flex items-center gap-4 mb-12 overflow-x-auto no-scrollbar pb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl border transition-all shrink-0 ${activeTab === cat.id ? "bg-hexxxo-pink border-hexxxo-pink text-white shadow-pink-glow scale-105" : "bg-white/5 border-white/5 text-white/40 hover:bg-white/8 hover:text-white"}`}
            >
              <cat.icon className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">{cat.label}</span>
            </button>
          ))}
          <div className="ml-auto flex items-center gap-4">
            <button className="p-4 rounded-2xl bg-white/5 border border-white/5 text-white/20 hover:text-white transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isSearching ? (
            <motion.div
              key="searching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-40 gap-8"
            >
              <div className="relative">
                <div className="w-20 h-20 border-t-2 border-r-2 border-hexxxo-pink rounded-full animate-spin" />
                <SearchIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white/20" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 animate-pulse italic">Analizowanie_bazy_danych...</p>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="min-h-[400px]"
            >
              {renderResults()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <DashboardLayout>
        <div className="p-12 min-h-full flex items-center justify-center">
          <div className="w-20 h-20 border-t-2 border-r-2 border-hexxxo-pink rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    }>
      <SearchPageContent />
    </Suspense>
  );
}
