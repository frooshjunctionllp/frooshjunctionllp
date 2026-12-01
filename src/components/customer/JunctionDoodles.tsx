/** Hand-drawn brand accents, kept decorative and clear of interactive content. */
export function JunctionDoodles({ className = "" }: { className?: string }) {
  return <div className={`junction-doodles ${className}`} aria-hidden="true">
    <svg className="doodle doodle-citrus" viewBox="0 0 100 100" fill="none"><path d="M12 51a38 38 0 0 0 76 0L12 51Z" fill="currentColor" fillOpacity=".08" /><path d="M12 51a38 38 0 0 0 76 0L12 51ZM19 58a31 31 0 0 0 62 0M50 58v23M26 60l15 17M74 60 59 77" /><path d="m44 17 5 14m22-8-8 12M22 27l12 10" /></svg>
    <svg className="doodle doodle-spark" viewBox="0 0 80 80" fill="none"><path d="m40 8 5 24 25 8-25 6-5 26-7-26L9 40l24-8 7-24Z" /><path d="m65 6 2 8 8 3-8 2-2 8-3-8-8-2 8-3 3-8Z" fill="currentColor" /></svg>
    <svg className="doodle doodle-leaf" viewBox="0 0 100 100" fill="none"><path d="M22 80C4 40 38 13 84 15c4 48-18 75-62 65Z" fill="currentColor" fillOpacity=".06" /><path d="M22 80C4 40 38 13 84 15c4 48-18 75-62 65ZM13 91l58-63M30 72l-3-27m18 12 23 2M49 52l-1-22" /></svg>
  </div>;
}
