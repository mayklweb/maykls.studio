import Link from "next/link";

// Each layer: [blurPx, [stop% where mask is 0→1→1→0]]
const BLUR_LAYERS: { blur: number; stops: [number, number][] }[] = [
  {
    blur: 64,
    stops: [
      [1, 0],
      [1, 12.5],
      [1, 25],
      [0, 37.5],
    ],
  },
  {
    blur: 32,
    stops: [
      [0, 12.5],
      [1, 25],
      [1, 37.5],
      [0, 50],
    ],
  },
  {
    blur: 16,
    stops: [
      [0, 25],
      [1, 37.5],
      [1, 50],
      [0, 62.5],
    ],
  },
  {
    blur: 8,
    stops: [
      [0, 37.5],
      [1, 50],
      [1, 62.5],
      [0, 75],
    ],
  },
  {
    blur: 4,
    stops: [
      [0, 50],
      [1, 62.5],
      [1, 75],
      [0, 87.5],
    ],
  },
  {
    blur: 2,
    stops: [
      [0, 62.5],
      [1, 75],
      [1, 87.5],
      [0, 100],
    ],
  },
  {
    blur: 1,
    stops: [
      [0, 75],
      [1, 87.5],
      [1, 100],
    ],
  },
  {
    blur: 0.5,
    stops: [
      [0, 87.5],
      [1, 100],
    ],
  },
];

const mask = (stops: [number, number][]) =>
  `linear-gradient(to bottom, ${stops
    .map(([a, p]) => `rgba(0,0,0,${a}) ${p}%`)
    .join(", ")})`;

function Header() {
  return (
    <header className="fixed min-h-14 top-0 z-10 w-full py-2.5 p-[clamp(16px,1.25vw+12px,24px)] flex justify-between">
      <div
        aria-hidden
        className="
          absolute inset-0 -z-1 pointer-events-none
          after:content-[''] after:absolute after:top-0 after:start-0
          after:w-6 after:h-12 after:rounded-ss-3xl
          after:shadow-[0_-24px_0_0_light-dark(#f1f1f4,#19191a)]
          after:transition-[border-radius] after:duration-250
          after:ease-[cubic-bezier(.25,.1,.25,1)]
        "
      >
        {BLUR_LAYERS.map(({ blur, stops }) => (
          <div
            key={blur}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask(stops),
              WebkitMaskImage: mask(stops),
            }}
          />
        ))}
      </div>

      <div className="header__area header__area--start">
        <Link className="text-2xl font-syne tracking-tighter" href="/">
          Oddiy
        </Link>
      </div>

      <nav className="flex gap-6 header__area header__area--center">
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <div className="header__area header__area--end">
        <p>12:11 Tashkent, Uzbekistan</p>
      </div>
    </header>
  );
}

export default Header;
