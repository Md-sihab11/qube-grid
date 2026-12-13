# QubeGrid — Theme Customization Interface

**Role:** Frontend Developer Technical Assessment  
**Stack:** Next.js App Router, React, TypeScript, Tailwind CSS  
**Data:** Mock data + React state + browser LocalStorage only  
**Submission deadline:** 16 December 2026, 11:59 PM

---

## 1. Product goal

Build a polished ecommerce theme editor. A user edits settings in a left-side customization panel and sees the storefront update immediately in a right-side preview. The same theme configuration must power both the settings controls and the preview. Do not build a backend, API, authentication system, or database.

### Main user flow

1. Open the theme editor.
2. Choose one of the five settings tabs: General, Header, Hero Section, Featured Products, or Footer.
3. Change a setting.
4. See the storefront preview update without a page refresh.
5. Switch the preview between Desktop and Mobile.
6. Refresh the page and find the latest saved theme settings restored from LocalStorage.

### Definition of done

The assessment is complete when all required settings work, all enabled storefront sections render from the shared theme state, disabled sections disappear, theme colors and font update dynamically, desktop/mobile preview modes work, and the project builds and deploys successfully.

---

## 2. Scope and priorities

### Must-have (build these first)

- [ ] Two-area editor layout: settings panel on the left, live preview on the right.
- [ ] Five settings tabs.
- [ ] General: store name, primary color, secondary color, font selection.
- [ ] Header: logo URL, editable navigation items, announcement-bar visibility.
- [ ] Hero: enable/disable, heading, subheading, background-image URL, button text, button URL.
- [ ] Featured Products: enable/disable, heading, product count, product selection from mock data.
- [ ] Footer: description, editable social links, copyright text.
- [ ] Instant live preview using the same state as the editor.
- [ ] Desktop and Mobile preview modes.
- [ ] Hidden/disabled sections do not render in the storefront preview.
- [ ] CSS variables for dynamic primary/secondary colors and font.
- [ ] LocalStorage persistence.
- [ ] Responsive editor layout and usable form controls.
- [ ] README, GitHub repository, and Vercel deployment.

### Bonus (only after all must-haves work)

1. **Undo/Redo** — history of theme configurations.
2. **Local image preview** — choose an image from the device with a file input and preview it using an object URL. Do not upload it to a server. Revoke object URLs when they are replaced or the component is removed.
3. **Discard/reset confirmation** — confirm before restoring default theme values.
4. **Section drag-and-drop** — optional and lowest priority. Skip it if it risks the required features or deadline.

Do not spend time on backend work, API integration, login, payments, or a real ecommerce checkout. These are explicitly outside the assessment scope.

---

## 3. UI and layout direction

### Editor workspace

- Use a clean, professional SaaS-style workspace.
- Top bar: QubeGrid name/mark, editor title, save status, and a reset action if implemented.
- Main workspace: left customization panel and right preview area.
- Left panel: five clearly labelled tabs. The selected tab displays only its relevant settings.
- Right panel: preview toolbar with Desktop/Mobile controls and a storefront canvas.
- Use restrained borders, consistent spacing, readable labels, clear focus states, and compact controls.
- Avoid excessive gradients, oversized cards, decorative charts, and unnecessary dashboard widgets.

### Storefront preview

Build a coherent demo storefront with mock products. It should look like a real small ecommerce store, not a wireframe. Use a consistent layout for the announcement bar, header, hero, product grid, and footer.

### Desktop and Mobile behaviour

- Desktop mode: render the storefront in a wide preview canvas.
- Mobile mode: render the storefront inside a narrow, centred mobile viewport (approximately 390px wide, constrained by available space).
- Do not merely shrink the entire preview with CSS transforms. Use a real responsive-width preview container so text wraps and grids respond naturally.
- The editor itself must also remain usable on smaller screens. On narrow screens, stack or switch between the settings panel and preview instead of forcing an unreadable two-column layout.

---

## 4. Component architecture

