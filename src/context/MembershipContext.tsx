import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { MembershipTier } from '../types/membership'

type MembershipContextValue = {
  tier: MembershipTier
  setTier: (t: MembershipTier) => void
}

const MembershipContext = createContext<MembershipContextValue | null>(null)

export function MembershipProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<MembershipTier>('free')

  const value = useMemo(
    () => ({
      tier,
      setTier,
    }),
    [tier],
  )

  return (
    <MembershipContext.Provider value={value}>
      {children}
    </MembershipContext.Provider>
  )
}

// Hook colocated with provider for a small app; Fast Refresh allows this pattern.
// eslint-disable-next-line react-refresh/only-export-components
export function useMembership() {
  const ctx = useContext(MembershipContext)
  if (!ctx) {
    throw new Error('useMembership must be used within MembershipProvider')
  }
  return ctx
}
