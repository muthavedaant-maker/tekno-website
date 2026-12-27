/** Tekno mark, traced from the company logo file. `tone="light"` is for oxblood backgrounds. */
export function LogoMark({ tone = "color", className = "" }: { tone?: "color" | "light"; className?: string }) {
  const dark = tone === "light" ? "#fcf8f2" : "#431212";
  const warm = tone === "light" ? "#e88a57" : "#a5311a";
  return (
    <svg aria-hidden viewBox="0 0 865 644" className={className}>
      <path fill={dark} d="M0 0h865v152H536v492H329V152H0zM0 299h157v345H0zM708 299h157v345H708z" />
      <path fill={warm} d="M0 182h301v462H184V271H0zM564 182h301v89H681v373H564z" />
    </svg>
  );
}

export function Logo({ tone = "color" }: { tone?: "color" | "light" }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark tone={tone} className="h-9 w-auto" />
      <span className="leading-none">
        <span className="block text-[1.35rem] font-extrabold tracking-[-0.02em]">Tekno</span>
        <span className={`mt-1 block text-[0.8rem] font-semibold ${tone === "light" ? "text-peach" : "text-muted"}`}>Sales Corp</span>
      </span>
    </span>
  );
}
