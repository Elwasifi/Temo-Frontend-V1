'use client'

import { TONE_COLORS, type Tone } from '@/lib/api'

/**
 * Shared cinematic avatar primitives used by BOTH the G-Brain org chart and
 * the Command Deck so the two views stay visually identical.
 *
 * - Holo: frameless glowing holographic character avatar.
 * - VoiceAura: the active "speaking" aura + sonar rings.
 */

export function Holo({
  image,
  fallback,
  tone,
  size,
}: {
  image?: string
  fallback: string
  tone: Tone
  size: 'xl' | 'md' | 'sm'
}) {
  const color = TONE_COLORS[tone]
  return (
    <span className={`holo holo-${size}`} style={{ ['--tone' as string]: color }}>
      <span className="holo-scan" aria-hidden />
      <span
        className="holo-face"
        style={image ? { backgroundImage: `linear-gradient(180deg, transparent 12%, rgba(2,8,20,.28)), url(${image})` } : undefined}
      >
        {!image && fallback}
      </span>
      <span className="holo-ring" aria-hidden />
    </span>
  )
}

/** Active speaking / voice aura — pulsing glow plus expanding sonar rings. */
export function VoiceAura() {
  return (
    <>
      <span className="node-aura" aria-hidden />
      <span className="node-sonar" aria-hidden />
      <span className="node-sonar s2" aria-hidden />
      <span className="node-sonar s3" aria-hidden />
    </>
  )
}
