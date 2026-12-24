/**
 * High-fidelity mobile UI previews for the "What's New" phone frames when a
 * dedicated static screenshot is not yet supplied. Styled to match the live
 * Ruang Iman dark-obsidian & gold (#D6B072) app interface.
 */

export default function WhatsNewPhoneScreen({
  type,
}: {
  type: "community" | "events";
}) {
  if (type === "community") {
    return <CommunityPhoneScreen />;
  }
  return <EventsPhoneScreen />;
}

function PhoneTopBar({ badge }: { badge: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/8 bg-[#12151B] px-3.5 py-2.5">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-brand-gold/30 bg-brand-gold/15 text-[10px] font-bold text-brand-gold">
          RI
        </span>
        <span className="text-[11px] font-bold tracking-tight text-brand-gold">
          Ruang Iman
        </span>
      </div>
      <span className="rounded-full border border-brand-gold/30 bg-brand-gold/12 px-2 py-0.5 text-[9px] font-semibold text-brand-gold">
        {badge}
      </span>
    </div>
  );
}

function PhoneBottomNav({ active }: { active: "komunitas" | "berita" }) {
  const tabs = [
    { key: "spiritual", label: "Spiritual" },
    { key: "komunitas", label: "Komunitas" },
    { key: "beranda", label: "Beranda" },
    { key: "koneksi", label: "Koneksi" },
    { key: "berita", label: "Berita" },
  ] as const;

  return (
    <div className="mt-auto grid grid-cols-5 items-center border-t border-white/8 bg-[#12151B] px-1.5 py-2">
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        const isHome = tab.key === "beranda";
        return (
          <div key={tab.key} className="flex flex-col items-center gap-0.5">
            <span
              className={
                isHome
                  ? "flex h-5 w-5 items-center justify-center rounded-full bg-[#3A4D6B] text-[8px] text-white"
                  : `h-3.5 w-3.5 rounded-sm ${
                      isActive
                        ? "bg-brand-gold/25 ring-1 ring-brand-gold/70"
                        : "bg-white/10"
                    }`
              }
            />
            <span
              className={`text-[7.5px] font-medium ${
                isActive ? "text-brand-gold" : "text-white/45"
              }`}
            >
              {tab.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function CommunityPhoneScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0E1013] text-left text-white select-none">
      <PhoneTopBar badge="Pusat Komunitas" />

      <div className="flex-1 space-y-2.5 overflow-hidden px-3 py-3">
        {/* Featured / Promoted Community Hero Card */}
        <div
          className="rounded-2xl border border-brand-gold/30 p-3"
          style={{
            background:
              "linear-gradient(145deg, rgba(214,176,114,0.18) 0%, rgba(24,28,34,0.95) 55%, #14171D 100%)",
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-gold text-[10px] font-extrabold text-[#0E1013]">
                OMK
              </span>
              <div>
                <p className="text-[11px] font-bold leading-tight text-white">
                  OMK &amp; Komunitas Katolik
                </p>
                <p className="text-[8.5px] text-white/60">
                  Jakarta · Terbuka untuk umat
                </p>
              </div>
            </div>
            <span className="rounded-full bg-brand-gold/20 px-1.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wider text-brand-gold">
              Promosi
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
            {[
              { value: "1.2K", label: "Anggota" },
              { value: "14", label: "Event" },
              { value: "8", label: "Connect Grp" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/8 bg-[#0E1013]/70 py-1.5"
              >
                <p className="text-[11px] font-bold text-brand-gold">
                  {s.value}
                </p>
                <p className="text-[7.5px] text-white/55">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 flex gap-1.5">
            <span className="flex-1 rounded-lg bg-brand-gold py-1 text-center text-[8.5px] font-bold text-[#0E1013]">
              + Buat Event
            </span>
            <span className="flex-1 rounded-lg border border-brand-gold/35 bg-brand-gold/10 py-1 text-center text-[8.5px] font-semibold text-brand-gold">
              Bagikan &amp; Promosi
            </span>
          </div>
        </div>

        {/* Discoverable by Ruang Iman Users */}
        <div>
          <div className="mb-1.5 flex items-center justify-between px-0.5">
            <span className="text-[9.5px] font-bold text-white/90">
              Ditemukan Pengguna Ruang Iman
            </span>
            <span className="text-[8px] font-semibold text-brand-gold">
              Jelajah →
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              {
                initials: "PS",
                name: "Pria Sejati Katolik",
                meta: "Surabaya · 640 anggota",
                tag: "Camp & Event",
              },
              {
                initials: "PD",
                name: "PDKK St. Yohanes",
                meta: "Bandung · 320 anggota",
                tag: "Doa & CG",
              },
              {
                initials: "KM",
                name: "KMK Nusantara",
                meta: "Yogyakarta · 490 anggota",
                tag: "Terbuka",
              },
            ].map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-xl border border-white/8 bg-[#171B22] px-2.5 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/8 text-[8.5px] font-bold text-brand-gold">
                    {c.initials}
                  </span>
                  <div>
                    <p className="text-[9.5px] font-semibold leading-tight text-white">
                      {c.name}
                    </p>
                    <p className="text-[7.5px] text-white/50">{c.meta}</p>
                  </div>
                </div>
                <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-2 py-0.5 text-[7.5px] font-semibold text-brand-gold">
                  {c.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PhoneBottomNav active="komunitas" />
    </div>
  );
}

function EventsPhoneScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0E1013] text-left text-white select-none">
      <PhoneTopBar badge="Event Workspace" />

      <div className="flex-1 space-y-2.5 overflow-hidden px-3 py-3">
        {/* Event Title & Module Chips */}
        <div className="rounded-2xl border border-brand-gold/25 bg-[#171B22] p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-bold uppercase tracking-wider text-brand-gold">
              Produktivitas Event
            </span>
            <span className="flex items-center gap-1 text-[8px] font-semibold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>
          <p className="mt-0.5 text-[11px] font-bold text-white">
            Camp &amp; Retret Nasional 2026
          </p>

          <div className="mt-2 grid grid-cols-3 gap-1">
            {[
              { label: "Registrasi", active: true },
              { label: "Meeting", active: false },
              { label: "Jadwal", active: false },
              { label: "Crew Chat", active: false },
              { label: "Analitik", active: true },
              { label: "Akuntansi", active: true },
            ].map((mod) => (
              <span
                key={mod.label}
                className={`rounded-lg px-1.5 py-1 text-center text-[7.5px] font-semibold ${
                  mod.active
                    ? "border border-brand-gold/40 bg-brand-gold/15 text-brand-gold"
                    : "border border-white/8 bg-[#0E1013]/70 text-white/70"
                }`}
              >
                {mod.label}
              </span>
            ))}
          </div>
        </div>

        {/* Auto Attendance Data Analytics */}
        <div className="rounded-2xl border border-white/8 bg-[#171B22] p-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[9px] font-bold text-white/90">
              Auto Data Analitik Kehadiran
            </span>
            <span className="text-[9.5px] font-bold text-brand-gold">
              83% Hadir
            </span>
          </div>
          <p className="mt-0.5 text-[8px] text-white/50">
            248 / 300 peserta check-in QR otomatis
          </p>

          {/* Mini Bar Chart */}
          <div className="mt-2 flex h-10 items-end gap-1.5 px-1">
            {[38, 62, 78, 92, 83, 68, 96].map((h, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-0.5">
                <span
                  className="w-full rounded-t-sm"
                  style={{
                    height: `${Math.round((h / 100) * 32)}px`,
                    background:
                      idx >= 3
                        ? "linear-gradient(180deg, #D6B072 0%, rgba(214,176,114,0.35) 100%)"
                        : "rgba(255,255,255,0.16)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Built-in Event Accounting */}
        <div className="rounded-2xl border border-white/8 bg-[#171B22] p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white/90">
              Akuntansi &amp; Kas Event
            </span>
            <span className="text-[7.5px] text-emerald-400">Balance ✓</span>
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
            <div className="rounded-lg bg-[#0E1013]/80 p-1.5">
              <p className="text-[7px] text-white/45">Masuk</p>
              <p className="text-[8.5px] font-bold text-emerald-400">42,5 jt</p>
            </div>
            <div className="rounded-lg bg-[#0E1013]/80 p-1.5">
              <p className="text-[7px] text-white/45">Keluar</p>
              <p className="text-[8.5px] font-bold text-white/85">28,1 jt</p>
            </div>
            <div className="rounded-lg bg-[#0E1013]/80 p-1.5">
              <p className="text-[7px] text-white/45">Saldo</p>
              <p className="text-[8.5px] font-bold text-brand-gold">14,4 jt</p>
            </div>
          </div>
        </div>

        {/* Meeting, Schedule & Crew Communication */}
        <div className="flex items-center justify-between rounded-xl border border-brand-gold/20 bg-brand-gold/8 px-2.5 py-2">
          <div>
            <p className="text-[8.5px] font-bold text-white">
              Rapat &amp; Rundown Panitia
            </p>
            <p className="text-[7.5px] text-white/60">
              19:30 WIB · 18 Crew aktif di chat
            </p>
          </div>
          <span className="rounded-full bg-brand-gold px-2 py-0.5 text-[7.5px] font-bold text-[#0E1013]">
            Jadwal
          </span>
        </div>
      </div>

      <PhoneBottomNav active="berita" />
    </div>
  );
}
