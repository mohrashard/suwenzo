export default function SectionTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${
        dark
          ? "bg-white/10 text-white/85 border border-white/15"
          : "bg-white text-[#071535] border border-slate-200 shadow-[0_1px_2px_rgba(7,21,53,0.04)]"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-[#7DD3FC]" : "bg-[#1D4ED8]"}`} />
      {children}
    </span>
  );
}
