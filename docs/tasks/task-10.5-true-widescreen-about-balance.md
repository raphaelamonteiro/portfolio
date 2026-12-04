# Task 10.5 — True Widescreen & About Balance

- **Date:** 2026-12-03
- **Version:** 0.10.5
- **Status:** Done

---

## 1. Scope
1. **Widen Global Container (`max-w-[1800px]`):**
   - Update all primary page containers (`app/page.tsx`, `app/about/page.tsx`, `app/projects/page.tsx`, `app/services/page.tsx`, `app/projects/[slug]/case-study.tsx`) from `max-w-[1600px]` to `max-w-[1800px] mx-auto w-full px-4 sm:px-6 lg:px-8`.
2. **Fix About Page Portrait Proportions (`app/about/components/about-hero.tsx`):**
   - Replace fixed `w-[260px] sm:w-[300px]` with responsive `w-full max-w-[400px] lg:max-w-[500px]` on the portrait wrapper and `w-full aspect-[4/5]` on the image frame, aligned right on desktop (`lg:justify-end`).
   - Updated Next/Image `sizes` to `"(max-width: 1024px) 400px, 500px"`.
3. **Scale Up H1 Typography:**
   - Updated H1 headings on Home (`app/page.tsx`) and About (`app/about/components/about-hero.tsx`) to `text-5xl sm:text-6xl lg:text-7xl 2xl:text-8xl`.
4. **Adjust About Hero Grid Gap:**
   - Expanded gap between text and portrait columns from `gap-8` to `gap-12 lg:gap-20`.

---

## 2. Files Changed
- `app/page.tsx`: Container widened to `max-w-[1800px]`, H1 updated to `text-5xl sm:text-6xl lg:text-7xl 2xl:text-8xl`.
- `app/about/page.tsx`: Container widened to `max-w-[1800px]`.
- `app/about/components/about-hero.tsx`: Portrait scaled to `w-full max-w-[400px] lg:max-w-[500px]`, grid gap widened to `gap-12 lg:gap-20`, H1 updated to `text-5xl sm:text-6xl lg:text-7xl 2xl:text-8xl`.
- `app/projects/page.tsx`: Container widened to `max-w-[1800px]`.
- `app/services/page.tsx`: Container widened to `max-w-[1800px]`.
- `app/projects/[slug]/case-study.tsx`: Container widened to `max-w-[1800px]`.
- `package.json`: Bumped version to `0.10.5`.
- `docs/CHANGELOG.md`: Added release notes for `0.10.5`.

---

## 3. Verification
- `npx tsc --noEmit`: Passed with 0 errors.
- `npx next build --webpack`: Passed with 0 errors; all 13 static pages generated.
