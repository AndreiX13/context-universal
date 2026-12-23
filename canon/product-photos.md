# Canon — Product photos with a generated background

> Learned on 23 Dec 2026, on a decorated cake with lettering. The owner generates the background by hand
> in Gemini; we write the prompt, check the result and finish the photo. Figures below are from that one
> job, measured by us. They are not a benchmark.

## The rule

The customer must see the real product. The generator changes what is around it, never the product.

## The steps

1. **Pick the frame where the whole product has free space on every side.** Whatever is cut off, the
   generator invents.
2. **Name every part that must stay, and count what can be counted** (letters, rays, flowers). "Exactly 21
   rays" can be checked afterwards; "the same rays" cannot.
3. **Ask for a calm corner** in a tone the logo can be read on.
4. **Compare with the original, part by part:** letters first, then counts, then texture. A product that
   looks nicer than the photo has been redrawn.
5. **Put the real product back over the scene.** The generated file was 895×1120, the photo 3024×3780.
   Because the prompt kept the angle, the two aligned with feature matching (SIFT, RANSAC homography, mean
   error 1 px at 2160 px wide). Keep the scene's own outline for the last few pixels so no halo appears,
   and match only the broad brightness, not the colours.
   When the generator has shifted the perspective a little, one homography is not enough (mean error 5 px on
   the second scene). A smooth thin-plate spline through matched points brought it to 0.8 px. Optical flow
   bent the top edge of the cake, where the surface has no detail to follow.
   When the new background is as colourful as the product, take the mask from a neutral photo of it.
   If the alignment is still not clean, do not composite: stay with the generated image or ask for a new one.
6. **Zoom to 300% on every edge you touched.** Here, removing invented creases left a square grey notch at
   the end of the cleaned area. It was invisible at full size and missed by the first check.

## Not verified

Whether this holds for soft or transparent products (glass, whipped cream, steam), where the edge has no
clear line.
