import { useEffect } from 'react';

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', description);
  }, [title, description]);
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
