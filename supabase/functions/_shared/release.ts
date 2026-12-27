// Keep this release locked even when a project has old mainnet settings.
export const paymentsReleased = false
export function env(name:string):string {
  if (!paymentsReleased && ['DEPOSITS_MODE','PAYMENTS_MODE','PAID_GAMEPLAY'].includes(name)) return 'off'
  return Deno.env.get(name) || ''
}
