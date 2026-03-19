import { BookOpen } from 'lucide-react'
import { templates } from '../data/templates'

export default function Templates({ onUseTemplate }) {
  return (
    <div className="px-4 pt-12 pb-6">
      <div className="flex items-center gap-2 mb-1">
        <BookOpen className="text-amber-400" size={20} />
        <h1 className="text-2xl font-bold text-white">Templates</h1>
      </div>
      <p className="text-neutral-400 text-sm mb-8">Start from a proven shot list structure</p>
      <div className="space-y-3">
        {templates.map(template => (
          <button key={template.id} onClick={() => onUseTemplate(template.concept)} className="w-full text-left bg-neutral-900 border border-neutral-800 rounded-2xl p-4 active:bg-neutral-800 transition-colors">
            <div className="flex items-start gap-3">
              <span className="text-2xl shrink-0">{template.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-base">{template.name}</p>
                <p className="text-neutral-400 text-sm mt-0.5">{template.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {template.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-semibold bg-neutral-800 text-neutral-400 rounded-full px-2 py-0.5">{tag}</span>
                  ))}
                </div>
              </div>
              <span className="text-amber-400 text-xs font-semibold shrink-0 mt-1">Use →</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