Keep components focused. `page.tsx` must not contain the whole application.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── editor/
│   │   ├── ThemeEditorShell.tsx
│   │   ├── EditorHeader.tsx
│   │   ├── EditorSidebar.tsx
│   │   ├── EditorTabs.tsx
│   │   └── settings/
│   │       ├── GeneralSettings.tsx
│   │       ├── HeaderSettings.tsx
│   │       ├── HeroSettings.tsx
│   │       ├── FeaturedProductsSettings.tsx
│   │       └── FooterSettings.tsx
│   │
│   ├── preview/
│   │   ├── LivePreview.tsx
│   │   ├── PreviewToolbar.tsx
│   │   ├── Storefront.tsx
│   │   └── sections/
│   │       ├── AnnouncementBar.tsx
│   │       ├── StoreHeader.tsx
│   │       ├── StoreHero.tsx
│   │       ├── FeaturedProducts.tsx
│   │       └── StoreFooter.tsx
│   │
│   └── ui/
│       ├── FormField.tsx
│       ├── ColorField.tsx
│       ├── ImageUrlField.tsx
│       ├── ToggleField.tsx
│       └── EmptyState.tsx
│
├── context/
│   └── ThemeContext.tsx
├── hooks/
│   └── useTheme.ts
├── data/
│   ├── defaultTheme.ts
│   └── products.ts
├── types/
│   └── theme.ts
└── lib/
    ├── storage.ts
    └── theme-utils.ts
```

If the generated starter project uses a slightly different convention, keep its working setup and adapt the file locations without restructuring everything unnecessarily.

### Component responsibilities

| Component | Responsibility |
|---|---|
| `ThemeEditorShell` | Main client-side composition; places editor and preview together. |
| `EditorHeader` | Product name, save status, and optional reset action. |
| `EditorSidebar` | Hosts the settings tabs and active settings component. |
| `EditorTabs` | Tracks which of the five settings panels is visible. |
| `GeneralSettings` | Edits store identity, theme colors, and font. |
| `HeaderSettings` | Edits logo URL, menu items, and announcement visibility. |
| `HeroSettings` | Edits hero content, image, CTA, and enabled state. |
| `FeaturedProductsSettings` | Selects mock products, display count, heading, and enabled state. |
| `FooterSettings` | Edits description, social links, and copyright. |
| `LivePreview` | Owns preview mode and renders the storefront canvas. |
| `Storefront` | Applies theme CSS variables and composes storefront sections. |
| Storefront section components | Render one storefront section using props; do not own a second copy of theme state. |
| `ThemeContext` | Exposes the shared theme state and update actions. |
| `useTheme` | Small typed hook for accessing the context and guarding against use outside the provider. |
| `storage.ts` | Reads/writes the theme configuration in LocalStorage safely. |
| `theme-utils.ts` | Contains small pure helpers such as theme validation/normalization and CSS variable mapping. |

---

## 5. TypeScript data model

Use explicit interfaces and avoid `any`. Keep the model in `src/types/theme.ts`.

```ts
export type FontFamily = "modern" | "classic" | "mono";

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: FontFamily;
}

export interface HeaderSettings {
  logoUrl: string;
  menuItems: string[];
  announcementEnabled: boolean;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImage: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productsToDisplay: number;
  selectedProductIds: string[];
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyright: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
}
```

Use a stable product type in `src/data/products.ts`, for example:

```ts
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}
```

Create 6–8 mock products with reliable image URLs. The preview must only show products whose IDs are selected, capped by `productsToDisplay`. Handle the case where no products are selected with a friendly empty state.

### Important data rules

- Keep `selectedProductIds` as product IDs, not copied product objects.
- Treat `productsToDisplay` as a positive integer and cap it to the selected product count.
- Give editable menu/social items stable IDs if the UI supports add/remove/reorder operations.
- Provide sensible defaults for every field so the first render looks complete.
- When loading persisted data, tolerate missing or outdated fields by merging/normalizing it against the default configuration. Do not assume LocalStorage always contains a valid complete object.

---

## 6. State management and data flow

Use **React Context + `useReducer`** for shared theme configuration. This is enough for the assessment and avoids adding an unnecessary state-management dependency.

### State ownership

- The theme configuration lives in one provider near the editor shell.
- Settings components read values and dispatch typed updates.
- Preview components receive the same theme configuration, either through the context or explicit props. Prefer explicit props for presentational storefront section components.
- Preview mode (`desktop` or `mobile`) and active settings tab are UI state, not theme configuration. Keep them local to the relevant editor/preview components.
- Do not maintain separate editable state inside each settings form or a second theme object inside the preview.

### Suggested actions

```ts
type ThemeAction =
  | { type: "UPDATE_GENERAL"; payload: Partial<GeneralSettings> }
  | { type: "UPDATE_HEADER"; payload: Partial<HeaderSettings> }
  | { type: "UPDATE_HERO"; payload: Partial<HeroSettings> }
  | {
      type: "UPDATE_FEATURED_PRODUCTS";
      payload: Partial<FeaturedProductsSettings>;
    }
  | { type: "UPDATE_FOOTER"; payload: Partial<FooterSettings> }
  | { type: "RESET_THEME" };
