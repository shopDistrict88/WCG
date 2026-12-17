import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import SimpleAddModal from '../../components/SimpleAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { EDUCATION_PLAYBOOKS_FEATURES } from '../../data/pageFeatures'

export default function EducationPlaybooks() {
  const [showModal, setShowModal] = useState(false)
  const [courses, setCourses] = useState<{ name: string; description: string }[]>([])

  return (
    <SystemShell
      icon="◎"
      title="Education & Playbooks"
      subtitle="Turn systems into training. Internal academy, SOPs, certification, onboarding."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + New Course
        </button>
      }
      stats={[
        { label: 'Courses', value: courses.length, color: 'text-white' },
        { label: 'SOPs', value: 0, color: 'text-purple-400' },
        { label: 'Certified', value: 0, color: 'text-emerald-400' },
        { label: 'Playbooks', value: 0, color: 'text-blue-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Internal Academy</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Role-based training paths</li>
            <li>• Video + doc modules</li>
            <li>• Certification system (pass tests)</li>
            <li>• Onboarding automation</li>
          </ul>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">SOP Builder</h3>
          <p className="text-sm text-white/40 mb-4">Step-by-step workflows. Playbook version control. Best practices library.</p>
          <div className="h-20 border border-dashed border-white/10 rounded-lg flex items-center justify-center">
            <p className="text-xs text-white/25">Create SOP</p>
          </div>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">&quot;How we do things at WCG&quot; Hub</h3>
          <p className="text-sm text-white/40">Mistake database (learn from failures). AI assistant trained on your SOPs.</p>
        </div>
      </div>
      <FeatureShowcase title="Education Playbooks Features" features={EDUCATION_PLAYBOOKS_FEATURES} category="education" />
      <SimpleAddModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="New Course"
        submitLabel="Create"
        fields={[
          { key: 'name', label: 'Course Name', required: true },
          { key: 'description', label: 'Description', type: 'textarea' },
        ]}
        onAdd={(d) => setCourses((p) => [...p, { name: d.name, description: d.description }])}
      />
    </SystemShell>
  )
}
