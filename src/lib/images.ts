import manifest from "../data/images.json";

/** Written by `npm run images`: [width, height, small version?] per image. */
const meta = manifest as Record<string, (number | string)[]>;

/** width/height attributes, so the browser reserves the space before the image loads. */
export function sizeOf(src: string) {
  const m = meta[src];
  return m ? { width: Number(m[0]), height: Number(m[1]) } : {};
}

/** src + srcSet: cards load the small version, large screens still get the original. */
export function responsive(src: string, sizes: string) {
  const m = meta[src];
  return m?.[2] ? { src, srcSet: `${m[2]} 800w, ${src} ${m[0]}w`, sizes } : { src };
}

/** Two-column gallery without holes: every third image is wide, and an image that would sit alone goes wide too. */
export function galleryLayout(gallery: string[]) {
  let col = 0;
  return gallery.map((src, i) => {
    const { width = 3, height = 2 } = sizeOf(src);
    const tall = height > width;
    const next = gallery[i + 1];
    const nextSize = next ? sizeOf(next) : {};
    const nextWide = !next || ((i + 1) % 3 === 0 && (nextSize.height ?? 2) <= (nextSize.width ?? 3));
    const wide = col === 0 && ((i % 3 === 0 && !tall) || nextWide);
    col = wide ? 0 : 1 - col;
    return { src, wide, tall };
  });
}
