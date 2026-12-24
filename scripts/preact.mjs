/**
 * The code is written as normal React; the build swaps in Preact, which does the same job
 * in a tenth of the size. Shared by vite.config.ts and scripts/prerender.mjs.
 */
export const preact = {
  resolve: {
    alias: [
      { find: /^react-dom\/client$/, replacement: "preact/compat/client" },
      { find: /^react-dom\/server$/, replacement: "preact/compat/server" },
      { find: /^react\/jsx-(dev-)?runtime$/, replacement: "preact/jsx-runtime" },
      { find: /^react(-dom)?$/, replacement: "preact/compat" },
    ],
  },
};
