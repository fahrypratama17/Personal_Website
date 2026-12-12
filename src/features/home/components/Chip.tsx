const Chip = ({ children }: { children: React.ReactNode }) => {
  return (
    <span className="font-heading bg-black-100/60 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[10px] tracking-[0.25em] text-white/70 uppercase backdrop-blur-sm md:text-xs">
    {children}
  </span>
  )
}
export default Chip