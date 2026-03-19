import { useState } from 'react'
import { ChevronDown, ChevronUp, Star, Circle } from 'lucide-react'

const COMPOSITION_LABELS = { 'wide': 'Wide', 'medium': 'Medium', 'close-up': 'Close-Up', 'extreme-close-up': 'ECU', 'over-the-shoulder': 'OTS', 'point-of-view': 'POV' }
const ANGLE_LABELS = { 'eye-level': 'Eye Level', 'low-angle': 'Low Angle', 'high-angle': 'High Angle', 'birds-eye': "Bird's Eye", 'dutch-angle': 'Dutch' }
const MOVEMENT_LABELS = { 'static': 'Static', 'slow-pan': 'Slow Pan', 'push-in': 'Push In', 'pull-out': 'Pull Out', 'tracking': 'Tracking', 'handheld': 'Handheld', 'gimbal-slide': 'Gimbal Slide', 'tilt': 'Tilt' }

export default function ShotCard({ shot, index }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
      <button onClick={() => setExpanded(!expanded)} className="w-full text-left p-4 flex items-start gap-3 active:bg-neutral-800 transition-colors">
        <div className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center shrink-0">
          <span className="text-amber-400 text-sm font-bold">{index + 1}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-white font-semibold text-sm leading-tight">{shot.title}</p>
            {shot.priority === 'must-have' ? <Star size={12} className="text-amber-400 shrink-0 fill-amber-400" /> : <Circle size={12} className="text-neutral-600 shrink-0" />}
          </div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {shot.composition && <Tag>{COMPOSITION_LABELS[shot.composition] || shot.composition}</Tag>}
            {shot.angle && <Tag variant="blue">{ANGLE_LABELS[shot.angle] || shot.angle}</Tag>}
            {shot.movement && <Tag variant="purple">{MOVEMENT_LABELS[shot.movement] || shot.movement}</Tag>}
          </div>
          <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">{shot.description}</p>
        </div>
        <div className="shrink-0 mt-1">{expanded ? <ChevronUp size={18} className="text-neutral-500" /> : <ChevronDown size={18} className="text-neutral-500" />}</div>
      </button>
      {expanded && (
        <div className="border-t border-neutral-800 px-4 pt-4 pb-5 space-y-4">
          <div>
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-2">Camera Settings</p>
            <div className="bg-neutral-800 rounded-xl p-3 grid grid-cols-3 gap-3">
              <Setting label="Lens" value={shot.lens} />
              <Setting label="Aperture" value={shot.aperture} />
              <Setting label="Shutter" value={shot.shutterSpeed} />
              <Setting label="ISO" value={shot.isoRange} />
              <Setting label="Duration" value={shot.duration} />
            </div>
          </div>
          {shot.movementNotes && <DetailBlock icon="🎥" title="Movement" text={shot.movementNotes} />}
          {shot.framingNotes && <DetailBlock icon="📐" title="Framing" text={shot.framingNotes} />}
          {shot.lightingNotes && <DetailBlock icon="💡" title="Lighting" text={shot.lightingNotes} />}
          {!shot.soloFriendly && shot.soloNote && (
            <div className="bg-amber-500/10 rounded-xl p-3 border border-amber-500/20">
              <p className="text-amber-400 text-xs font-semibold mb-1">⚠ Solo Challenge</p>
              <p className="text-amber-300/80 text-xs">{shot.soloNote}</p>
            </div>
          )}
          {shot.transitionNote && <DetailBlock icon="→" title="Into Next Shot" text={shot.transitionNote} />}
        </div>
      )}
    </div>
  )
}

function Tag({ children, variant = 'amber' }) {
  const colors = { amber: 'bg-amber-500/15 text-amber-400', blue: 'bg-blue-500/15 text-blue-400', purple: 'bg-purple-500/15 text-purple-400' }
  return <span className={`text-[10px] font-semibold rounded-full px-2 py-0.5 ${colors[variant]}`}>{children}</span>
}

function Setting({ label, value }) {
  return <div><p className="text-neutral-500 text-[10px] uppercase tracking-wide">{label}</p><p className="text-white text-xs font-medium mt-0.5 leading-tight">{value}</p></div>
}

function DetailBlock({ icon, title, text }) {
  return <div><p className="text-xs font-semibold text-neutral-400 mb-1.5">{icon} {title}</p><p className="text-neutral-300 text-sm leading-relaxed">{text}</p></div>
}