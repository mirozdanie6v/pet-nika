![pet-nika — VIIVERSION engineering portfolio](https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/main/docs/assets/pet-nika-cover.svg)

# PET NIKA

**Public interactive prototype** — Veterinary client and admin experiences, pet profiles, appointment requests and multilingual UI. Current state is browser-local, not a live clinic backend.

[![GitHub Actions CI](https://github.com/mirozdanie6v/pet-nika/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mirozdanie6v/pet-nika/actions/workflows/ci.yml) · [Open application](https://pet-nika.viiversion.com/) · [Engineering portfolio](https://github.com/mirozdanie6v/viiversion) · [Engineering standards](https://github.com/mirozdanie6v/viiversion/blob/main/docs/engineering-handbook.md)

<p><a href="https://pet-nika.viiversion.com/"><img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion/refs/heads/viiversion/site_assets/cases/pet-nika.webp" width="680" alt="PET NIKA product screenshot"></a></p>

## Recorded walkthrough

[![Recorded pet-nika interface](https://raw.githubusercontent.com/mirozdanie6v/viiversion/main/docs/assets/demos/pet-nika.webp)](https://github.com/mirozdanie6v/viiversion/blob/main/docs/assets/demos/pet-nika.gif)

[Open the short animation](https://github.com/mirozdanie6v/viiversion/blob/main/docs/assets/demos/pet-nika.gif) · [Scenario and recording notes](https://github.com/mirozdanie6v/viiversion/tree/main/docs/assets/demos)

Recorded from the public interface on 2026-11-30 (Asia/Bangkok). This browsing walkthrough stops before submitting customer data, bookings or payments. The static preview keeps animation downloads optional.

## System overview

<img src="https://raw.githubusercontent.com/mirozdanie6v/viiversion/main/docs/assets/architecture/pet-nika.png?v=20261130.2" width="936" alt="pet-nika system overview">

[Editable Mermaid source](https://github.com/mirozdanie6v/viiversion/blob/main/docs/assets/architecture/pet-nika.mmd)

**Local verification:** `npm run typecheck` · `npm run lint` · `npm run build` · `npm run check:vinext`

[Workflow history](https://github.com/mirozdanie6v/pet-nika/actions) · [Security contact](https://github.com/mirozdanie6v/viiversion/blob/main/SECURITY.md)

---

Production-oriented migration of the approved PET NIKA HTML prototype to **Next.js + TypeScript + React App Router**, prepared for **Cloudflare Workers via vinext**.

## UX/UI source of truth

The approved standalone HTML prototype is the canonical UX/UI reference for PET NIKA.

Canonical source:

`uxui-source/pet-nika-uxui-source.html`

Generate the production static HTML with:

```bash
npm run uxui:sync
```

This command copies the canonical source directly to `public/index.html` and verifies that both files are byte-identical. The sync step must preserve the approved UX/UI exactly: no redesign, minification, optimization, image externalization, asset replacement, or other visual/content transformation. See `uxui-source/README.md` for the rule set.

The canonical source is committed to the repository. CI verifies that `uxui-source/pet-nika-uxui-source.html` and `public/index.html` remain byte-identical, so every approved UX/UI change should be followed by `npm run uxui:sync` before commit.

## What is included

- Client Mini App: Home, Services, Booking, Pet, Profile
- Explicit **ПРОФИЛЬ КЛИЕНТА** mode
- Explicit **ДЕМО-АДМИНКА** mode
- Persistent navigation on mobile and desktop
- Editable pet profiles, local image upload, multiple pets
- Shared client/admin state persisted in `localStorage`
- Demo requests and request status updates
- Schedule, clients, pets, reminders, broadcasts, analytics
- RU / EN / VI language state
- Mobile-first safe-area layout and 16px form controls for iOS

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
npm run check:vinext
npm run build:vinext
npm run uxui:sync
git diff --exit-code -- uxui-source/pet-nika-uxui-source.html public/index.html
```

CI additionally performs a byte-for-byte comparison of the canonical UX/UI source and `public/index.html`.

## Cloudflare Workers

Cloudflare currently recommends vinext as the default path for new Next.js applications on Workers.

```bash
npm run preview
npm run deploy
```

For a local interactive login use `npx wrangler login`. In CI use Cloudflare build secrets / account configuration; never commit tokens.

## Deployment configuration

- Worker: `pet-nika`
- Config: `wrangler.jsonc`
- App Router Worker entry: `vinext/server/app-router-entry`
- Static client assets: `dist/client`
- `nodejs_compat` enabled

No D1/KV/R2 bindings are added yet because the current product is demo-first and uses browser state only.

## Cloudflare Free static build (VII-216)

`npm run build:static` exports the Next.js `/miniapp` route and places the approved
`public/index.html` byte-for-byte at `out/index.html`. The root redirect generated
by Next is replaced only in build output, preventing an `/index.html` redirect
loop. Canonical UX/UI source, demo data and client components are unchanged.

`npm run preview:static` serves it through local Wrangler. `npm run deploy:static`
explicitly targets the existing `pet-nika` Worker/domain with an assets-only config,
no server entrypoint and no D1/R2 bindings. Existing vinext deploy workflows remain
unchanged; this change does not publish or switch production automatically.

Validation on 1 December 2026: Next static export, TypeScript and Wrangler dry run
(49 assets, no bindings) PASS. Local workerd/Chromium at 390×844 and 1280×900:
root/index approved byte parity, language/navigation, `/miniapp` language retention
after reload, admin role switch and missing path 404 PASS. Zero browser errors or
external writes; external scripts were stubbed. Real Telegram mobile acceptance
and Free staging remain separate checks. CI includes independent static validation.

## Future production integrations

- real auth / staff roles
- persistent database (D1 or external CRM)
- R2 for pet documents/images
- Telegram / WhatsApp / Zalo notifications
- real appointment availability and clinic staff
- audit logs and consent/privacy layer


<!-- viiversion-case-library -->
## Portfolio case

[Product purpose, user journey and engineering evidence](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/pet-nika.md) · [All VIIVERSION cases](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/README.md)
