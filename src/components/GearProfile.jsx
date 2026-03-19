import { useState } from 'react'
import { Camera, Plus, Trash2, Save, Check } from 'lucide-react'

export default function GearProfile({ gear, onSave }) {
  const [localGear, setLocalGear] = useState(JSON.parse(JSON.stringify(gear)))
  const [saved, setSaved] = useState(false)
  const [newLens, setNewLens] = useState({ name: '', focalRange: '', maxAperture: '', bestFor: '', filterSize: '' })
  const [showAddLens, setShowAddLens] = useState(false)
  const [newAccessory, setNewAccessory] = useState('')

  const handleSave = () => { onSave(localGear); setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const removeLens = (id) => setLocalGear(g => ({ ...g, lenses: g.lenses.filter(l => l.id !== id) }))
  const addLens = () => {
    if (!newLens.name.trim()) return
    setLocalGear(g => ({ ...g, lenses: [...g.lenses, { ...newLens, id: `lens-${Date.now()}` }] }))
    setNewLens({ name: '', focalRange: '', maxAperture: '', bestFor: '', filterSize: '' })
    setShowAddLens(false)
  }
  const addAccessory = () => { if (!newAccessory.trim()) return; setLocalGear(g => ({ ...g, accessories: [...g.accessories, newAccessory.trim()] })); setNewAccessory('') }
  const removeAccessory = (index) => setLocalGear(g => ({ ...g, accessories: g.accessories.filter((_, i) => i !== index) }))

  return (
    <div className="px-4 pt-12 pb-6 max-w-xl mx-auto">
      <div className="flex items-center gap-2 mb-1"><Camera className="text-amber-400" size={20} /><h1 className="text-2xl font-bold text-white">Gear Profile</h1></div>
      <p className="text-neutral-400 text-sm mb-8">Your kit — used for all shot recommendations</p>
      <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 mb-4">
        <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-2 block">Camera Body</label>
        <input type="text" value={localGear.camera} onChange={e => setLocalGear(g => ({ ...g, camera: e.target.value }))}
          className="w-full bg-neutral-800 text-white rounded-xl px-4 py-3 text-sm border border-neutral-700 focus:border-amber-500 focus:outline-none mb-3" />
        <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-2 block">Sensor Type</label>
        <select value={localGear.sensorType} onChange={e => setLocalGear(g => ({ ...g, sensorType: e.target.value }))}
          className="w-full bg-neutral-800 text-white rounded-xl px-4 py-3 text-sm border border-neutral-700 focus:border-amber-500 focus:outline-none">
          {['APS-C', 'Full Frame', 'Micro Four Thirds', 'Super 35', '1-inch', 'Medium Format'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 mb-4">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">Lenses</label>
          <button onClick={() => setShowAddLens(!showAddLens)} className="flex items-center gap-1 text-amber-400 text-xs font-semibold active:text-amber-300"><Plus size={14} /> Add</button>
        </div>
        {showAddLens && (
          <div className="bg-neutral-800 rounded-xl p-3 mb-4 space-y-2">
            <InputField label="Lens Name" value={newLens.name} onChange={v => setNewLens(l => ({ ...l, name: v }))} placeholder="e.g. Fujinon XF 23mm f/2 R WR" />
            <div className="grid grid-cols-2 gap-2">
              <InputField label="Focal Range" value={newLens.focalRange} onChange={v => setNewLens(l => ({ ...l, focalRange: v }))} placeholder="23mm" />
              <InputField label="Max Aperture" value={newLens.maxAperture} onChange={v => setNewLens(l => ({ ...l, maxAperture: v }))} placeholder="f/2" />
            </div>
            <InputField label="Best For" value={newLens.bestFor} onChange={v => setNewLens(l => ({ ...l, bestFor: v }))} placeholder="Street, everyday" />
            <InputField label="Filter Size" value={newLens.filterSize} onChange={v => setNewLens(l => ({ ...l, filterSize: v }))} placeholder="43mm" />
            <div className="flex gap-2 pt-1">
              <button onClick={addLens} className="flex-1 bg-amber-500 text-black text-xs font-bold rounded-lg py-2 active:bg-amber-600">Add Lens</button>
              <button onClick={() => setShowAddLens(false)} className="flex-1 bg-neutral-700 text-neutral-300 text-xs font-bold rounded-lg py-2 active:bg-neutral-600">Cancel</button>
            </div>
          </div>
        )}
        <div className="space-y-3">
          {localGear.lenses.map((lens) => (
            <div key={lens.id} className="flex gap-3 items-start">
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium">{lens.name}</p>
                <p className="text-neutral-500 text-xs">{lens.focalRange} · {lens.maxAperture} · {lens.filterSize}</p>
                <p className="text-neutral-600 text-xs mt-0.5">{lens.bestFor}</p>
              </div>
              <button onClick={() => removeLens(lens.id)} className="w-8 h-8 flex items-center justify-center rounded-lg active:bg-red-900/30 transition-colors shrink-0">
                <Trash2 size={15} className="text-neutral-500" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 mb-6">
        <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-3 block">Accessories</label>
        <div className="flex gap-2 mb-3">
          <input type="text" value={newAccessory} onChange={e => setNewAccessory(e.target.value)} onKeyDown={e => e.key === 'Enter' && addAccessory()} placeholder="Add accessory..."
            className="flex-1 bg-neutral-800 text-white rounded-xl px-3 py-2.5 text-sm border border-neutral-700 focus:border-amber-500 focus:outline-none placeholder-neutral-600" />
          <button onClick={addAccessory} className="bg-amber-500 text-black rounded-xl px-3 py-2.5 active:bg-amber-600"><Plus size={16} /></button>
        </div>
        <div className="space-y-2">
          {localGear.accessories.map((acc, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-neutral-300 text-sm">· {acc}</span>
              <button onClick={() => removeAccessory(i)} className="p-1 active:text-red-400 transition-colors"><Trash2 size={13} className="text-neutral-600" /></button>
            </div>
          ))}
        </div>
      </div>
      <button onClick={handleSave} className="w-full bg-amber-500 text-black font-bold rounded-2xl py-4 flex items-center justify-center gap-2 active:bg-amber-600 transition-colors">
        {saved ? <><Check size={20} /> Saved!</> : <><Save size={20} /> Save Gear Profile</>}
      </button>
    </div>
  )
}

function InputField({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="text-[10px] text-neutral-500 uppercase tracking-wide">{label}</label>
      <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 text-xs border border-neutral-600 focus:border-amber-500 focus:outline-none placeholder-neutral-500 mt-0.5" />
    </div>
  )
}