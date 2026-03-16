"use client";

import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Shield,
  Lock,
  Bell,
  Eye,
  Smartphone,
  CreditCard,
  UserCheck,
  Globe,
  Database,
  Radio,
  Cast,
  MessageSquare,
  Share2,
  Moon,
  Volume2,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

const SettingSection = ({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <div className="glass-card rounded-4xl p-8 border border-white/5 bg-white/2">
    <div className="mb-8">
      <h3 className="text-white text-lg font-black uppercase italic tracking-tighter mb-2">
        {title}
      </h3>
      <p className="text-white/40 text-[11px] font-medium uppercase tracking-widest">
        {description}
      </p>
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

const SettingItem = ({
  icon: Icon,
  label,
  value,
  action = "Zmień",
}: {
  icon: LucideIcon;
  label: string;
  value?: string;
  action?: string;
}) => (
  <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group border border-transparent hover:border-white/5">
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-xl bg-white/5 text-hexxxo-cyan group-hover:text-hexxxo-pink transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[11px] font-black text-white/40 uppercase tracking-widest mb-1">
          {label}
        </p>
        {value && (
          <p className="text-white text-sm font-black italic uppercase tracking-tight">
            {value}
          </p>
        )}
      </div>
    </div>
    <button className="px-4 py-2 rounded-xl bg-white/5 text-[9px] font-black text-white uppercase tracking-widest hover:bg-hexxxo-pink hover:text-white transition-all border border-white/10">
      {action}
    </button>
  </div>
);

const ToggleItem = ({
  icon: Icon,
  label,
  defaultChecked = false,
}: {
  icon: LucideIcon;
  label: string;
  defaultChecked?: boolean;
}) => {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-white/5 text-white/40 group-hover:text-hexxxo-purple transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <p className="text-[11px] font-black text-white uppercase italic tracking-wider">
          {label}
        </p>
      </div>
      <div
        onClick={() => setChecked(!checked)}
        className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${checked ? "bg-hexxxo-pink" : "bg-white/10"}`}
      >
        <motion.div
          animate={{ x: checked ? 24 : 0 }}
          className="w-4 h-4 rounded-full bg-white shadow-lg"
        />
      </div>
    </div>
  );
};

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-12 relative min-h-full">
        {/* Decorative Glows */}
        <div className="erotic-glow top-0 right-0 w-125 h-125 bg-hexxxo-cyan/10" />
        <div className="erotic-glow bottom-0 left-0 w-125 h-125 bg-hexxxo-purple/10" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-12">
            <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase drop-shadow-2xl">
              PRYWATNOŚĆ <span className="text-hexxxo-pink">&</span>{" "}
              BEZPIECZEŃSTWO
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-8 pb-20">
            <SettingSection
              title="Preferencje Systemowe"
              description="Dostosuj działanie interfejsu do swoich potrzeb"
            >
              <ToggleItem
                icon={Moon}
                label="Tryb Nocny (OLED)"
                defaultChecked
              />
              <ToggleItem
                icon={Volume2}
                label="Dźwięki Powiadomień"
                defaultChecked
              />
              <ToggleItem
                icon={Lock}
                label="Tryb Prywatny (Incognito)"
              />
              <SettingItem
                icon={Globe}
                label="Język Interfejsu"
                value="POLSKI (PL)"
                action="Zmień"
              />
              <SettingItem
                icon={ExternalLink}
                label="Zgłoś Problem"
                value="Skontaktuj się z pomocą techniczną"
                action="Otwórz"
              />
            </SettingSection>

            <SettingSection
              title="Bezpieczeństwo Konta"
              description="Zarządzaj dostępem do swojego profilu i danymi logowania"
            >
              <SettingItem
                icon={Lock}
                label="Hasło"
                value="Ostatnia zmiana: 3 miesiące temu"
              />
              <SettingItem
                icon={Smartphone}
                label="Weryfikacja Dwuetapowa (2FA)"
                value="Nieaktywne"
                action="Aktywuj"
              />
              <SettingItem
                icon={Shield}
                label="Sesje Logowania"
                value="3 aktywne urządzenia"
                action="Zobacz"
              />
            </SettingSection>

            <SettingSection
              title="Prywatność Danych"
              description="Kontroluj kto może widzieć Twoją aktywność i dane"
            >
              <ToggleItem
                icon={Eye}
                label="Ukryj status online przed innymi użytkownikami"
                defaultChecked
              />
              <ToggleItem
                icon={UserCheck}
                label="Tylko zweryfikowani użytkownicy mogą wysyłać wiadomości"
              />
              <ToggleItem
                icon={Globe}
                label="Pokazuj moją lokalizację w ogłoszeniach"
                defaultChecked
              />
              <ToggleItem
                icon={Database}
                label="Zgoda na analitykę zachowań (rekomendacje)"
                defaultChecked
              />
            </SettingSection>

            <SettingSection
              title="Płatności & Subskrypcje"
              description="Zarządzaj metodami płatności i historią doładowań"
            >
              <SettingItem
                icon={CreditCard}
                label="Domyślna Karta"
                value="VISA **** 4421"
              />
              <SettingItem
                icon={Bell}
                label="Powiadomienia o niskim stanie żetonów"
                value="Poniżej 50 Ż"
              />
            </SettingSection>

            <SettingSection
              title="Streaming & Show"
              description="Skonfiguruj parametry swoich transmisji i interakcji z widzami"
            >
              <SettingItem
                icon={Radio}
                label="Jakość Streamu (Auto)"
                value="Ultra HD (4K)"
              />
              <ToggleItem
                icon={Cast}
                label="Nagrywaj każdą transmisję do archiwum"
                defaultChecked
              />
              <ToggleItem
                icon={MessageSquare}
                label="Zezwalaj na prywatne wiadomości podczas streamu"
                defaultChecked
              />
            </SettingSection>

            <SettingSection
              title="Integracje Społecznościowe"
              description="Połącz swoje konta z innymi platformami dla lepszej promocji"
            >
              <SettingItem
                icon={Share2}
                label="Telegram Bot"
                value="Połączono: @Hexxxo_Bot"
                action="Zarządzaj"
              />
              <SettingItem
                icon={Smartphone}
                label="Discord Webhook"
                value="Nieaktywne"
                action="Aktywuj"
              />
            </SettingSection>

            <div className="pt-10 flex justify-between items-center border-t border-white/5">
              <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.5em]">
                HEXXXO_SECURITY_PROTOCOL_v4.2
              </div>
              <button className="bg-hexxxo-pink text-white px-10 py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase shadow-[0_15px_30px_rgba(155,12,243,0.3)] hover:scale-105 active:scale-95 transition-all italic">
                ZAPISZ_ZMIANY_GLOBALNIE
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
