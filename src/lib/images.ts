import manifest from "../data/images.json";

/** Written by `npm run images`: [width, height, 800px version or "", 400px version] per image. */
const meta = manifest as Record<string, (number | string)[]>;

/** width/height attributes, so the browser reserves the space before the image loads. */
export function sizeOf(src: string) {
  const m = meta[src];
  return m ? { width: Number(m[0]), height: Number(m[1]) } : {};
}

/** src + srcSet: the browser picks the smallest file that is sharp enough. */
export function responsive(src: string, sizes: string) {
  const m = meta[src];
  if (!m?.[3]) return { src };
  return { src, srcSet: [`${m[3]} 400w`, m[2] && `${m[2]} 800w`, `${src} ${m[0]}w`].filter(Boolean).join(", "), sizes };
}

/** Two-column gallery without holes: every third image is wide, and an image that would sit alone goes wide too.
 *  With `only` (Project.wide), just those images are wide and the rest pair up. */
export function galleryLayout(gallery: string[], only?: string[]) {
  let col = 0;
  return gallery.map((src, i) => {
    const { width = 3, height = 2 } = sizeOf(src);
    const tall = height > width;
    const next = gallery[i + 1];
    const nextSize = next ? sizeOf(next) : {};
    const nextWide = !next || ((i + 1) % 3 === 0 && (nextSize.height ?? 2) <= (nextSize.width ?? 3));
    const wide = col === 0 && (only ? only.includes(src) || !next || only.includes(next) : (i % 3 === 0 && !tall) || nextWide);
    col = wide ? 0 : 1 - col;
    return { src, wide, tall };
  });
}
