# Portfolio design QA

The comparison covered all five pages on the published site and the Vite preview. [Published site](https://goal-delay-818645.framer.app/) · [Local preview](http://127.0.0.1:5173/)

## Visual comparison

- Desktop used a 1440 × 900 CSS viewport. The browser captured both sides as 1417 × 900 images at 1× with the same right-edge crop. [Side-by-side desktop captures](</tmp/divyanshu-framer-reference/qa/desktop-comparison.png>)
- The narrow viewport used 390 × 844 CSS pixels. Both captures were 390 × 844 at 1×. All five pages retained the source’s text and control clipping at this width. [Side-by-side narrow captures](</tmp/divyanshu-framer-reference/qa/mobile-comparison.png>)
- The desktop hero’s text, portrait, gradient, and navigation were compared at the top of the page after the entrance animation. The hero title measured 64 px at x=132, y=420 on both sides. The portrait measured approximately 382 × 548 px and the navigation pill 416 × 48 px in both renders. [Homepage detail](</tmp/divyanshu-framer-reference/qa/desktop-home-comparison.png>)
- The Dunzo and Bantr cover cards were captured at matching scroll offsets with their moving media visible. Their cards and captions use the same dimensions, type, and copy. The looping animation frames vary by capture time. [Dunzo card](</tmp/divyanshu-framer-reference/qa/detail-dunzo-comparison.png>) · [Bantr card](</tmp/divyanshu-framer-reference/qa/detail-bantr-comparison.png>)
- The source and local page heights matched on all five routes at both widths. The side-by-side views were checked for font families, weights, line heights, wrapping, alignment, spacing, radii, shadows, color, gradients, image crop and clarity, and visible copy.

## Findings and fixes

- **P2 · Missing case-study labels.** A CSS variable naming collision hid the Dunzo card title and case-study role labels. Restoring the two sets of typography variables resolved it. The recaptured Bantr and Dunzo views show the labels and the source page heights.
- **P2 · About portrait entrance.** The first comparison caught the source portrait still scaling in. The local portrait now uses the source’s half-scale starting position and 400 ms delay. The recaptured settled portrait matches in size and position.
- **P3 · Platform UI and animation timing.** The local version recreates the public Framer badge and omits Framer’s editor control. Scroll reveals use CSS transitions and intersection detection, so their easing and start time can differ slightly from the source.

## Interaction checks

- Followed Home, Eye Candy, and Who’s Divyanshu? through the shared navigation and checked the active page indicator.
- Opened the Dunzo and Bantr case studies from their homepage cards and verified the back link to Home.
- Verified that both homepage Lottie covers rendered and the Bantr MP4 played. Checked the Figma link target and the existing Dunzo YouTube embed URL. Playback of the external YouTube embed was outside the local media check.
- Checked the browser console during local navigation and ran `npm run build` and `npm run test:sites`.

final result: passed
