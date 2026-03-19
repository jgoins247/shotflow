import { useState } from 'react'
import { Home, Camera, Film, Settings, BookOpen } from 'lucide-react'
import Dashboard from './components/Dashboard'
import NewProject from './components/NewProject'
import ShotList from './components/ShotList'
import GearProfile from './components/GearProfile'
import Templates from './components/Templates'
import { useProjects, useGearProfile, useApiKey } from './hooks/useStorage'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'gear', label: 'Gear', icon: Camera },
  { id: 'templates', label: 'Templates', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [currentView, setCurrentView] = useState('dashboard')
  const [activeProject, setActiveProject] = useState(null)
  const { projects, saveProject, deleteProject } = useProjects()
  const { gear, saveGear } = useGearProfile()
  const { apiKey, setApiKey } = useApiKey()

  const openProject = (project) => { setActiveProject(project); setCurrentView('shot-list'); setActiveTab('home') }
  const startNewProject = (templateConcept) => { setCurrentView('new-project'); setActiveTab('home'); return templateConcept }
  const onProjectGenerated = (project) => { const saved = saveProject(project); setActiveProject(saved); setCurrentView('shot-list') }
  const goHome = () => { setCurrentView('dashboard'); setActiveProject(null) }
  const handleTabChange = (tab) => { setActiveTab(tab); if (tab === 'home') setCurrentView('dashboard') }

  const renderMain = () => {
    if (activeTab === 'gear') return <GearProfile gear={gear} onSave={saveGear} />
    if (activeTab === 'templates') return <Templates onUseTemplate={startNewProject} />
    if (activeTab === 'settings') return <SettingsView apiKey={apiKey} onSave={setApiKey} />
    if (currentView === 'new-project') return <NewProject gear={gear} apiKey={apiKey} onBack={goHome} onGenerated={onProjectGenerated} />
    if (currentView === 'shot-list' && activeProject) return <ShotList project={activeProject} onBack={goHome} onDelete={() => { deleteProject(activeProject.id); goHome() }} onSave={saveProject} />
    return <Dashboard projects={projects} onNewProject={() => startNewProject()} onOpenProject={openProject} onDeleteProject={deleteProject} apiKey={apiKey} />
  }

  return (
    <div className="flex flex-col min-h-screen min-h-dvh bg-neutral-950 text-neutral-100">
      <main className="flex-1 overflow-y-auto pb-20">{renderMain()}</main>
      <nav className="fixed bottom-0 left-0 right-0 bg-neutral-900 border-t border-neutral-800 z-50" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0)' }}>
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => handleTabChange(id)} className={`flex flex-col items-center justify-center min-h-[56px] flex-1 gap-0.5 transition-colors ${activeTab === id ? 'text-amber-400' : 'text-neutral-500 active:text-neutral-300'}`}>
              <Icon size={22} /><span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

function SettingsView({ apiKey, onSave }) {
  const [key, setKey] = useState(apiKey)
  const [saved, setSaved] = useState(false)
  const handleSave = () => { onSave(key); setSaved(true); setTimeout(() => setSaved(false), 2000) }
  return (
    <div className="px-4 pt-12 pb-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
      <p className="text-neutral-400 text-sm mb-8">Configure your ShotFlow experience</p>
      <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 mb-4">
        <h2 className="text-base font-semibold text-white mb-1">Anthropic API Key</h2>
        <p className="text-neutral-400 text-sm mb-4">Required for AI shot generation. <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">Get your key →</a></p>
        <input type="password" value={key} onChange={e => setKey(e.target.value)} placeholder="sk-ant-..." className="w-full bg-neutral-800 text-white rounded-xl px-4 py-3 text-sm border border-neutral-700 focus:border-amber-500 focus:outline-none mb-3" />
        <button onClick={handleSave} className="w-full bg-amber-500 text-black font-semibold rounded-xl py-3 text-sm active:bg-amber-600 transition-colors">{saved ? '✓ Saved!' : 'Save API Key'}</button>
      </div>
      <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800">
        <h2 className="text-base font-semibold text-white mb-1">About ShotFlow</h2>
        <p className="text-neutral-400 text-sm">Version 1.0.0 — Built for @cantmissjames</p>
        <p className="text-neutral-500 text-xs mt-2">Plan the shot. Nail the shot.</p>
      </div>
    </div>
  )
}