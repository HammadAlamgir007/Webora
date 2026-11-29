# Webora asset notes

A small set of locally hosted visuals for the Webora discovery index. No third-party image is hotlinked in the UI.

## `categories/developer-workspace.webp`

- Source: Unsplash image CDN, photo ID `photo-1498050108023-c5249f4df085`
- Preview/source search: <https://unsplash.com/s/photos/developer-workspace>
- Downloaded as a WebP derivative from Unsplash's image CDN, constrained to 1200px wide.
- License: Unsplash License — <https://unsplash.com/license>
- The Unsplash License permits free commercial and non-commercial use; attribution is appreciated but not required. The asset remains subject to Unsplash's prohibited-use terms.
- Intended use: editorial card for developer-tool discovery. Not used as a background or as a product/logo endorsement.

## `backgrounds/*.svg`

- Six plain abstract backgrounds: `sky`, `peach`, `sage`, `lilac`, `sand`, and `ink`.
- Source: original artwork drawn for Webora. No third-party license or attribution applies.
- Intended use: decorative page and section backgrounds through `src/components/Backdrop.tsx`. Names and page assignments live in `src/data/backdrops.ts`.
- `ink` is dark and is only for blocks with white text. The other five are pale enough for dark text.

## Icons

UI icons come from the already-installed `lucide-react` package (`lucide.dev`), version 1.82.0, licensed under ISC. They are rendered as inline SVGs by the existing components; no remote icon requests are made.

## Asset policy

Keep visuals relevant to software discovery, privacy, productivity, design, and learning. Prefer local optimized SVG/WebP assets and verify each source's license before adding it. Avoid random stock imagery, cartoon illustrations, and assets that require payment or attribution workflows unless approved.
