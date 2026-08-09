/**
 * Eyebrow
 * --------
 * Small stamp-style label used above every section heading.
 * This is the page's signature structural device: a little dotted
 * "seal" mark that echoes the perforated ring of the client's logo,
 * used consistently to mark the start of each new section.
 */

interface EyebrowProps {
  children: string;
  align?: "left" | "center";
}

export function Eyebrow({ children, align = "left" }: EyebrowProps) {
  return (
    <div
      className={`flex items-center gap-2 mb-4 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-clay" aria-hidden="true" />
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-olive-dark">
        {children}
      </span>
    </div>
  );
}
