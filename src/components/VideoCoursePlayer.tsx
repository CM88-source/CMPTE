import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { TRIAL_SECONDS } from '../data/courses'
import { useMembership } from '../context/MembershipContext'
import { tierMeetsMinimum } from '../types/membership'
import type { MembershipTier } from '../types/membership'

function formatClock(totalSec: number) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

type VideoCoursePlayerProps = {
  title: string
  durationMin: number
  fullAccessTier: MembershipTier
}

export function VideoCoursePlayer({
  title,
  durationMin,
  fullAccessTier,
}: VideoCoursePlayerProps) {
  const { tier } = useMembership()
  const totalSeconds = durationMin * 60
  const canWatchFull = tierMeetsMinimum(tier, fullAccessTier)

  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  const trialEnded = !canWatchFull && elapsed >= TRIAL_SECONDS

  useEffect(() => {
    if (!playing) return
    if (trialEnded) return

    const id = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1
        if (!canWatchFull && next >= TRIAL_SECONDS) {
          setPlaying(false)
          return TRIAL_SECONDS
        }
        if (next >= totalSeconds) {
          setPlaying(false)
          return totalSeconds
        }
        return next
      })
    }, 1000)

    return () => window.clearInterval(id)
  }, [playing, trialEnded, canWatchFull, totalSeconds])

  const progress = useMemo(
    () => Math.min(100, (elapsed / totalSeconds) * 100),
    [elapsed, totalSeconds],
  )

  const trialRemaining = Math.max(0, TRIAL_SECONDS - elapsed)

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl">
      <div className="relative aspect-video bg-gradient-to-br from-slate-800 via-brand-900 to-slate-900">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-200/90">
            Course Player
          </p>
          <h2 className="max-w-xl text-lg font-semibold leading-snug sm:text-xl">
            {title}
          </h2>
          <p className="max-w-md text-sm text-blue-100/90">
            演示播放器：进度与试看逻辑已接入会员。实际项目可替换为真实视频流。
          </p>
          {!canWatchFull && !trialEnded && (
            <p className="rounded-full bg-white/10 px-3 py-1 text-xs text-blue-50 ring-1 ring-white/20">
              试看剩余 {formatClock(trialRemaining)} / {formatClock(TRIAL_SECONDS)}
            </p>
          )}
        </div>

        {trialEnded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950/85 px-6 text-center backdrop-blur-sm">
            <p className="text-lg font-semibold text-white">试看已结束</p>
            <p className="max-w-sm text-sm text-slate-300">
              升级会员即可观看完整 {durationMin} 分钟课程内容。
            </p>
            <Link
              to="/pricing"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 shadow hover:bg-blue-50"
            >
              去解锁完整版
            </Link>
          </div>
        )}
      </div>

      <div className="space-y-3 bg-slate-950 px-4 py-4 text-white sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (trialEnded) return
              setPlaying((p) => !p)
            }}
            disabled={trialEnded}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-800 shadow transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={playing ? '暂停' : '播放'}
          >
            {playing ? (
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 4h3v12H5V4zm7 0h3v12h-3V4z" />
              </svg>
            ) : (
              <svg className="h-5 w-5 pl-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M6 4l12 6-12 6V4z" />
              </svg>
            )}
          </button>
          <div className="min-w-0 flex-1">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-200 transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>{formatClock(elapsed)}</span>
              <span>{formatClock(totalSeconds)}</span>
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-400">
          {canWatchFull
            ? `您已具备完整观看权限（${tier.toUpperCase()}）。`
            : `免费试看 ${TRIAL_SECONDS / 60} 分钟，完整版需 ${fullAccessTier.toUpperCase()} 及以上。`}
        </p>
      </div>
    </div>
  )
}
