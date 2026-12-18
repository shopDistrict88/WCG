import { Link } from 'react-router-dom'
import {
  commercialPosition,
  developmentStages,
  nfcProposal,
  novaExhibition,
  packagingProposal,
} from '../../../content/ventures/divergent'

export default function NovaRecord() {
  const nova = novaExhibition

  return (
    <div className="ds-nova">
      <section className="ds-section ds-section--white" id="nova-statement">
        <div className="ds-inner ds-split">
          <p className="ds-label">Exhibition statement</p>
          <div className="ds-prose">
            {nova.opening.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="ds-statement">{nova.fullTitle}.</p>
          </div>
        </div>
      </section>

      <section className="ds-section" id="tracksuit">
        <div className="ds-inner">
          <p className="ds-label">Garment development</p>
          <h2 className="ds-heading">{nova.tracksuit.heading}</h2>
          <p className="ds-lede">{nova.tracksuit.intro}</p>
          <p className="ds-prose ds-prose--single">{nova.tracksuit.why}</p>
          <ol className="ds-targets">
            {nova.tracksuit.targets.map((target) => (
              <li key={target}>{target}</li>
            ))}
          </ol>
          <p className="ds-note">{nova.tracksuit.caveat}</p>
        </div>
      </section>

      <section className="ds-section ds-section--carbon" id="void">
        <div className="ds-inner ds-split">
          <p className="ds-label">Color direction</p>
          <div>
            <h2 className="ds-heading">{nova.void.heading}</h2>
            <p className="ds-prose ds-prose--single">{nova.void.body}</p>
          </div>
        </div>
      </section>

      <section className="ds-section ds-section--pink" id="pink">
        <div className="ds-inner ds-split">
          <p className="ds-label">Color direction</p>
          <div>
            <h2 className="ds-heading">{nova.pink.heading}</h2>
            <p className="ds-prose ds-prose--single">{nova.pink.body}</p>
          </div>
        </div>
      </section>

      <section className="ds-section" id="details" aria-labelledby="details-heading">
        <div className="ds-inner">
          <p className="ds-label">Details under consideration</p>
          <h2 id="details-heading" className="ds-heading">
            What the garment has to resolve.
          </h2>
          <p className="ds-note ds-note--lead">{nova.detailNote}</p>
          <ul className="ds-index">
            {nova.details.map((detail, index) => (
              <li key={detail}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-section ds-section--line" id="process">
        <div className="ds-inner">
          <p className="ds-label">Technical development</p>
          <h2 className="ds-heading">The work behind the garment.</h2>
          <p className="ds-lede">
            A digital study is not a garment. The studio’s process can move through the stages below.
            None of them is marked complete. Supplier names, quotations, and technical files stay off
            this page.
          </p>
          <ol className="ds-stages">
            {developmentStages.map((stage, index) => (
              <li key={stage}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {stage}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ds-section" id="nfc">
        <div className="ds-inner ds-split">
          <div>
            <p className="ds-label">{nfcProposal.status}</p>
            <h2 className="ds-heading">{nfcProposal.heading}</h2>
          </div>
          <div className="ds-prose">
            {nfcProposal.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="ds-section ds-section--white" id="packaging">
        <div className="ds-inner">
          <p className="ds-label">Proposed, not produced</p>
          <h2 className="ds-heading">{packagingProposal.heading}</h2>
          <p className="ds-lede">{packagingProposal.intro}</p>
          <ul className="ds-index">
            {packagingProposal.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-section" id="position">
        <div className="ds-inner ds-split">
          <h2 className="ds-heading">{commercialPosition.heading}</h2>
          <div className="ds-prose">
            {commercialPosition.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link to="/ventures/divergent-studios#studio-development">Studio development records</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