```

Implement immutable reducer updates. Updating one group must preserve every other group. For nested arrays such as menu items and social links, dispatch a complete updated array or add focused actions if that makes the UI clearer.

### Live preview flow

```text
Settings input
    ↓
Typed dispatch(action)
    ↓
Theme reducer updates ThemeConfig
    ├──→ Settings controls show the new value
    ├──→ Storefront preview re-renders immediately
    └──→ Persistence effect saves the new configuration
```

### LocalStorage and hydration

- Use one versioned key, such as `qubegrid-theme-v1`.
- Access `window.localStorage` only in client-side effects or guarded browser-only functions. Never access `window` during server rendering.
- Avoid hydration mismatches: render with the default theme initially, then load and normalize the saved theme in a mount effect. You may show a small loading state until the saved theme is loaded.
- Save updates to LocalStorage after hydration, not before. Otherwise the default theme could overwrite a user's saved configuration during the initial mount.
- Wrap parsing and storage operations in `try/catch`. If stored data is invalid or storage is unavailable, fall back to defaults without crashing.
- Reset should update React state and persistence consistently.

### CSS variables

Apply CSS variables to the storefront preview root, not globally to the entire editor. Suggested variables:

```css
--store-primary
--store-secondary
--store-font
```

Map the selected font to a safe CSS font stack. Use the primary variable for major actions and highlights; use the secondary variable for complementary backgrounds or accents. Ensure text remains readable against the selected colors. Do not concatenate arbitrary CSS from user input.

---

## 7. Mock data and default storefront

Create a polished default store identity (for example, **Northstar Goods**) so the preview looks complete immediately. This is sample content and should be editable through the settings panel.

Suggested default content:

- Store name: Northstar Goods
- Menu: Home, Shop, About, Contact
- Announcement bar: a short sample delivery message, shown when enabled
- Hero heading: a clear ecommerce headline
- Hero subheading: one short supporting sentence
- CTA: “Shop now” linking to `#products`
- Featured section: “Popular picks”
- Products: 6–8 mock items across a few categories
- Footer: concise store description and sample social links

Use image URLs that load reliably. Include graceful fallbacks when a logo, hero, or product image fails to load. Never let a missing image break the layout.

---

## 8. Form and interaction requirements

- Every input must have a visible label.
- Use controlled inputs whose `value` comes from the shared theme state.
- Color controls should update immediately and show the selected hex value where practical.
- URL fields should accept empty values and handle invalid URLs gracefully. Do not crash the preview because a URL is malformed.
- Header menu items: support editing and removing existing items; an add-item action is a useful enhancement.
- Social links: support editing and removing entries; an add-link action is a useful enhancement.
- Product selector: make selected/unselected state visually clear. Prevent duplicate product IDs.
- Section toggles: clearly communicate enabled/disabled state.
- Buttons must have clear hover, focus, active, and disabled states.
- Add accessible names/labels to icon-only buttons.
- Do not use `alert()` for routine interactions. Use the installed Sonner package for concise feedback when useful.

---

## 9. Suggested implementation milestones

### Milestone 0 — Verify the generated project

- [ ] Run the app with `npm run dev`.
- [ ] Confirm the starter page opens at `http://localhost:3000`.
- [ ] Inspect the generated `package.json`, `src/app/globals.css`, and Tailwind setup before editing.
- [ ] Confirm the installed versions and existing configuration. Do not replace the Tailwind setup blindly.

### Milestone 1 — Types, mock data, and defaults

- [ ] Add theme and product interfaces.
- [ ] Add default theme configuration.
- [ ] Add mock product list.
- [ ] Add small theme utility functions.
- [ ] Confirm TypeScript has no errors.

**Checkpoint:** the app has one typed default theme and a usable mock product list.

### Milestone 2 — Shared state and persistence

- [ ] Build the typed theme reducer.
- [ ] Build the Theme Context provider and `useTheme` hook.
- [ ] Implement safe LocalStorage load/save.
- [ ] Add hydration handling to avoid server/client mismatch.
- [ ] Add a reset-to-default action.

**Checkpoint:** changing a temporary test control updates context, survives refresh, and reset restores defaults.

### Milestone 3 — Editor shell and settings tabs

- [ ] Build the editor header and two-area layout.
- [ ] Build the five-tab navigation.
- [ ] Build General settings.
- [ ] Build Header settings.
- [ ] Build Hero settings.
- [ ] Build Featured Products settings.
- [ ] Build Footer settings.
- [ ] Confirm every field dispatches the correct typed action.

**Checkpoint:** every required setting can be changed from the editor and the state updates correctly.

