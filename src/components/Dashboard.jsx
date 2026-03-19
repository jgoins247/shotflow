import { Plus, Clock, Trash2, ChevronRight, AlertCircle, Film } from 'lucide-react'

export default function Dashboard({ projects, onNewProject, onOpenProject, onDeleteProject, apiKey }) {
  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="px-4 pt-12 pb-6">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Film className="text-amber-400" size={20} />
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">ShotFlow</span>
        </div>
        <h1 className="text-3xl font-bold text-white">Your Projects</h1>
        <p className="text-neutral-400 text-sm mt-1">Plan the shot. Nail the shot.</p>
      </div>
      {!apiKey && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 mb-6 flex gap-3">
          <AlertCircle className="text-amber-400 shrink-0 mt-0.5" size={18} />
          <div>
            <p className="text-amber-300 text-sm font-medium">API Key Required</p>
            <p className="text-amber-400/70 text-xs mt-0.5">Go to Settings → Add your Anthropic API key to start generating shot lists.</p>
          </div>
        </div>
      )}
      <button onClick={() => onNewProject()} className="w-full bg-amber-500 text-black font-bold rounded-2xl py-4 px-6 flex items-center justify-center gap-2 active:bg-amber-600 transition-colors mb-8 text-base">
        <Plus size={22} />
        New Project
      </button>
      {projects.length > 0 ? (
        <div>
          <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-3">Recent Projects</h2>
          <div className="space-y-3">
            {projects.map(project => (
              <div key={project.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
                <button onClick={() => onOpenProject(project)} className="w-full text-left p-4 flex items-center gap-3 active:bg-neutral-800 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-base truncate">{project.title}</p>
                    <p className="text-neutral-400 text-sm truncate mt-0.5">{project.concept}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-neutral-500 text-xs"><Clock size={11} />{formatDate(project.createdAt)}</span>
                      <span className="text-neutral-500 text-xs">{project.shots?.length || 0} shots</span>
                    </div>
                  </div>
                  <ChevronRight className="text-neutral-600 shrink-0" size={20} />
                </button>
                <div className="border-t border-neutral-800 flex">
                  <button onClick={(e) => { e.stopPropagation(); onDeleteProject(project.id) }} className="flex items-center gap-1.5 px-4 py-2.5 text-neutral-500 active:text-red-400 transition-colors text-xs">
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎬</div>
          <p className="text-neutral-400 text-base">No projects yet</p>
          <p className="text-neutral-600 text-sm mt-1">Create your first shot list above</p>
        </div>
      )}
    </div>
  )
}
