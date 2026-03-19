import { useState, useEffect } from 'react'
import { ArrowLeft, Wand2, MapPin, Camera, ChevronDown, ChevronUp, Loader2, AlertCircle } from 'lucide-react'
import { useAI } from '../hooks/useAI'

const VIBE_SUGGESTIONS = [
  "Moody cinematic talking head in a forest at golden hour",
  "Energetic street style content downtown at night",
  "Contemplative nature footage early morning in the mountains",
  "Old money aesthetic lifestyle in a modern apartment",
  "Cinematic wildlife footage in the Great Smoky Mountains",
  "Urban architecture and street photography at blue hour",
  "Minimalist product showcase with dramatic side lighting",
  "Documentary-style day in the life, raw and authentic",
]

export default function NewProject({ gear, onBack, onGenerated, initialConcept }) {
  const [concept, setConcept] = useState(initialConcept || '')
  const [location, setLocation] = useState('')
  const [showGear, setShowGear] = useState(false)
  const { generateShotList, loading, error } = useAI()

  useEffect(() => {
    if (initialConcept) setConcept(initialConcept)
  }, [initialConcept])

  const handleGenerate = async () => {
    if (!concept.trim()) return
    try {
      const result = await generateShotList(concept, gear, location)
      onGenerated({
        id: `project-${Date.now()}`,
        title: result.projectTitle || 'Untitled Project',
        concept: concept.trim(),
        location: location.trim() || null,
        createdAt: new Date().toISOString(),
        shots: result.shots,
        vibeDescription: result.vibeDescription,
        colorPalette: result.colorPalette,
        totalEstimatedTime: result.totalEstimatedTime,
        proTips: result.proTips,
        gear,
      })
    } catch (e) {}
  }

  return (
    <div className="px-4 pt-6 pb-6 max-w-xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-800 active:bg-neutral-700 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white">New Project</h1>
          <p className="text-neutral-500 text-xs">Describe your vision</p>
        </div>
      </div>

      <div className="mb-5">
        <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-2 block">Your Concept *</label>
        <textarea
          value={concept}
          onChange={e => setConcept(e.target.value)}
          placeholder="Describe the vibe, mood, subject, and setting..."
          rows={4}
          className="w-full bg-neutral-900 text-white rounded-2xl px-4 py-3.5 text-base border border-neutral-700 focus:border-amber-500 focus:outline-none resize-none placeholder-neutral-600"
        />
      </div>

      <div className="mb-6">
        <p className="text-xs text-neutral-500 mb-2">Try these:</p>
        <div className="flex flex-wrap gap-2">
          {VIBE_SUGGESTIONS.slice(0, 4).map((s, i) => (
            <button
              key={i}
              onClick={() => setConcept(s)}
              className="text-xs bg-neutral-800 text-neutral-300 rounded-full px-3 py-1.5 active:bg-neutral-700 active:text-white transition-colors border border-neutral-700 text-left"
            >
              {s.length > 42 ? s.slice(0, 42) + '...' : s}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-2 block">
          Location <span className="text-neutral-600 font-normal normal-case">(optional)</span>
        </label>
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="e.g. Great Smoky Mountains, TN"
            className="w-full bg-neutral-900 text-white rounded-2xl px-4 py-3.5 pl-10 text-base border border-neutral-700 focus:border-amber-500 focus:outline-none placeholder-neutral-600"
          />
        </div>
      </div>

      <button
        onClick={() => setShowGear(!showGear)}
        className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl px-4 py-3.5 flex items-center justify-between mb-6 active:bg-neutral-800 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Camera size={16} className="text-amber-400" />
          <span className="text-sm text-white font-medium">{gear.camera}</span>
          <span className="text-xs text-neutral-500">· {gear.lenses.length} lenses</span>
        </div>
        {showGear ? <ChevronUp size={16} className="text-neutral-400" /> : <ChevronDown size={16} className="text-neutral-400" />}
      </button>

      {showGear && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 mb-6 -mt-5">
          <div className="space-y-2">
            {gear.lenses.map((l, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-amber-400 text-xs mt-0.5">▸</span>
                <div>
                  <p className="text-white text-xs font-medium">{l.name}</p>
                  <p className="text-neutral-500 text-xs">{l.bestFor}</p>
                </div>
              </div>
            ))}
            {gear.accessories.map((a, i) => <p key={i} className="text-neutral-400 text-xs">· {a}</p>)}
          </div>
          <p className="text-neutral-600 text-xs mt-3">Edit in Gear tab</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 mb-5 flex gap-3">
          <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={18} />
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      <button
        onClick={handleGenerate}
        disabled={!concept.trim() || loading}
        className="w-full bg-amber-500 text-black font-bold rounded-2xl py-4 px-6 flex items-center justify-center gap-2 active:bg-amber-600 transition-colors text-base disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? <><Loader2 size={22} className="animate-spin" />Generating Shot List...</>
          : <><Wand2 size={22} />Generate Shot List</>
        }
      </button>

      {loading && (
        <p className="text-center text-neutral-500 text-xs mt-3">
          Claude is planning your shoot...
        </p>
      )}
    </div>
  )
}