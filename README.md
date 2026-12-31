# FluxGrid · Puzzle Adventure

Route coloured plasma through a 3D grid of bridges, firewalls and vortex traps. Connect every matching pair of crystals, then send Flux to verify the circuit.

**[Open FluxGrid](https://novabyteondot.github.io/FluxGrid/)** · [Run locally](#run-locally) · [Backend setup](supabase/README.md)

## How to play

1. Select a level and review the entry fee. On mobile, turn your device to landscape for the board.
2. Tap a crystal and drag across adjacent tiles, or tap each tile in sequence. Resume from the glowing tip or trace backward to erase.
3. Use lit ramps to change tiers and raised bridges to cross paths. On 60 levels, missing ramps and red rails leave one solution. Draw the pairs in any order and from either end. Avoid vortexes that absorb your beam. Where available, use Flux Relay to bridge a gap or absorb a firewall.
4. Tap **Flux** or **Connect Cores** at any time. If Flux says **Try again**, finish the missing route and scan again.

Earn one star for connecting every pair, one for collecting every purple shard and one for finishing within the move target.

| Camera action | Touch | Mouse |
| --- | --- | --- |
| Rotate or tilt | Drag empty space | Drag empty space |
| Zoom | Pinch | Scroll |
| Pan | Drag with two fingers | Right-drag |
| Reset view | Tap the crosshair | Click the crosshair |

## Campaign and credits

The campaign has **160 levels across eight sectors**. Clear all 20 levels in a sector to unlock its replay menu and open the next sector. The boards begin with two crystal pairs. Levels 11–40 use three pairs. Levels 41–160 use four pairs on compact boards. The timer at the top counts down from 30 seconds on Levels 1–40, 40 seconds on Levels 41–120 and 60 seconds on Levels 121–160. Submit your solution with Connect Cores before zero. A timeout ends the attempt with no additional charge. You can pay the usual entry fee to retry. Each attempt costs credits, including retries. A one-star clear returns zero credits. Two- and three-star clears return a bonus to your balance. Hints cost about 25% of entry and skips cost about 150%, rounded to whole credits.

| Sector | Levels | Entry (Credit) | 2 stars (Credit) | 3 stars (Credit) |
| --- | --- | ---: | ---: | ---: |
| Boot Sequence | 1–20 | 50–150 | 40–120 | 65–195 |
| Signal Relay | 21–40 | 175–350 | 140–275 | 228–455 |
| Data Bridge | 41–60 | 400–700 | 310–530 | 520–910 |
| Firewall Grid | 61–80 | 750–1,250 | 560–925 | 975–1,625 |
| Prism Matrix | 81–100 | 1,350–2,200 | 980–1,580 | 1,755–2,860 |
| Flux Conduit | 101–120 | 2,400–3,800 | 1,700–2,660 | 3,120–4,940 |
| Void Protocol | 121–140 | 4,100–6,500 | 2,870–4,420 | 5,330–8,450 |
| Nexus Core | 141–160 | 7,000–12,000 | 4,760–7,800 | 9,100–15,600 |

At **1 CYFUR = 1,000 Credit**, entering every level once costs 420,000 Credit. A perfect run returns 546,007 Credit in bonuses, for a net gain of 126,007 Credit before hints or skips. Two-star bonuses now match the previous three-star payouts; three-star bonuses are 130% of entry, rounded to whole Credit.

## Wallet and cloud saves

Open **Wallet** and connect your Solana wallet. On mobile, FluxGrid can open Phantom for approval and return to the browser. Use **Sign in with Solana** to load your player profile. Wallet connection and account sign-in are separate steps.

When withdrawals are available, enter a whole amount in **Credit**. The wallet shows the CYFUR payout before confirmation. For example, 500 Credit converts to 0.5 CYFUR.

**Payment availability depends on the deployment.** Paid play, deposits and withdrawals each default to off. A connected wallet does not confirm that transfers are available. Do not send tokens when the wallet panel reports that transfers are offline.

## Run locally

The repository includes the browser bundles and media. To preview the interface, serve the repository root with Python 3.

```sh
git clone https://github.com/novabyteondot/FluxGrid.git
cd FluxGrid
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). This starts the static frontend only. The current auth client requires HTTPS. A local preview does not grant test credits or start Supabase.

For wallet integration testing, use an HTTPS staging origin and a separate Supabase project. Update the public project settings in [flux-auth.js](flux-auth.js), register the exact game URL in Supabase Auth and allow the staging origin in both Edge Functions. Keep private keys and service credentials out of the frontend and repository.

## Project map

| Location | Purpose |
| --- | --- |
| [index.html](index.html) and [startup.js](startup.js) | Interface, opening videos and audio settings |
| [game.js](game.js) | Three.js board, routing, characters, level progression and HUD |
| [phantom-mobile.mjs](phantom-mobile.mjs) | Phantom app links and browser return handling. The page loads the compiled [phantom-mobile.js](phantom-mobile.js). |
| [flux-auth.js](flux-auth.js) | Supabase authentication and authenticated API requests |
| [supabase/client.js](supabase/client.js) | Wallet panel source. The game loads [payments.js](payments.js). |
| [fluxgrid](supabase/functions/fluxgrid/) | Player profiles, leaderboard, puzzle validation, credit accounting and payout handling |
| [flux-deposits](supabase/functions/flux-deposits/) | Solana transaction verification and deposit crediting |
| [Migrations](supabase/migrations/) | PostgreSQL tables, permissions and ledger functions |

## Checks and deployment

Run these checks from the repository root with Node.js 22 or newer. They use local fixtures and require no wallet.

```sh
node schedule-test.mjs
node client-test.mjs
node wallet-test.mjs
```

The first checks all 160 client and server prices against the sector ranges and campaign totals. The second checks authenticated request routing and payment availability handling. The third checks the withdrawal preview and confirmation against a simulated wallet.

GitHub Pages serves the frontend. Deploying the database and Edge Functions is a separate step. Follow the [Supabase guide](supabase/README.md) for migration order, runtime settings, API routes and additional offline tests. Review existing migrations before updating a populated project. Keep live transfers disabled until authenticated end-to-end checks pass.
