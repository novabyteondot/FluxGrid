// Missing payment modes default to off. Each endpoint checks its own mode.
export function env(name:string):string {
  const value = Deno.env.get(name)
  if (['DEPOSITS_MODE','PAYMENTS_MODE','PAID_GAMEPLAY'].includes(name)) return value || 'off'
  return value || ''
}
