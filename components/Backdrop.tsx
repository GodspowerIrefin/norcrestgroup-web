/**
 * Faint technical-drawing line work used as section backgrounds.
 * All stroke currentColor so they adapt to dark and off-white bands;
 * parents set position, size, and a low opacity.
 */

function Frame({
  viewBox,
  className,
  children,
}: {
  viewBox: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMax meet"
    >
      {children}
    </svg>
  );
}

/** Network topology: core switch, distribution row, and rack elevations. */
export function NetworkLines({ className }: { className?: string }) {
  return (
    <Frame viewBox="0 0 900 420" className={className}>
      <path d="M400 30h100v40h-100zM415 50h10M435 50h10M455 50h30" strokeWidth="1.5" />
      <path d="M450 70v40M150 110h600M150 110v30M450 110v30M750 110v30" />
      <path d="M100 140h100v30h-100zM400 140h100v30h-100zM700 140h100v30h-100z" strokeWidth="1.25" />
      <path d="M150 170v50M450 170v50M750 170v50" />
      <path d="M90 220h120v160h-120zM390 220h120v160h-120zM690 220h120v160h-120z" strokeWidth="1.5" />
      <path d="M90 252h120M90 284h120M90 316h120M90 348h120M390 252h120M390 284h120M390 316h120M390 348h120M690 252h120M690 284h120M690 316h120M690 348h120" strokeWidth="0.75" />
      <path d="M210 155h190M500 155h200" strokeWidth="0.75" strokeDasharray="4 8" />
      <path d="M0 380h900" strokeWidth="0.5" strokeDasharray="2 10" />
    </Frame>
  );
}

/** Transmission towers with catenary spans. */
export function TowerLines({ className }: { className?: string }) {
  return (
    <Frame viewBox="0 0 700 520" className={className}>
      <path d="M170 480L210 120l40 360M180 220h60M172 320h76M160 480h100" strokeWidth="1.25" />
      <path d="M182 220l52 100M238 220l-52 100" strokeWidth="0.75" />
      <path d="M196 120h28M196 120l-18 -34M224 120l18 -34" strokeWidth="1.25" />
      <path d="M480 480L510 180l30 300M488 260h44M482 340h56M472 480h76" strokeWidth="1.25" />
      <path d="M490 260l40 80M530 260l-40 80" strokeWidth="0.75" />
      <path d="M500 180h20M500 180l-14 -28M520 180l14 -28" strokeWidth="1.25" />
      <path d="M178 88q160 120 316 66M242 88q140 100 250 64" strokeWidth="0.75" />
      <path d="M534 154q90 60 166 40M494 152q-160 80 -300 -40" strokeWidth="0.75" />
      <path d="M0 480h700" strokeWidth="0.5" strokeDasharray="2 10" />
    </Frame>
  );
}

/** Survey contours with crosshair station marks. */
export function ContourLines({ className }: { className?: string }) {
  return (
    <Frame viewBox="0 0 900 360" className={className}>
      <path d="M0 300q220 -70 420 -20t480 -30" strokeWidth="0.75" />
      <path d="M0 250q240 -80 440 -30t460 -40" strokeWidth="0.75" />
      <path d="M0 200q260 -90 460 -40t440 -50" strokeWidth="0.75" />
      <path d="M0 150q280 -100 480 -50t420 -55" strokeWidth="0.75" />
      <path d="M320 214v24M308 226h24" />
      <path d="M620 160v24M608 172h24" />
      <path d="M150 262v24M138 274h24" />
    </Frame>
  );
}

/** The Norcrest N mark as a large contour. */
export function MarkLines({ className }: { className?: string }) {
  return (
    <Frame viewBox="0 0 400 400" className={className}>
      <rect x="10" y="10" width="380" height="380" strokeWidth="1.5" />
      <path d="M110 300V100l180 200V100" strokeWidth="2" />
      <path d="M10 200h-0M110 60v-30M290 370v-30" strokeWidth="0.75" strokeDasharray="2 8" />
    </Frame>
  );
}
