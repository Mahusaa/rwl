---

## 🧩 UNIVERSAL DESIGN SYSTEM (Extracted from Uploaded UI)

### 🎨 1. **Visual Style**

* **Design Style:**
  Modern, minimalistic, fashion e-commerce layout with elegant spacing and soft color tones.
* **Vibe:**
  Premium, sophisticated, editorial (like high-end boutique or curated fashion rental).
* **Color Palette:**

  * **Background:** White `#FFFFFF`
  * **Text (Primary):** Charcoal Grey `#333333`
  * **Accent (Highlight/CTA):** Mauve or Deep Pink (`#884B58`–`#9C4A5D`)
  * **Neutral Border:** Light Grey `#E0E0E0`
  * **Badge/Label Colors:**

    * “Hot”: Purple `#6C2BD9`
    * “Hijab Friendly” / Ribbon: Muted Mauve `#7E5A9B`
* **Moodboard Keywords:** Clean – Elegant – Soft Contrast – Minimal Shadow – Rounded UI.

---

### 🧱 2. **Layout Structure**

**Global Grid:**

* 12-column responsive grid
* Max container width: ~1280px
* Section padding: `padding: 3rem 2rem`
* Vertical rhythm: ~48px between sections

**Main Sections:**

1. **Navigation Bar**
2. **Category Highlight Cards (Marketing Section)**
3. **Catalog Overview**
4. **Filter/Search Controls**
5. **Product Grid**

---

### 🧭 3. **Navigation Bar**

* **Layout:**
  Centered logo with equal-weight nav links horizontally spaced.
* **Elements:**

  * Left: Logo placeholder
  * Center: Menu links (e.g. “How to Rent”, “Guide”, “Terms”, “Contact”)
  * Right: Rounded “Check Schedule” button (CTA)
* **Styling:**

  * Background: White with subtle shadow or border bottom.
  * Links: Neutral text, hover underline or subtle color change.
  * CTA: Solid fill with rounded corners (`border-radius: 0.75rem`), bold text, high contrast.

---

### 🏷️ 4. **Marketing Highlight Section**

(Top four horizontal cards like “Trending,” “Hot Sale,” etc.)

* **Layout:** Horizontal card carousel/grid (4 columns on desktop, 2 on tablet)
* **Card Dimensions:** 1:1.2 aspect ratio (portrait-oriented)
* **Card Style:**

  * Rounded corners (radius ~12px)
  * Background: Image with soft overlay gradient (bottom fade)
  * Text Overlay:

    * **Title:** Large, bold white text (e.g., “Hot Sale”)
    * **Subtitle:** Smaller tagline (e.g., “10.10 Extravaganza Deals”)
  * **Alignment:** Bottom-left corner, 16–24px padding
* **Marketing Labels / Variants:**

  * “Trending” → clean highlight
  * “Hot Sale” → dark overlay
  * “Fresh Look” → soft neutral overlay
  * “Hidden Gems” → contrast background
* **Hover State:**
  Slight zoom-in and shadow emphasis.

---

### 📚 5. **Catalog Overview Section**

* **Title:**
  Uppercase heading — e.g., `CATALOG OVERVIEW`
  Font: Bold sans-serif, letter-spacing around `0.05em`
* **Alignment:**
  Centered or left-aligned depending on viewport.

---

### ⚙️ 6. **Filter / Control Bar**

Placed below the “Catalog Overview” header.

* **Controls:**

  * Checkbox: “Show Available Only”
  * Filter Button (with funnel icon)
  * Search Input (with magnifying glass icon)
* **Style:**

  * Shape: Rounded corners, pill style
  * Border: `1px solid #E0E0E0`
  * Padding: `0.5rem 1.25rem`
  * Icon alignment: left of text
  * Layout: Horizontal, evenly spaced, responsive stack on mobile
* **Behavior:**

  * Filter button opens modal or dropdown
  * Search expands or accepts text input inline

---

### 👗 7. **Product Grid (Catalog Cards)**

* **Grid Layout:**
  4 columns desktop, 2 tablet, 1 mobile
  Gap: `1.5rem`
* **Card Style:**

  * Rounded rectangle corners (`border-radius: 12–16px`)
  * Drop shadow: `0 2px 8px rgba(0,0,0,0.08)`
  * Image: 3:4 ratio
  * Hover: subtle lift or scale-up
* **Badges:**

  * “Hot” — top-left, small rounded pill, purple background, white text.
  * “Hijab Friendly” or special tag — top-right diagonal ribbon.
* **Image Behavior:**
  Covers full area, object-fit: cover.

---

### 🔤 8. **Typography System**

| Type     | Example Use           | Size    | Weight    | Style         |
| -------- | --------------------- | ------- | --------- | ------------- |
| Display  | Catalog Overview      | 28–32px | Bold      | All caps      |
| Heading  | Category Card title   | 20–22px | Semi-bold | White text    |
| Subtitle | Tagline below heading | 14–16px | Regular   | White or grey |
| Body     | Product name, info    | 14–16px | Medium    | Neutral grey  |
| Button   | CTA                   | 14–16px | Semi-bold | Uppercase     |
| Label    | Badges                | 12px    | Bold      | White text    |

Font suggestions: `Poppins`, `Inter`, or `Nunito Sans`.

---

### 🧩 9. **UI Components Overview**

| Component      | Shape           | Style                        | Notes              |
| -------------- | --------------- | ---------------------------- | ------------------ |
| Button         | Rounded pill    | Solid background for primary | Hover darkens      |
| Input / Search | Rounded         | Border-only                  | Icon inside        |
| Filter         | Icon + label    | Outlined                     |                    |
| Checkbox       | Rounded square  | Simple border                | Filled when active |
| Badge          | Small pill      | Solid background             | Corner-aligned     |
| Ribbon         | Diagonal banner | Solid color                  | White text         |
| Card           | Rounded         | Shadowed                     | Image cover        |

---

### 📢 10. **Marketing Language Patterns**

To use in your AI prompts for marketing sections:

* **Emotional Hooks / Themes:**

  * “Trending”
  * “Hot Sale”
  * “Fresh Look”
  * “Hidden Gems”
  * “Editor’s Pick”
  * “Weekend Specials”
  * “Curated Styles”
  * “New In”
  * “Most Loved”
* **Tagline Pattern:**

  * `[Campaign Name] [Event / Promo Label]`
  * Example: “10.10 Extravaganza Picks”, “Spring Refresh Specials”, “New Season Finds”
* **Tone:**
  Energetic yet elegant. Short, two-level text structure (headline + subtext).

---


