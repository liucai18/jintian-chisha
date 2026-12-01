# Design System: 今天吃啥 (What to Eat Today)
**Project ID:** `17034416753982719900`

## 1. Visual Theme & Atmosphere
"今天吃啥" embodies a **Warm Modern Kitchen Editorial (温暖现代烟火气)** aesthetic — tactile, cozy, and appetizing without feeling cluttered. Designed as an everyday culinary companion for both wide desktop planning and one-handed mobile cooking at the counter, the interface pairs warm paper-like surfaces with high-contrast dish photography and crisp `tabular-nums` decision badges. Both **Warm Cream Light Mode** and **Warm Charcoal Dark Mode** are first-class citizens, ensuring comfortable reading in bright sunlit kitchens and dim evening cooking sessions alike.

## 2. Color Palette & Roles

### Light Mode (Warm Kitchen Paper)
* **Warm Cream Canvas (`#FAF8F5`)**: Primary page backdrop, evoking natural cotton kitchen linen and warm recipe cards.
* **Crisp Ceramic White (`#FFFFFF`)**: Elevated card surfaces, modal sheets, and interactive pill surfaces for clean content separation.
* **Soft Oat Surface (`#F5F1EA`) & Warm Stone (`#EAE3D8`)**: Secondary containers, left sidebar rail, filter pills, and subtle hover states.
* **Warm Charcoal Ink (`#2C2623`)**: Primary headlines, dish titles, and core body copy.
* **Muted Earth Taupe (`#6E655F`)**: Subtitles, flavor notes, ingredient metadata, and secondary labels.

### Dark Mode (Warm Charcoal Night)
* **Warm Charcoal Night (`#141210`)**: Primary dark page backdrop, avoiding harsh pure-black glare for evening eye comfort.
* **Warm Espresso Surface (`#201D1A`)**: Elevated recipe cards, sidebar rail, and detail modal surfaces.
* **Roasted Umber (`#2B2622`) & Smoked Stone (`#38312C`)**: Subtle interactive pills, input backgrounds, and hover states.
* **Warm Ivory Ink (`#F5F0EB`)**: Primary dark-mode headings and dish titles.
* **Soft Sand (`#A89F96`)**: Secondary descriptions and metadata in dark mode.

### Brand & Semantic Accents (Shared Across Modes)
* **Appetizing Tomato Orange-Red (`#E85D3F`)**: Primary brand accent used for the "帮我选一道" randomizer CTA, active navigation indicators, active filter pills, and cooking timer controls.
* **Deep Tomato Hover (`#D54C2F`)**: Pressed and hover states for primary actions.
* **Soft Blush Tint (`#FDE5DF` light / `#3D211B` dark)**: Subtle badge containers, "今日翻牌" tag, and secondary action pills.
* **Fresh Basil Green (`#3A8F5D`)**: Secondary culinary accent representing freshness, "清淡减脂" tags, "现在就能做" 100% fridge-match badges, and owned pantry ingredients.
* **Fresh Mint Leaf (`#E7F4EC` light / `#1A3124` dark)**: Soft background container for owned ingredients and match highlights.

## 3. Typography Rules
* **Font Family**: Clean humanist sans-serif stack (`"Noto Sans SC"`, `"PingFang SC"`, `"Plus Jakarta Sans"`, system sans-serif) for crisp Chinese dish titles and approachable readability.
* **Hierarchy**: Large, bold dish titles (`24px–32px` on hero spotlight, `18px` on cards) paired with concise 1-line flavor notes (`13px–14px`).
* **Tabular Numerals (`tabular-nums`)**: Mandatory on all cooking durations (`15 分钟`), step counts (`4 步`), match percentages (`100%`), shopping item counters, and countdown timers so numbers align cleanly across cards and ticking timers.

## 4. Component Stylings
* **Buttons**: Pill-shaped (`9999px`) primary call-to-action buttons with subtle elevation and tactile press scale (`active:scale-95`). Primary CTAs use Appetizing Tomato (`#E85D3F`) with pure white text; secondary actions use Soft Oat/Espresso pills.
* **Cards & Containers**: Softly rounded corners (`20px`) across recipe cards, hero spotlight banners, fridge panels, and modal drawers. Cards use whisper-soft ambient elevation (`0 4px 20px rgba(44, 38, 35, 0.05)`) in light mode and crisp subtle warm borders (`1px solid rgba(255, 255, 255, 0.07)`) in dark mode, with gentle upward hover lift and smooth image zoom.
* **Random Flip Card ("随机翻牌")**: Features a lightweight 3D perspective flip/shimmer transition when drawing a new dish recommendation.
* **Inputs & Filter Chips**: Pill-shaped search inputs and horizontally scrollable filter chips with smooth active-state color transitions.

## 5. Layout Principles
* **Desktop Wide Viewport (≥ 1024px)**: Fixed left navigation sidebar (`260px–280px`) with brand identity, 3 primary views, light/dark mode switch, and recent-eaten avoidance counter; main workspace displays top search & filter pills, a two-column Hero Randomizer Banner, and a responsive 2–3 column recipe grid.
* **Mobile Viewport (`390px` & `< 768px`)**: Automatically collapses into a single-column editorial feed with a compact sticky top bar (logo + instant theme toggle), horizontal scrollable filter pills, thumb-friendly full-width cards, and a fixed 3-tab bottom navigation bar (`今日推荐` / `冰箱清库存` / `收藏与清单`).
* **Local Persistence**: All favorites, shopping list items & checked states, fridge ingredients, recent-eaten history, and theme preference persist automatically in `localStorage`.
