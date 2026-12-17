import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { siteMeta } from '../content/site'

export default function PrivateHQPage() {
  return (
    <>
      <SeoHead
        title="Private HQ | Wilson Collective Group"
        description="Internal access point for Wilson Collective Group's operating system. Authorized users only."
        path="/hq"
        titleAsIs
        noIndex
        noFollow
      />

      <div className="wcg-container wcg-section">
        <PageHeader
          metadata={['Internal Access', 'Authorized Users Only']}
          title="Private HQ"
          subtitle="Internal operating system for Wilson Collective Group team members. This area is not part of the public website."
          recordId="HQ-001"
        />

        <div className="max-w-lg border border-mineral p-8">
          <p className="wcg-body text-muted mb-6">
            WCG Dashboard / HQ OS is an internal platform under development. Authorized
            team members can sign in to access venture operations, projects, and internal tools.
          </p>

          <Link to="/os/login" className="wcg-btn-primary wcg-focus">
            Sign in to HQ OS
          </Link>

          <Rule className="my-8" />

          <div className="space-y-3 wcg-caption text-muted">
            <p>
              <strong className="text-charcoal">Security notice:</strong> Do not share
              credentials. Report unauthorized access to {siteMeta.email}.
            </p>
            <p>
              This page provides access only. No private venture data is displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
