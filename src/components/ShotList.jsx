import { useState } from 'react'
import { ArrowLeft, Trash2, Star, Palette, Lightbulb } from 'lucide-react'
import ShotCard from './ShotCard'

export default function ShotList({ project, onBack, onDelete }) {
  const [activeSection, setActiveSection] = useState('shots')
  const mustHave = project.shots?.filter(s => s.priority === 'must-have') || []
  const niceToHave = project.shots?.filter(s => s.priority === 'nice-to-have') || []

  return (
    <div className="pb-6">
      <div className="px-4 pt-6 pb-4 border-b border-neutral-800">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-800 active:bg-neutral-700 transition-colors shrink-0">
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-white leading-tight truncate">{project.title}</h1>
            <p className="text-neutral-500 text-xs">{project.shots?.length || 0} shots · {project.totalEstimatedTime}</p>
          </div>
          <button onClick={onDelete} className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-800 active:bg-red-900/40 transition-colors shrink-0">
            <Trash2 size={17} className="text-neutral-400" />
          </button>
        </div>
        {project.vibeDescription && <p className="text-neutral-400 text-sm leading-relaxed">{project.vibeDescription}</p>}
        <div className="flex gap-2 mt-4">
          <TabButton active={activeSection === 'shots'} onClick={() => setActiveSection('shots')}>Shots</TabButton>
          <TabButton active={activeSection === 'palette'} onClick={() => setActiveSection('palette')}><Palette size={12} className="inline mr-1" />Palette</TabButton>
          <TabButton active={activeSection === 'tips'} onClick={() => setActiveSection('tips')}><Lightbulb size={12} className="inline mr-1" />Tips</TabButton>
        </div>
      </div>

      {activeSection === 'shots' && (
        <div className="px-4 pt-4 space-y-3">
          <div className="flex gap-3 mb-4">
            <StatChip icon="⭐" label="Must-Have" value={mustHave.length} />
            <StatChip icon="○" label="Nice-to-Have" value={niceToHave.length} />
            <StatChip icon="⏱" label="Est. Time" value={project.totalEstimatedTime || '—'} />
          </div>
          {mustHave.length > 0 && <>
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
              <Star size={11} className="text-amber-400 fill-amber-400" /> Must-Have Shots
            </p>
            {mustHave.map((shot, i) => <ShotCard key={shot.id || i} shot={shot} index={project.shots?.indexOf(shot)} />)}
          </>}
          {niceToHave.length > 0 && <>
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mt-5">Nice-to-Have Shots</p>
            {niceToHave.map((shot, i) => <ShotCard key={shot.id || i} shot={shot} index={project.shots?.indexOf(shot)} />)}
          </>}
        </div>
      )}

      {activeSection === 'palette' && project.colorPalette && (
        <div className="px-4 pt-5 space-y-4">
          <p className="text-neutral-400 text-sm leading-relaxed">{project.colorPalette.description}</p>
          <div className="space-y-3">
            {project.colorPalette.colors?.map((color, i) => (
              <div key={i} className="flex items-center gap-4 bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
                <div className="w-14 h-14 rounded-xl shrink-0 border border-white/10" style={{ backgroundColor: color.hex }} />
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-white font-semibold text-sm">{color.name}</p>
                    <span className="text-neutral-500 text-xs font-mono">{color.hex}</span>
                  </div>
                  <p className="text-neutral-400 text-xs leading-relaxed">{color.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'tips' && (
        <div className="px-4 pt-5 space-y-3">
          {project.proTips?.map((tip, i) => (
            <div key={i} className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 flex gap-3">
              <span className="text-amber-400 font-bold text-sm shrink-0">{i + 1}</span>
              <p className="text-neutral-300 text-sm leading-relaxed">{tip}</p>
            </div>
          ))}
          {(!project.proTips || project.proTips.length === 0) && <p className="text-neutral-500 text-sm text-center py-8">No tips available</p>}
        </div>
      )}
    </div>
  )
}

function TabButton({ children, active, onClick }) {
  return <button onClick={onClick} className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${active ? 'bg-amber-500 text-black' : 'bg-neutral-800 text-neutral-400 active:bg-neutral-700'}`}>{children}</button>
}

function StatChip({ icon, label, value }) {
  return <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 flex-1"><p className="text-neutral-500 text-[10px] uppercase tracking-wide">{icon} {label}</p><p className="text-white text-sm font-semibold mt-0.5">{value}</p></div>
}