### Milestone 4 — Storefront and live preview

- [ ] Build announcement bar and store header.
- [ ] Build hero section.
- [ ] Build featured product grid using selected mock products.
- [ ] Build footer.
- [ ] Compose all sections inside Storefront.
- [ ] Apply dynamic CSS variables and font selection.
- [ ] Hide disabled sections.
- [ ] Add Desktop/Mobile preview modes.

**Checkpoint:** all editor changes are reflected immediately in the preview without refresh.

### Milestone 5 — Polish, validation, and deployment

- [ ] Test all fields and edge cases.
- [ ] Test LocalStorage after refresh.
- [ ] Test disabled sections.
- [ ] Test mobile and desktop preview layouts.
- [ ] Check broken image fallbacks and long text wrapping.
- [ ] Run lint and production build.
- [ ] Write README with setup, architecture, state flow, and features.
- [ ] Push the finished code to GitHub.
- [ ] Deploy to Vercel and test the deployed URL.
- [ ] Submit the GitHub and live deployment links through the provided form.

### Milestone 6 — Bonus (only if time remains)

- [ ] Add undo/redo.
- [ ] Add local image selection preview.
- [ ] Add a discard/reset confirmation dialog.
- [ ] Consider drag-and-drop only after the above items are stable.

---

## 10. Manual acceptance test checklist

### General

- [ ] Changing store name updates the storefront branding.
- [ ] Primary and secondary color changes are visible immediately.
- [ ] Changing font updates storefront typography.

### Header

- [ ] Logo URL displays a logo; empty/broken URL falls back gracefully.
- [ ] Menu items update in the preview.
- [ ] Announcement bar disappears when disabled.

### Hero

- [ ] Heading, subheading, button text, and button URL update correctly.
- [ ] Background image updates and has a fallback.
- [ ] Hero disappears when disabled.

### Featured products

- [ ] Section heading updates.
- [ ] Selecting/deselecting products updates the preview.
- [ ] Display count is respected.
- [ ] No selected products produces a helpful empty state.
- [ ] Section disappears when disabled.

### Footer

- [ ] Description and copyright update.
- [ ] Social links update and render only when valid/useful.

### Preview, persistence, and quality

- [ ] Desktop preview is wide and readable.
- [ ] Mobile preview behaves like a narrow responsive viewport.
- [ ] Switching modes does not reset theme values.
- [ ] A refresh preserves saved theme settings.
- [ ] Reset restores the default theme and updates LocalStorage.
- [ ] No horizontal overflow at common viewport sizes.
- [ ] No browser console errors during normal use.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.

---

## 11. Commands

Run these from the project root (`qubegrid`).

```bash
# Start development server
npm run dev

# Run lint checks
npm run lint

# Verify production build
npm run build

# Run the production build locally
npm run start
```

Before adding packages, inspect `package.json`. The initial setup is expected to include Next.js, React, TypeScript, Tailwind CSS, and the additional packages installed for this assessment (Lucide React, Framer Motion, and Sonner). Do not add libraries without a clear need.

---

## 12. README requirements

The final README should include:

1. Project title and short description.
2. Screenshot or GIF of the editor, if available.
3. Feature list.
4. Technology stack.
5. Local setup commands.
6. Folder/component architecture overview.
7. Explanation of Context + `useReducer` state management.
8. Explanation of live preview and CSS variables.
9. LocalStorage persistence behaviour.
10. GitHub repository and deployed demo links.

Be honest about what is implemented. Clearly label optional features that were completed; do not claim unfinished bonus features.

---

## 13. VS Code AI implementation prompts

Use these prompts one milestone at a time. Give the AI access to the project folder and review the changed files after each milestone. Do not ask it to generate the entire application in one prompt.

### Prompt 0 — Inspect before coding

```text
You are helping me build the QubeGrid frontend technical assessment in this existing Next.js App Router project.

First inspect the current project structure, package.json, TypeScript configuration, Tailwind setup, app layout, and global CSS. Do not modify files yet. Report:
1. The actual framework/library versions and existing configuration.
2. Which setup conventions this project uses (including Tailwind version/setup).
3. Any risks or conflicts with the project plan.
4. The exact files you recommend creating or editing for Milestone 1.

Do not invent files or assume configuration. Do not add dependencies. Keep the implementation beginner-readable and avoid unnecessary abstractions.
```

### Prompt 1 — Types and mock data

