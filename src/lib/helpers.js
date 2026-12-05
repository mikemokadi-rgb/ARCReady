import { useEffect } from 'react';

const SITE = 'https://arcready.co.za';
const DEFAULT_OG = '/assets/img/shared-og-image-1200x630.png';
const DEFAULT_OG_ALT = 'Seven connected review steps with a gold checkpoint, used as the social sharing image.';

function setMeta(attr, key, value) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

// Title, description, canonical, Open Graph, Twitter card and optional page JSON-LD.
export function usePageMeta(title, description, { path, image = DEFAULT_OG, imageAlt = DEFAULT_OG_ALT, jsonLd } = {}) {
  useEffect(() => {
    document.title = title;
    const url = SITE + (path ?? window.location.pathname);
    setMeta('name', 'description', description);
    let canon = document.head.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.setAttribute('rel', 'canonical');
      document.head.appendChild(canon);
    }
    canon.setAttribute('href', url);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', SITE + image);
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', SITE + image);
    const old = document.getElementById('page-jsonld');
    if (old) old.remove();
    if (jsonLd) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'page-jsonld';
      s.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(s);
    }
  }, [title, description, path, image, imageAlt, jsonLd]);
}

export function breadcrumb(name, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name, item: SITE + path },
    ],
  };
}

export function downloadCsv(filename, rows) {
  const escape = (v) => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = rows.map((r) => r.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export const PBC_TEMPLATE = [
  ['Item', 'Owner', 'Due', 'Format the auditor needs', 'Status', 'Framework reference'],
  ['Trial balance and general ledger', '', '', 'System export with run date', '', 'COSO P13'],
  ['Bank reconciliations at year-end', '', '', 'Signed, agreed to bank statements', '', 'COSO P10, P13'],
  ['Fixed asset register', '', '', 'Excel, agreed to the trial balance', '', 'COSO P13'],
  ['Debtors age analysis', '', '', 'System report with run date', '', 'COSO P13; SOC 2 CC2.1'],
  ['Creditors age analysis', '', '', 'System report with run date', '', 'COSO P13; SOC 2 CC2.1'],
  ['Inventory count results', '', '', 'Signed count sheets and summary', '', 'COSO P10'],
  ['Payroll reconciliation', '', '', 'Payroll to general ledger reconciliation', '', 'COSO P10, P13'],
  ['Leave pay and bonus provisions', '', '', 'Calculation with source data', '', 'COSO P13'],
  ['Contracts and lease agreements', '', '', 'Signed copies', '', 'COSO P13'],
  ['Board and committee minutes', '', '', 'Signed minutes for the period', '', 'COSO P3'],
  ['Tax computations and returns', '', '', 'Submitted returns and assessments', '', 'COSO P13'],
  ['Revenue cut-off listing', '', '', 'Transactions either side of year-end', '', 'COSO P10'],
  ['ERP user listing with roles and last logon', '', '', 'System-generated, timestamped, completeness evidence', '', 'ISO 27001 A.5.18; NIST CSF PR.AA-05; SOC 2 CC6.2, CC2.1; COBIT DSS05.04; COSO P11, P13'],
  ['Privileged user listing', '', '', 'System-generated, timestamped', '', 'ISO 27001 A.8.2; NIST CSF PR.AA-05; SOC 2 CC6.1; COBIT DSS05.04; COSO P11'],
  ['HR joiners and leavers list', '', '', 'Excel with start and termination dates', '', 'ISO 27001 A.6.5; NIST CSF PR.AA-05; SOC 2 CC6.2; COBIT DSS05.04; COSO P11'],
  ['User access review evidence', '', '', 'Signed reviews with exceptions resolved', '', 'ISO 27001 A.5.18; NIST CSF PR.AA-05; SOC 2 CC6.2, CC6.3; COBIT DSS06.03; COSO P11, P16'],
  ['Change management log', '', '', 'System export with approvals', '', 'ISO 27001 A.8.32; NIST CSF PR.PS-01; SOC 2 CC8.1; COBIT BAI06.01; COSO P11'],
  ['Backup and restore test evidence', '', '', 'Job logs and restore test results', '', 'ISO 27001 A.8.13; NIST CSF PR.DS-11; SOC 2 A1.2, A1.3; COBIT DSS04.07; COSO P11'],
  ['Prior-year findings and remediation status', '', '', 'Finding register with closure evidence', '', 'ISO 27001 clause 10.2; NIST CSF ID.IM-01; SOC 2 CC4.2; COBIT MEA02.04; COSO P17'],
  ['Related party listing', '', '', 'Signed by management', '', 'COSO P13'],
];

export const AI_REGISTER_TEMPLATE = [
  ['Use case', 'Business owner', 'System or model', 'Data used', 'Personal information involved (Y/N)', 'Risk rating', 'Human oversight', 'Approved by', 'Next review date'],
  ['Example: drafting customer emails', '', '', '', '', '', 'Staff member reviews before sending', '', ''],
  [],
  ['Framework references: ISO/IEC 42001:2023 clause 6.1.4 and Annex A.3, A.5, A.9; NIST AI RMF GOVERN 1.6'],
];
