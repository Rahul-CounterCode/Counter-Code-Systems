

## Spruce Up the AI Roadmap Page

The page is structurally sound but visually monotonous — every section is the same vertical stack of a centered header above a card grid, with the same alternating white/grey background. Here's what I'll change to give it depth, visual rhythm, and a more premium feel without breaking the brand's calm/technical tone.

### 1. Hero — add visual proof
- Add a small **stat strip** below the CTAs: `4–6 weeks` · `7 deliverables` · `$45K fixed scope` · `Senior-led`, separated by vertical dividers. Gives the eye something concrete to land on.
- Add a subtle **floating accent card** in the right column on `lg+` (currently empty space) showing "What's included" preview — a glassy card with 3 checklist items peeking out, anchoring the hero visually.

### 2. Problem — break the symmetry
- Replace the 3 identical cards with an **asymmetric layout**: one large featured problem card on the left (the "Pressure without a path" — the most emotional one) and two stacked smaller cards on the right.
- Add **numbered badges** ("01 / 02 / 03") and a faint red gradient accent on the icon area instead of plain destructive bg.

### 3. Stakes — turn into a comparison split
- Convert the two cards into a **"Capturing value" vs "Leaving it on the table"** split panel with a vertical divider down the middle, green checkmarks on the left, muted red dashes on the right. Add a soft tinted background per side (`bg-primary-pastel/30` and `bg-destructive/5`).
- Add a one-line stat callout above: a quote-style line like *"The gap between AI explorers and AI operators is widening every quarter."*

### 4. Guide — introduce the operator photo/illustration row
- Wrap the 3 GuidePoints in a single bordered panel with a subtle gradient background, and add a small **"How we're different"** comparison table underneath: 2 columns — *Traditional Consulting* vs *Counter Code* — with 3–4 contrasting rows (timeline, deliverable type, team model, cost structure). Highly skimmable, very credible.

### 5. Plan — make it a real timeline
- Replace the equal-grid PlanStep cards with a **horizontal timeline** on desktop: connected dots/line across the top, each phase as a card hanging below with a small "Week 1–2 / Week 2–4 / Week 4–6" timing label. On mobile, stacks vertically with the connecting line on the left.
- Add a small **"Outputs at this stage"** subhead inside each step to differentiate from the bullet list.

### 6. Deliverables — group + iconify
- Group the 7 deliverables into **3 categories**: *Diagnostic* (Assessment Report, Process Map), *Strategic* (Use Case Backlog, Architecture, Roadmap), *Enablement* (Enablement Plan, Executive Deck). Each category gets its own tinted column with a header icon. Much more scannable than 7 identical tiles.
- Add a small "Sample" thumbnail/mock chip on 1–2 of them ("Sample available on call") to hint at tangible artifacts.

### 7. Outcomes — add a visual transformation block
- Keep the bullet list but replace the centered "AI curiosity → AI execution" line with a **before/after split**: left column "Before this engagement" (4 muted pain bullets), right column "After this engagement" (4 outcome bullets). Diagonal arrow or chevron between them. Much more visceral.

### 8. Pricing — premium card upgrade
- Add a **subtle gradient border** (teal → transparent) and an **"Includes" / "Optional add-ons" two-column** split inside the card.
- Add 3 small **trust badges** under the CTA: *No long-term commitment* · *Senior-led delivery* · *Fixed scope, no scope creep*.
- Add a **"What happens after you book"** mini timeline (3 small steps: Intro call → Scoping → Kickoff) underneath the pricing card.

### 9. FAQ — keep but tighten
- Add a small **"Still have questions? Book a 20-min intro"** inline link at the bottom of the accordion.

### 10. Global polish
- **Section eyebrow labels**: add a small uppercase mono label above each `SectionHeader` ("01 — Problem", "02 — Why Now", etc.) to give the page a documented, structured feel that matches the technical voice.
- **Background variation**: introduce one full-bleed dark accent section (the Stakes section) with a faint grid pattern to break up the 8 light sections in a row.
- **Dividers**: replace harsh section transitions with thin gradient dividers (`bg-gradient-to-r from-transparent via-border to-transparent`) used sparingly.
- Add **micro-animations**: subtle fade-in-on-scroll for each section using existing `animate-fade-in-up` keyframe.

### Files Touched

- `src/pages/AIRoadmap.tsx` — restructure all sections per above; most visual logic stays inline with Tailwind, no new components needed.
- *(Optional)* `src/components/sections/StoryBrandSections.tsx` — add a new `TimelinePlan` variant of `PlanStep` if we want the horizontal-timeline treatment reusable on other pages. Otherwise inline it.

### Out of Scope

- No new copy beyond labels/subheads — all your existing words stay.
- No new images generated unless you want a custom hero illustration for this page (current `bg-clear-path.png` stays).
- No changes to navigation, routing, or other pages.
