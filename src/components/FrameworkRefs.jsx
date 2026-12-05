import { FRAMEWORKS, REF_TITLES } from '../content/frameworks';

// Compact chips: "ISO 27001 A.5.18 · NIST CSF PR.AA-05 ..." with full titles on hover and for screen readers.
export function FrameworkRefs({ refs, compact = false }) {
  if (!refs) return null;
  return (
    <div className="pg-refs" aria-label="Framework references">
      {!compact && <span className="pg-refs-label">Maps to</span>}
      {Object.entries(refs).map(([fw, codes]) => (
        <span key={fw} className="pg-ref">
          <strong>{FRAMEWORKS[fw].short}</strong>{' '}
          {codes.map((c, i) => (
            <span key={c} title={REF_TITLES[fw]?.[c] || ''}>
              {c}{i < codes.length - 1 ? ', ' : ''}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

// Full table of every reference used, for a results panel or tool footer.
export function FrameworkRefTable({ refsList, dark = false }) {
  const merged = {};
  refsList.filter(Boolean).forEach((refs) => {
    Object.entries(refs).forEach(([fw, codes]) => {
      merged[fw] = merged[fw] || new Set();
      codes.forEach((c) => merged[fw].add(c));
    });
  });
  return (
    <div className={`pg-reftable${dark ? ' pg-reftable--dark' : ''}`}>
      {Object.entries(merged).map(([fw, set]) => (
        <div key={fw} className="pg-reftable-group">
          <h4>{FRAMEWORKS[fw].label}</h4>
          <ul>
            {[...set].map((c) => (
              <li key={c}><strong>{c}</strong> {REF_TITLES[fw]?.[c]}</li>
            ))}
          </ul>
        </div>
      ))}
      <p className="pg-reftable-note">
        Indicative mapping by ARCReady using each standard's own clause, control or criterion numbers. Page numbers are not given
        because they change between editions and printings. Read the published standard for the full requirement.
      </p>
    </div>
  );
}
