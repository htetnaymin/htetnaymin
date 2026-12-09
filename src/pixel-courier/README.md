# Pixel courier artwork

A small local artwork build for this profile. It emits nine self-contained SVG images: the animated hero, a still hero, five section banners, and LinkedIn/Email contact tags. The profile uses the hero and contact tags with native Markdown section headings. The five earlier section banners are retained in the source package. The biographical copy stays in the root README.

## Build

Requires Node.js; tested with v22.16.0. There are no npm dependencies.

From the folder containing the profile README:

```sh
node src/pixel-courier/generate.mjs
```

The command writes the nine images under `assets/`, relative to this source folder. It also works when called with an absolute script path from another directory. Generation is deterministic; it contains no timestamps or randomness.

## Source layout

- [draw.mjs](draw.mjs): palette, grouped rectangle shapes, robot poses, note/grip layers and the yellow-duck scene.
- [type.mjs](type.mjs): small grid alphabet, lettering and shared section colors.
- [motion.mjs](motion.mjs): one delivery timeline shared by the animated SVG and inspectable frame renderer.
- [generate.mjs](generate.mjs): identity composition, section banners, contact tags and asset output.

The build uses the drawing data directly. It does not read a previously generated image to reconstruct another image.

## Design decisions

The name and student detail form one identity block above the courier scene. Matching lettering and red accents connect the contact tags and retained section artwork to that identity. The computer, guidebook and notes recur across the artwork; the yellow duck references explaining a problem to a debugging duck.

The hero is 960×540, with the original scene uniformly scaled and centered beneath a compact name/student block. Its character drawings and delivery timeline are unchanged.

The profile uses an experience-led structure: a short introduction, Experience, Teaching and Leadership, Technical Skills, and Connect. Roles, organizations, dates, and contribution bullets provide the main structure. Native Markdown headings keep the experience entries together without illustrated dividers. The retained section banners are 960×88; the earlier teaching and leadership banner uses the shorter visible label “Teach and lead.” Their original asset filenames are preserved.

The artwork uses a dark `#0D1117` base and red `#F85149`, with a yellow duck and restrained secondary colors. Pixel lettering is drawn from rectangle runs rather than a remotely loaded font. The LinkedIn tag adds a blue initials tile using a local Arial/sans-serif fallback; the Email tag uses a red envelope. Both have visible pixel-lettered labels, meaningful image alternatives, and Markdown links to the contact destinations. No third-party badge service or remotely hosted font is required. Experience descriptions and language lists remain native Markdown.

## Motion and still version

The 7.72-second cycle follows a note from the courier to the duck. The robot returns empty-handed while the duck retains the note. After a final pause, the illustration resets for the next cycle.

The SVG starts with the still pose visible. Its moving layers are enabled only inside `prefers-reduced-motion: no-preference`. Presentation opacity attributes retain the still when the stylesheet is removed. A [separate still hero](../../assets/hero-still.svg) is also provided.

Local SVG/frame checks do not establish how every browser or GitHub image-processing path handles animation or motion preferences. Exact GitHub rendering, all themes, actual mobile-device behavior and screen-reader navigation remain unverified.

## Contributions

Htet Nay Min directed the visual design, selected the palette and characters, and reviewed the wording and visual iterations. AI assistance produced the artwork and generator implementation.
