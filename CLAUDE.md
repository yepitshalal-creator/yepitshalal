# YepItsHalal

Live at https://yepitshalal.com, auto deploys from `main`.

## Before answering or changing anything

The project record is an Obsidian vault at
`C:/Users/shabi/OneDrive/Desktop/Obsidian/SHA's Vault`.

Grep `00 Index/INDEX.tsv` (one line per note) and read what matches. A
`<vault-context>` block is injected automatically with each prompt listing
likely notes. Use the `vault-librarian` agent when a question spans several
chats, or a `chat-*` agent for one chat's history.

Do not assert a project fact that the vault contradicts. If the vault does not
record something, say so rather than guessing.

## Non negotiables

- **Never fabricate halal facts.** Master rule: `02 Standing rules/Never fabricate halal facts.md` in the vault
- **Only compliant data sources.** Master list: `02 Standing rules/Only compliant data sources.md` in the vault
- **No em dashes.** Master rule: `02 Standing rules/No em dashes.md` in the vault
- **Stripe is livemode only.** Never test by completing a checkout
- **No paywall** on halal information, distance, or listings. Search is free
- **The ShareTheMeal claim** is YepItsHalal donating, not a WFP partnership, and
  there is no automated mechanism behind it

## Gotchas that are not bugs

- There are no `next/og` routes since Wave 9: the link preview is the static
  `app/opengraph-image.jpg`, so a local `next build` exits 0. If a `next/og`
  route is ever added back, it will 500 locally on Windows and still work on
  Vercel
- After any `next build`, `rm -rf .next` before restarting the dev server
- A worktree needs `.env.local` copied in or the build fails with
  "supabaseUrl is required"
- Never send any image through the Vercel image optimiser, stored or Unsplash.
  Pass `unoptimized={skipOptimiser(src)}`. It 402s past its monthly quota

Details for all of these: `03 Operations/` in the vault.

## After durable changes

Run `/vault-sync`. Skip it if nothing durable changed.
