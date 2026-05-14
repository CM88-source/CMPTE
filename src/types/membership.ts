export type MembershipTier = 'free' | 'pro' | 'vip'

export const TIER_ORDER: Record<MembershipTier, number> = {
  free: 0,
  pro: 1,
  vip: 2,
}

export function tierMeetsMinimum(
  user: MembershipTier,
  required: MembershipTier,
): boolean {
  return TIER_ORDER[user] >= TIER_ORDER[required]
}
