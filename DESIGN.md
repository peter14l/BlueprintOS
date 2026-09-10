# BlueprintOS — Design System & Engineering Guidelines

**Design Philosophy:** Precision Industrial Tool. Zero decorative clutter. Zero emojis. High information density. Tactile typography and micro-interactions inspired by Linear, Raycast, and Zed.

---

## 1. Visual Theme & Architecture

BlueprintOS is designed primarily as an eye-comfort dark system with high-contrast luminance hierarchy, coupled with a pristine light mode toggle.

### 1.1 Color Palette (Dark Theme - Default)

| Token Name | Hex Value | Semantic Usage |
| :--- | :--- | :--- |
| `surface-base` | `#0B0D0E` | Canvas background / master window canvas |
| `surface-panel` | `#121518` | Sidebar, property inspectors, modals |
| `surface-node` | `#191D22` | Architecture & flow node body background |
| `surface-node-header` | `#20252C` | Node title headers & compartmentalized cards |
| `surface-subtle` | `#282F38` | Hover states, active input containers |
| `border-subtle` | `#232A33` | Grid dots, subtle dividers, inactive edges |
| `border-strong` | `#394452` | Node borders, card outlines, active pane borders |
| `border-focus` | `#4F6BFF` | Active selection rings, primary focus states |
| `text-primary` | `#F1F5F9` | Primary headings, node titles, active input text |
| `text-secondary` | `#94A3B8` | Subtitles, field labels, metadata counts |
| `text-muted` | `#64748B` | Placeholders, hotkey badges, grid coordinates |

### 1.2 Accent & Domain Semantic Tokens

| Domain Token | Hex Value | Meaning |
| :--- | :--- | :--- |
| `accent-primary` | `#4F6BFF` | System accent, wire connectors, active mode tabs |
| `accent-service` | `#06B6D4` | Architecture: Backend services, APIs, microservices (Cyan) |
| `accent-database` | `#10B981` | Architecture: Postgres, Supabase, Redis (Emerald) |
| `accent-queue` | `#F59E0B` | Architecture: Message queues, Kafka, RabbitMQ (Amber) |
| `accent-flow-route`| `#8B5CF6` | Flow: Page routes, entry points (Violet) |
| `accent-flow-action`| `#3B82F6` | Flow: User clicks, form fills, triggers (Blue) |
| `accent-flow-assert`| `#10B981` | Flow: Successful assertions & checkpoints (Emerald) |
| `accent-error` | `#EF4444` | Validation errors, broken references, failed tests (Red) |

### 1.3 Light Theme Tokens

| Token Name | Hex Value | Semantic Usage |
| :--- | :--- | :--- |
| `surface-base` | `#F8FAFC` | Light canvas background |
| `surface-panel` | `#FFFFFF` | Light sidebars and inspector drawers |
| `surface-node` | `#FFFFFF` | Node cards |
| `border-subtle` | `#E2E8F0` | Grid dots and secondary borders |
| `border-strong` | `#CBD5E1` | Primary node outlines |
| `text-primary` | `#0F172A` | High-contrast body text |
| `text-secondary` | `#475569` | Secondary descriptors |
| `text-muted` | `#94A3B8` | Subtle metadata |

---

## 2. Typography

- **Primary UI & Headings:** `Geist Sans` or `Inter`, font weights `400` (regular), `500` (medium), `600` (semibold).
- **Code, Nodes, Coordinates & Monospace:** `Geist Mono` or `JetBrains Mono`.
- **Typographic Scale:**
  - `Display / Canvas Zoom Indicator`: 11px Mono, uppercase, letter-spacing +0.05em.
  - `Node Header Title`: 13px Semibold, letter-spacing -0.01em.
  - `Node Field Labels`: 12px Regular.
  - `Code Drawer / AST Output`: 12px Mono, line-height 1.6.
  - `Hotkey Badges`: 10px Mono, uppercase, border-radius 3px, padding 2px 5px.

---

## 3. Motion, Physics & Transitions

BlueprintOS adheres to high-performance immediate feedback:

- **Canvas Pan & Zoom:** Direct hardware-accelerated transforms (`transform: translate3d(x,y,0) scale(z)`).
- **Smooth Inertia:** Damped spring physics (damping ratio 0.85, stiffness 300) when releasing pan gestures or double-clicking to focus a node.
- **Node Selection & Hover:** `120ms ease-out` cubic-bezier(0.16, 1, 0.3, 1).
- **Wire Routing & Snap-to-Socket:**
  - Bezier curves (`M x1 y1 C ...`) with 8px magnetic radius on socket ports.
  - While dragging a wire, the target socket emits a subtle pulse (scale 1.15, ring border `#4F6BFF`).
- **Code Drawer Slide-Over:** `200ms cubic-bezier(0.2, 0, 0, 1)` right-side drawer slide.

---

## 4. Interaction Guidelines & Polish

1. **No Emojis:** Use clean, vector SVG stroke icons (Lucide or Heroicons Outline, 1.5px stroke width).
2. **Context Menus:** Right-click anywhere on the canvas or node opens a compact, dark-themed command list with keyboard accelerators aligned to the right edge.
3. **Empty States:** Subtle architectural grid with dot pitch (24px spacing) and subtle coordinate origin crosshair at `(0, 0)`.
4. **Information Density:** Avoid oversized cards. Nodes display essential ports/fields with collapsible drawers for advanced parameters.
