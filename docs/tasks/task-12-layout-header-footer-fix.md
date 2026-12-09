# Task 12 — Layout Fix, Responsive Header & Professional Footer

- **Date:** 2026-12-08
- **Version:** 0.12.0
- **Status:** Done

---

## 1. Scope
1. **Global Layout Structure (`app/layout.tsx`):**
   - Set `<body>` classes to `font-mono antialiased min-h-screen flex flex-col bg-void text-bone relative`.
   - Wrap `{children}` in `<main className="flex-grow">` so the footer stays pinned at the bottom without stretching.
2. **Fix Header Responsiveness (`app/components/header.tsx`):**
   - Replaced invalid `max-w-8xl` with `max-w-[1800px]`.
   - Ensured `<button>` uses `flex md:hidden` so the hamburger only appears on mobile.
   - Ensured `<nav>` uses `hidden` when closed on mobile and `md:flex` on desktop.
3. **Fix Footer (`app/components/footer.tsx`):**
   - Updated footer wrapper to `border-t border-lilac/20 py-8 mt-auto`.
   - Updated inner container to `max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ash`.
   - Kept the 16px (`w-4 h-4`) black cat SVG next to rights on the left and `gap-6` `text-sm` links on the right.
4. **Verify About Page Visibility (`app/about/components/about-hero.tsx`, `app/about/page.tsx`):**
   - Ensured `w-full` on `AboutHero` and verified `grid-cols-1 lg:grid-cols-12` and `lg:col-span-7` have no `hidden` or `opacity-0` classes.

---

## 2. Files Changed
- `app/layout.tsx`: Flex column body, `bg-void text-bone`, `flex-grow` on `<main>`.
- `app/components/header.tsx`: `max-w-[1800px]`, `flex md:hidden` button, `hidden` / `md:flex` nav.
- `app/components/footer.tsx`: `border-t border-lilac/20 py-8 mt-auto`, `max-w-[1800px]`, `gap-6` links.
- `app/about/components/about-hero.tsx`: Added `w-full` to outer `<section>`.
- `package.json`: Bumped version to `0.12.0`.
- `docs/CHANGELOG.md`: Added release notes for `0.12.0`.

---

## 3. Verification
- `npx tsc --noEmit`: Passed with 0 errors.
- `npx next build --webpack`: Passed with 0 errors; all 13 static pages generated.
