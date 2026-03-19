import { useState } from 'react'
import { Home, Camera, BookOpen, Settings } from 'lucide-react'
import Dashboard from './components/Dashboard'
import NewProject from './components/NewProject'
import ShotList from './components/ShotList'
import GearProfile from './components/GearProfile'
import Templates from './components/Templates'
import { useProjects, useGearProfile } from './hooks/useStorage'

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
  const [templateConcept, setTemplateConcept] = useState(null)
  const { projects, saveProject, deleteProject } = useProjects()
  const { gear, saveGear } = useGearProfile()

  const openProject = (project) => {
    setActiveProject(project)
    setCurrentView('shot-list')
    setActiveTab('home')
  }

  const startNewProject = (concept) => {
    setTemplateConcept(concept || null)
    setCurrentView('new-project')
    setActiveTab('home')
  }

  const onProjectGenerated = (project) => {
    saveProject(project)
    setActiveProject(project)
    setCurrentView('shot-list')
  }

  const goHome = () => {
    setCurrentView('dashboard')
    setActiveProject(null)
    setTemplateConcept(null)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'home') setCurrentView('dashboard')
  }

  const renderMain = () => {
    if (activeTab === 'gear') return <GearProfile gear={gear} onSave={saveGear} />
    if (activeTab === 'templates') return <Templates onUseTemplate={startNewProject} />
    if (activeTab === 'settings') return <AboutView />

    if (currentView === 'new-project') {
      return <NewProject gear={gear} onBack={goHome} onGenerated={onProjectGenerated} initialConcept={templateConcept} />
    }
    if (currentView === 'shot-list' && activeProject) {
      return <ShotList project={activeProject} onBack={goHome} onDelete={() => { deleteProject(activeProject.id); goHome() }} />
    }
    return <Dashboard projects={projects} onNewProject={() => startNewProject()} onOpenProject={openProject} onDeleteProject={deleteProject} />
  }

  return (
    <div className="flex flex-col min-h-screen min-h-dvh bg-neutral-950 text-neutral-100">
      <main className="flex-1 overflow-y-auto pb-20">
        {renderMain()}
      </main>
      <nav className="fixed bottom-0 left-0 right-0 bg-neutral-900 border-t border-neutral-800 z-50"
           style={{ paddingBottom: 'env(safe-area-inset-bottom, 0)' }}>
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => handleTabChange(id)}
              className={`flex flex-col items-center justify-center min-h-[56px] flex-1 gap-0.5 transition-colors ${
                activeTab === id ? 'text-amber-400' : 'text-neutral-500 active:text-neutral-300'
              }`}
            >
              <Icon size={22} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

function AboutView() {
  return (
    <div className="px-4 pt-12 pb-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-1">About</h1>
      <p className="text-neutral-400 text-sm mb-8">ShotFlow - AI Shot Planner</p>
      <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800">
        <p className="text-white font-semibold text-base mb-1">Version 1.0</p>
        <p className="text-neutral-400 text-sm">Built for @cantmissjames</p>
        <p className="text-neutral-500 text-xs mt-3 leading-relaxed">Plan the shot. Nail the shot. AI-powered shot planning for solo filmmakers.</p>
      </div>
    </div>
  )
}