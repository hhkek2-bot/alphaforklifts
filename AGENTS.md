# Project Instructions (`AGENTS.md`) — Alpha Forklifts Pte. Ltd. (`alphaforklifts.com`)

> Authoritative operating specification for any engineer, designer, copywriter, or AI coding agent working in `/Users/kekheanhooi/Documents/OpenCode/02-Antbuildz/antbuildz-ai/alpha-forklifts`.

---

## 1. Business Ground Truth & Strict Anti-Fabrication Rules

- **Company:** `Alpha Forklifts Pte. Ltd.` (`Alpha Forklifts`)
- **Domain:** `https://alphaforklifts.com` (configurable via `NEXT_PUBLIC_SITE_URL`)
- **Verified Address (Exact NAP):** `7 Yishun Industrial Street 1, #01-34, Singapore 768162`
- **Verified Contacts:**
  - **Office Landlines:** `+65 6909 8371` (primary hero/call line), `+65 6909 8370`, `+65 6909 8372`
  - **Primary WhatsApp & Mobile:** `+65 8683 7138` (`https://wa.me/6586837138`)
  - **Additional Mobile Lines:** `+65 8811 7383`, `+65 9092 6073`
  - **Email:** `sales@alphaforklifts.com`
  - **Operating Hours:** `Mon–Fri: 8:30am – 5:30pm · Sat: 8:30am – 1:00pm · Closed: Sun & Public Holidays`
  - **Certification (Verified on existing site):** `bizSAFE Level 3`
- **Antbuildz AI Webstore & Live Chat (Already Live — Do Not Modify Store):**
  - **Online Store:** `https://onstore.alphaforklifts.com/` (Sales view: `https://onstore.alphaforklifts.com/buy`)
  - **AI Agent ID:** `69ed8a526b52d84588c5c309` (`Alpha Forklifts Assistant`)
  - **AI Embed URL:** `https://onstore.alphaforklifts.com/ai/embed?agent=69ed8a526b52d84588c5c309&embed=1`
- **Commercial Positioning & Brand Accuracy:**
  - **Core Business:** Forklift & Material Handling Rental (diesel forklifts 1.5T to 25 tons, electric forklifts 1.5T to 25 tons incl. 3-wheel up to 2T, electric reach trucks stand-on up to 3T & sit-on up to 2.5T, HELI Lithium-Ion G Series Double Deep / Pantograph 1.45–2T up to 10,700mm, electric stackers up to 1.4T, scissor lifts up to 16m). Do NOT list Nichiyu, Telehandlers, or Boom Lifts.
  - **Strategic Growth Focus:** New & Used Forklift Sales + Used Equipment Trade-In ("Approved Trucks" 4-stage reconditioning).
  - **Three Core Brands:** **Toyota** (extensive owned rental & pre-owned sales fleet — NEVER claim authorized Toyota distributorship), **HELI** (new & heavy diesel/lithium-ion forklifts), **AntOn by Jungheinrich** (electric pallet trucks, stackers, 4-wheel counterbalance forklifts — verified on existing site as Authorised Partner for Jungheinrich; confirm exact distributor wording with client before launch).
- **Zero-Fabrication Guardrail:**
  - Never invent fleet counts (e.g., do not publish unverified unit counts), prices not verified on the live site/store, client testimonials, or unconfirmed SLA times.
  - Keep unconfirmed items tracked in `MISSING-INFORMATION-CHECKLIST.md`.
- **DNS & Email Preservation:**
  - Active DNS is managed inside Wix (`ns6/ns7.wixdns.net`) while email (`MX 10 mail.alphaforklifts.com` -> `159.65.4.57`, `webmail.alphaforklifts.com`, `SPF`, `DKIM`, `DMARC`) runs on Oryon, and `onstore.alphaforklifts.com` points via CNAME to `saas.antbuildz.com`.
  - Never touch `onstore`, `mail`, `webmail`, `MX`, `SPF`, `DKIM`, or `DMARC` during deployment.

---

## 2. Visual System & Architecture

- **Palette (Honoring Alpha Forklifts' existing brand + Antbuildz Webstore `#DF9C28`):**
  - White (`#FFFFFF`, ~65%) primary canvas and clean studio equipment surfaces
  - Cool Mist Silver (`#F4F7F9` surfaces, `#D6E0E8` borders, ~20%) section cadence
  - Deep Industrial Teal-Navy (`#01456A` primary / `#012A42` hero & footer, ~10%) lifted directly from Alpha Forklifts' brand palette
  - Matte Charcoal (`#111418`, ~4%) primary headings & dark-on-amber button text
  - Alpha Amber Gold (`#DF9C28` / hover `#C68618`) high-visibility primary CTAs & Eco-Energy Green (`#2F6B48`) electric/sustainability highlights
- **Typography:** `Barlow` display headings + `Inter` body copy (`16px` base, `tabular-nums` on specs and phone numbers).
- **Static Multilingual SEO:** English (`/`), Bahasa Malaysia (`/ms/`), and Chinese (`/zh/`) prerendered with `hreflang` and footer language switcher.

---

## 3. Verification Gate Before Finishing Any Change

1. `npm run typecheck && npm run lint && npm run build` — zero TypeScript, ESLint, or Next.js build errors.
2. Scan `./out` HTML: 1 `<h1>` per page, meta descriptions `<= 160` chars, valid JSON-LD, valid `og:image`, zero broken internal links, zero draft/sample leftovers.
3. Verify headless browser across `1440px`, `1024px`, `768px`, and `390px`: zero horizontal overflow, zero broken images (`naturalWidth > 0`), zero console/page errors, LiveChatWidget opens/closes cleanly.
