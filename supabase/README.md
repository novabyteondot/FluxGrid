# FluxGrid backend

## Timed compact boards in Player 1.2.7

On a project that already runs paid gameplay, apply [the timed boards migration](migrations/20261228000200_timed_boards.sql) in the SQL Editor. The web game and APK use the existing boards until the new RPC becomes available. Reopen the game after applying it. No Edge Function or secret changes are needed.

To update the star payout schedule on an existing project, apply [the star payouts migration](migrations/20261231000100_star_payouts.sql) after the timed boards migration and deploy the updated `fluxgrid` Edge Function. The migration changes only timed-board payout values; the Edge Function supplies the untimed payout values. The client schedule in `game.js` supplies the displayed values and must be deployed with the frontend.

The existing entry purchase authorizes one timed attempt. The deadline persists through app switches and reloads. A correct submission reaches the server when the player presses Connect Cores, before the scan. A timeout clears the attempt without a ledger debit or a bonus. The next entry uses the existing price. A player still on the previous build can finish an untimed attempt there. Open an already timed attempt in the updated game.


These are the workspace sources for the existing Supabase project. Deployment state and migration history have not been verified against production. Pushing to GitHub Pages does not install SQL or Edge Functions.

## Runtime settings

The browser uses server status. Missing modes default to off. Check for existing settings before deployment because an existing enabled mode takes effect immediately. Keep all modes off through staging and credential rotation.

- PAID_GAMEPLAY=on enables paid moves.
- DEPOSITS_MODE=mainnet requires HELIUS_API_KEY and a valid DEPOSIT_START_UNIX.
- PAYMENTS_MODE=mainnet requires the signer, RPC and approved withdrawal limits below. The economy PDF does not define limits. Do not invent values.

 Existing remote functions can still run their previous code until updated. Check outstanding orders before changing a running service.

Use Supabase Edge Function Secrets for HELIUS_API_KEY and any signer material. The functions read SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from the Supabase runtime. Never commit their secret values or put them in the browser. Rotate previously exposed keys before operating the service. Only the publishable key and project URL belong in flux-auth.js.

Additional configuration names for operator review are DEPOSIT_START_UNIX (seconds), PAYOUT_ADDRESS, PAYOUT_KEYPAIR_JSON or PAYOUT_SECRET_BASE58 (only one), MIN_WITHDRAW_CR, MAX_WITHDRAW_CR and DAILY_PAYOUT_CR. No signer is needed for offline tests.

## Database and functions

Back up the existing project and compare its schema, grants, constraints and applied migration history with migrations/ before applying anything. Do not recreate existing tables or drop player data. Reconcile any partial installations in staging. On an empty Supabase database apply the files in timestamp order.

1. 20261226000100 creates pilots, payments, the unique signature constraint, balances and order reservations.
2. 20261226000200 adds payout staging and limits.
3. 20261226000300 adds the gameplay ledger, updates balances and implements flux_move. Starting balance is zero.

From the repository root, after reviewing the schema, deploy both functions to a staging project using the Supabase CLI.

    supabase functions deploy fluxgrid --project-ref "$STAGING_REF"
    supabase functions deploy flux-deposits --project-ref "$STAGING_REF"

Both handlers validate bearer tokens with Auth getUser and reject anonymous users. The gateway JWT setting is in config.toml. The browser sends the public apikey header and the signed-in user's bearer token. Use the GitHub Pages origin or explicitly configure a trusted staging origin in both functions.

## API under /functions/v1/

- GET fluxgrid/pilot and fluxgrid/ranks read player and leaderboard data. POST fluxgrid/balances takes address. POST fluxgrid/pilot uses key, version, economy (paid-v1), action and action-specific data. The server validates paths using functions/fluxgrid/rules.js.
- GET flux-deposits returns availability. POST flux-deposits takes link (Solscan URL or transaction signature), wallet, expires (Unix milliseconds) and proof (base64 wallet signature). The signed text is built in client.js. A verified transfer credits 1,000 CR per CYFUR. Pending returns 202, duplicate returns 409. This endpoint is separate from legacy order settlement.
- GET fluxgrid/payments/status and fluxgrid/payments/history read account data. POST fluxgrid/payments/withdraw takes key, wallet, credits, expires (Unix milliseconds) and proof (base58 wallet signature). POST fluxgrid/payments/settle takes id and a signature for legacy deposits. POST fluxgrid/payments/cancel takes id for a reserved withdrawal.

## Local checks

Run from the repository root with Deno and Node 22+.

    deno check supabase/functions/fluxgrid/index.ts supabase/functions/flux-deposits/index.ts
    deno run --allow-env deposit-test.ts
    deno run --allow-env signing-test.mjs
    npm install --no-save --no-package-lock @electric-sql/pglite@0.6.4
    node economy.mjs
    node client-test.mjs

These use fixtures, ephemeral keys and an in-memory database. Before any release, test the actual browser, authenticated functions and database together in isolation. Verify invalid and replayed proofs, wrong mint or recipient, duplicate submissions, insufficient funds, atomic entry and reward accounting, payout recovery and reconciled balances. Do not enable real transfers until those checks and a security review pass.

### Optional shared treasury

PAYOUT_ADDRESS can equal the configured deposit treasury only with ALLOW_TREASURY_PAYOUTS=true and a matching signer. This flag alone never enables payments. Keep the modes off on production through staging. Reject self-transfers and keep the existing payout limits. A shared signer exposes all treasury funds if compromised. Rotate exposed credentials and review project access before provisioning any signer.

### One real payout for a credited deposit

Keep PAYMENTS_MODE off during deployment. After rotating exposed credentials, use a limited signer and check the confirmed deposit and recipient. Set PAYOUT_TEST_DEPOSIT to the bare transaction signature of one credited deposit, then set PAYMENTS_MODE to test-mainnet. This is a real Solana mainnet transfer. Only the authenticated owner of that receipt can request the test and sign for its original wallet. Normal signer checks apply. The test allows 1,000 CR (1 CYFUR) with a 1,000 CR rolling budget, independent of public limits. A previously used test receipt cannot create a second reservation, even after cancellation. Check any outstanding order in history before disabling the mode. Confirm the finalized on-chain amount and credit deduction, then set PAYMENTS_MODE to off. Public mode rejects a leftover test selector.
