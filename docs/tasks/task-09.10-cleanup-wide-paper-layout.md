# Task 09.10 — Cleanup & Wide Paper Layout

- **Date:** 2026-11-23
- **Version:** 0.9.10
- **Status:** Done

---

## 1. Scope
1. **Fix Button Contrast (All Pages):**
   - Ensure primary button text (`bg-amethyst`) is consistently visible and high-contrast in both light and dark themes by using `text-[#09080F] font-bold` instead of theme-variable `text-void` or `text-bone`.
   - Updated buttons in `app/page.tsx`, `app/services/page.tsx`, and `app/contact/page.tsx`.
2. **Remove Kitsune SVG (`app/page.tsx`):**
   - Completely deleted the 9-line Kitsune SVG and its gradient definitions from the Home hero.
   - Retained the ambient purple radial glow (`bg-amethyst/15 blur-3xl`).
3. **Remove Generic Chart Icon in Projects (`app/projects/page.tsx`):**
   - Removed the 3 vertical bar micro-chart next to the year in `ProjectCard`. Left only the year, middle dot, and status dot.
4. **Widen Paper Layout (`app/projects/[slug]/case-study.tsx`):**
   - Upgraded case study container from `max-w-5xl` to `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
   - Increased 2-column LaTeX layout gap from `gap-8` to `gap-16` for optimal readability across large screens.
5. **Ensure Global Width Consistency:**
   - Verified that all primary pages (`app/page.tsx`, `app/about/page.tsx`, `app/projects/page.tsx`, `app/services/page.tsx`, `app/projects/[slug]/case-study.tsx`) uniformly use `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.

---

## 2. Files Changed
- `app/page.tsx`: Updated CTA button text to `text-[#09080F] font-bold`, removed Kitsune SVG block.
- `app/services/page.tsx`: Updated CTA button text from `text-void` to `text-[#09080F] font-bold`.
- `app/contact/page.tsx`: Updated CTA button text from `text-void` to `text-[#09080F] font-bold`.
- `app/projects/page.tsx`: Removed micro-bar-chart element from `ProjectCard`.
- `app/projects/[slug]/case-study.tsx`: Expanded container to `max-w-7xl` and column gap to `gap-16`.
- `package.json`: Version bumped to `0.9.10`.
- `docs/CHANGELOG.md`: Added release notes for `0.9.10`.

---

## 3. Decisions & Implementation Details
- **Explicit Color for Button Typography:** In `.light` mode, `--color-void` maps to off-white (`#F4F2F8`), which produced illegible white-on-light-purple text. Specifying `text-[#09080F]` ensures the text is consistently crisp and legible on `bg-amethyst` across all themes.
- **Editorial Width Hierarchy:** Moving the Case Study dossier to `max-w-7xl` unifies the visual container across all views while the widened `gap-16` between text columns replicates the expansive aesthetic of high-end IEEE/ACM conference technical papers.

---

## 4. Verification
- `npx tsc --noEmit`: Passed with 0 errors.
- `npx next build --webpack`: Passed with 0 errors; all static routes generated successfully.
