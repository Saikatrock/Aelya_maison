/** Reprend l'esprit du logo : « AELYA » en serif, « Maison » manuscrit par-dessus. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block pb-[0.55em] leading-none ${className}`}>
      <span className="font-titre tracking-wide">AELYA</span>
      <span className="absolute bottom-0 -right-[0.35em] font-script text-[0.9em]">Maison</span>
    </span>
  );
}
