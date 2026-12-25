import { CheckCircle2 } from "lucide-react";

const ranks = ["A", "K", "Q", "J", "T", "9", "8", "7", "6", "5", "4", "3", "2"];

function cellTone(row: number, col: number) {
  if (row === col) return "bg-primary/90";
  if (col > row) {
    const gap = col - row;
    if (row <= 1 && gap <= 6) return "bg-primary/80";
    if (row <= 3 && gap <= 8) return "bg-primary/55";
    if (row <= 6 && gap <= 9) return "bg-amber-400/80";
    return "bg-muted";
  }
  const gap = row - col;
  if (row <= 2 && gap <= 6) return "bg-sky-400/75";
  if (row <= 4 && gap <= 8) return "bg-sky-400/40";
  return "bg-muted";
}

export function ChartsMockup() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-border bg-background/70 p-3">
      <div className="grid gap-[3px]" style={{ gridTemplateColumns: "repeat(13, minmax(0, 1fr))" }}>
        {ranks.flatMap((_, row) =>
          ranks.map((_, col) => (
            <div key={`${row}-${col}`} className={`aspect-square rounded-[3px] ${cellTone(row, col)}`} />
          ))
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-primary" /> Raise</span>
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-sky-400" /> Call</span>
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-amber-400" /> Mixed</span>
        <span className="ml-auto font-semibold text-foreground">42.6%</span>
      </div>
    </div>
  );
}

export function TrainerMockup() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-border bg-background/70 p-4">
      <div className="mb-3 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Range drill · BTN Open</span>
        <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-foreground">Question 7</span>
      </div>
      <div className="mb-4 flex items-center gap-2">
        <span className="inline-flex h-12 w-10 items-center justify-center rounded-lg border border-border bg-card text-sm font-semibold text-foreground shadow-sm">A♠</span>
        <span className="inline-flex h-12 w-10 items-center justify-center rounded-lg border border-border bg-card text-sm font-semibold text-foreground shadow-sm">9♠</span>
        <span className="ml-1 text-xs text-muted-foreground">What's the action?</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs font-medium">
        <div className="rounded-lg border border-border bg-card px-3 py-2 text-muted-foreground">Fold</div>
        <div className="rounded-lg border border-border bg-card px-3 py-2 text-muted-foreground">Call</div>
        <div className="flex items-center justify-between rounded-lg border border-primary bg-primary px-3 py-2 text-primary-foreground">
          Raise <CheckCircle2 size={13} />
        </div>
        <div className="rounded-lg border border-border bg-card px-3 py-2 text-muted-foreground">All-in</div>
      </div>
      <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 size={13} /> Correct: A9s raises from the button
      </div>
    </div>
  );
}

export function LinesMockup() {
  const nodes = [
    { x: 125, y: 8, w: 110, label: "BTN open 2.5bb", tone: "hero" },
    { x: 125, y: 44, w: 110, label: "BB calls", tone: "neutral" },
    { x: 120, y: 80, w: 120, label: "Flop · K♠ 7♥ 2♣", tone: "street" },
    { x: 25, y: 118, w: 105, label: "Hero checks", tone: "hero" },
    { x: 230, y: 118, w: 105, label: "Hero bets 33%", tone: "hero" },
    { x: 25, y: 156, w: 105, label: "Villain checks", tone: "neutral" },
    { x: 230, y: 156, w: 105, label: "Villain calls", tone: "neutral" },
    { x: 140, y: 194, w: 80, label: "Turn · 4♦", tone: "street" },
  ];

  const toneClass: Record<string, string> = {
    neutral: "fill-card stroke-border",
    hero: "fill-primary/10 stroke-primary/50",
    street: "fill-sky-500/10 stroke-sky-500/40",
  };

  return (
    <div aria-hidden="true" className="rounded-xl border border-border bg-background/70 p-3">
      <svg viewBox="0 0 360 228" className="h-auto w-full">
        <g className="stroke-border" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <path d="M180 32 V44" />
          <path d="M180 68 V80" />
          <path d="M150 104 C150 112 77 110 77 118" />
          <path d="M210 104 C210 112 282 110 282 118" />
          <path d="M77 142 V156" />
          <path d="M282 142 V156" />
          <path d="M77 180 C77 192 140 190 155 194" />
          <path d="M282 180 C282 192 220 190 205 194" />
        </g>
        {nodes.map((node) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height="24"
              rx="6"
              className={toneClass[node.tone]}
              strokeWidth="1.2"
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + 15.5}
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              className="fill-foreground"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
