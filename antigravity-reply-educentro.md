Not approved yet. Make these changes and keep everything else.

## 1. Reference mode, not exact
- Copy only the layout, spacing, responsiveness and interaction patterns of `/`.
- No HackerRank name, logo, text, images, illustrations, icons, customer logos, testimonials, fonts or colours in the app.
- Screenshots stay in `docs/recon/` for local reference only.
- Point links and buttons that leave the page to `#`.

## 2. Brand: use only my kit in `EduCentro_Brand_Kit\`
Read `EduCentro_Brand_Guidelines.pdf` first.

**Colours** (variables from `05_Colors\EduCentro_colors.css`)
- Body text: Ink. Headings: Navy or Ink. Secondary text: Slate.
- Primary buttons: Blue with white text. Links: Blue.
- Dark sections: Navy or Ink. Tinted sections: Mist.
- Sky: decoration, or text on Navy/Ink. Never text on white or Mist, and no white text on Sky.

**Type:** Montserrat, self-hosted. Headlines 600; subheadings, labels and buttons 500; body 400 at line-height 1.5; captions 300.

**Logo** (`01_Logos\SVG\`)
- Horizontal colour on white or Mist, horizontal white on Navy, Blue or Ink, black on Sky.
- At least 120px wide (symbol only: 24px). Clear space equals the height of the capital E.
- Never redraw, recolour, stretch or add effects.

**Other assets**
- Favicon: `favicon.svg`, `favicon.ico` and `apple-touch-icon_512.png` from `02_Icons_Favicon\`.
- Share image: `03_Social_Media\EduCentro_Open_Graph_share_1200x630_light.png`.
- UI icons: Lucide.
- Do not use the contact details in `04_Stationery\`. They are examples.

## 3. Content
- Placeholder text and neutral placeholder images at the same dimensions.
- Do not invent testimonials, customer names or statistics. Mark them as placeholders.
- Size the text so headings wrap to the same number of lines as the live page.

## 4. Changes to R1 and R3
- "Every value from the live site" applies to layout and behaviour. Colours, fonts, logo and content come from the sections above.
- Do not download any assets from the target site.
- Record each element's colour role (primary, surface, border, muted) and map it to my palette.

## 5. Replace the 2% pixel-mismatch criterion
- Playwright compares section and component boxes against the live page at 390, 768 and 1440px.
- Position, width, padding and gaps are within 4px. List any exceptions caused by Montserrat wrapping differently.
- All text passes WCAG AA contrast.