```text
Implement only Milestone 1 from PROJECT_PLAN.md: TypeScript theme/product interfaces, default theme data, mock products, and small pure theme utility functions.

Requirements:
- Follow the existing project conventions discovered during inspection.
- Use the ThemeConfig structure in the plan.
- Create 6–8 realistic mock products with stable IDs, names, categories, numeric prices, and image URLs.
- Provide a complete polished default theme.
- Use no `any` types and do not add dependencies.
- Do not build the UI yet.

After coding, list every file created/changed, explain its responsibility, and run/check TypeScript or lint if available. Fix errors caused by your changes.
```

### Prompt 2 — Context, reducer, and LocalStorage

```text
Implement only Milestone 2 from PROJECT_PLAN.md: typed theme reducer, Theme Context provider, useTheme hook, safe LocalStorage persistence, hydration handling, and reset-to-default behaviour.

Important:
- Use React Context + useReducer. Do not install Redux, Zustand, or another state library.
- Keep reducer updates immutable and preserve unrelated settings groups.
- Never access window/localStorage during server rendering.
- Prevent the default theme from overwriting persisted data before the initial LocalStorage load completes.
- Normalize loaded data against the current default theme so missing/invalid fields do not crash the app.
- Use a versioned LocalStorage key.
- No `any` types.

Do not build the settings UI or storefront in this milestone. Explain the state flow and list changed files. Run lint/type checks and fix your errors.
```

### Prompt 3 — Editor shell and settings controls

```text
Implement only Milestone 3 from PROJECT_PLAN.md: the editor shell, header, five settings tabs, and all required controlled settings forms.

Requirements:
- Use the existing Theme Context/useTheme hook and typed actions.
- Build separate components for General, Header, Hero, Featured Products, and Footer settings.
- Every control must be controlled by the shared theme state. Do not create a second source of truth for theme values.
- Support editing/removing navigation items and social links; add actions are welcome if clean.
- Product selection must use IDs from the existing mock product list and must avoid duplicate IDs.
- Use accessible labels and clear interaction states.
- Keep the interface polished and responsive, but do not build the storefront preview yet.
- Use existing installed packages only; no new dependencies without asking.

After implementation, verify each setting dispatches the correct update. List changed files and run lint/type checks.
```

### Prompt 4 — Storefront and live preview

```text
Implement only Milestone 4 from PROJECT_PLAN.md: the live storefront preview, preview toolbar, storefront sections, dynamic CSS variables, and Desktop/Mobile preview modes.

Requirements:
- The preview must use the same ThemeConfig as the editor. Never hardcode a separate preview state.
- Create separate presentational components for announcement bar, header, hero, featured products, and footer.
- Hide the announcement bar when its toggle is off. Hide hero and featured products when their enabled flags are false.
- Show only selected mock products and respect productsToDisplay.
- Apply primary color, secondary color, and selected font using CSS variables on the preview root.
- Desktop mode should use a wide canvas. Mobile mode should use a narrow responsive viewport around 390px, not a scaled desktop screenshot.
- Add graceful image fallbacks and sensible empty states.
- Keep editor form state intact when switching preview modes.
- Follow the existing Tailwind configuration and do not add dependencies.

After coding, manually reason through each required setting and confirm how it appears in the preview. Run lint/type checks and fix errors.
```

### Prompt 5 — Final QA and README

```text
Review the complete QubeGrid project against every Must-have item and the manual acceptance checklist in PROJECT_PLAN.md.

First report missing, broken, or incomplete items. Then fix only those issues while keeping the existing architecture. Check responsive behaviour, LocalStorage hydration, reset behaviour, selected product filtering/count, disabled sections, CSS variables, and image fallbacks.

Run the available lint command and production build. Do not hide errors, disable lint rules, use `any`, or rewrite working components unnecessarily. Do not claim tests passed unless you ran them.

Finally write/update README.md with setup instructions, features, folder/component architecture, Context + useReducer state flow, live preview/CSS variable approach, LocalStorage behaviour, and placeholders for the real GitHub and deployment URLs. Do not invent URLs.

Return a concise QA report with commands run, results, and any remaining limitations.
```

---

## 14. Working rules

- Build in small milestones; run the app after each milestone.
- Inspect AI-generated changes instead of accepting a large blind rewrite.
- Keep components readable and avoid one giant component.
- Avoid unnecessary abstractions, dependencies, and premature optimisation.
- Do not use `any` to silence TypeScript errors.
- Do not store derived preview data in separate state when it can be calculated from the theme and mock products.
- Keep the required assessment features ahead of bonus features.
- Test the production build before deployment.
- Keep secrets and private credentials out of the repository. This project should not need any secrets.

**Final target:** a small, polished, reliable theme editor that demonstrates component architecture, typed React state management, reusable forms, responsive UI, and an instant live preview.
