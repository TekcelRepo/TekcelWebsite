// The slanted section edges of the original site.
const SHAPES = {
  valley: {
    fill: "rgba(212,212,212,0.26)",
    soft: "M1094.44 119L172.7 68.72a74.54 74.54 0 0 1-25.19-5.95L0 0v140h1280V0l-133.85 102c-15.84 12.09-33.7 17.95-51.71 17z",
    solid: "M1093.48 131.85L173 94a76.85 76.85 0 0 1-36.79-11.46L0 0v140h1280V0l-131.81 111.68c-16.47 13.96-35.47 20.96-54.71 20.17z",
  },
  ridge: {
    fill: "#fafafa",
    soft: "M978.81 122.25L0 0h1280l-262.1 116.26a73.29 73.29 0 0 1-39.09 5.99z",
    solid: "M983.19 95.23L0 0h1280l-266 91.52a72.58 72.58 0 0 1-30.81 3.71z",
  },
  peak: {
    fill: "#31323c",
    soft: "M640 139L0 0v140h1280V0L640 139z",
    solid: "M640 139L0 42v98h1280V42l-640 97z",
  },
  roof: { fill: "#161616", soft: "", solid: "M640 139L0 0v140h1280V0L640 139z" },
  notch: {
    fill: "#fff",
    soft: "M0 140l640-70 640 70V0L640 70 0 0v140z",
    solid: "M0 140h1280L640 70 0 140z",
  },
  wave: {
    fill: "#fff",
    soft: "M0 24.31c43.46-5.69 94.56-9.25 158.42-9.25 320 0 320 89.24 640 89.24 256.13 0 307.28-57.16 481.58-80V140H0z",
    solid: "M1280 51.76c-201 12.49-242.43 53.4-513.58 53.4-320 0-320-57-640-57-48.85.01-90.21 1.35-126.42 3.6V140h1280z",
  },
  arch: {
    fill: "#fff",
    soft: "M556.45 119.74C953.41 140 1280 14 1280 14v126H0V0s159.5 99.48 556.45 119.74z",
    solid: "M640 140c353.46 0 640-140 640-139v140H0V0s286.54 140 640 140z",
  },
  chevron: {
    fill: "rgba(212,212,212,0.38)",
    soft: "M1280 0L640 70 0 0v140l640-70 640 70V0z",
    solid: "M1280 0H0l640 70 640-70z",
  },
};

export type DividerShape = keyof typeof SHAPES;

export function Divider({ shape, flip, fill, className }: { shape: DividerShape; flip?: boolean; fill?: string; className: string }) {
  const s = SHAPES[shape];
  return (
    <svg
      aria-hidden
      viewBox="0 0 1280 140"
      preserveAspectRatio="none"
      fill={fill ?? s.fill}
      className={`pointer-events-none absolute inset-x-0 w-full ${flip ? "-scale-y-100" : ""} ${className}`}
    >
      {s.soft && <path d={s.soft} fillOpacity=".5" />}
      <path d={s.solid} />
    </svg>
  );
}
