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
  ['Item', 'Owner', 'Due', 'Format the auditor needs', 'Status'],
  ['Trial balance and general ledger', '', '', 'System export with run date', ''],
  ['Bank reconciliations at year-end', '', '', 'Signed, agreed to bank statements', ''],
  ['Fixed asset register', '', '', 'Excel, agreed to the trial balance', ''],
  ['Debtors age analysis', '', '', 'System report with run date', ''],
  ['Creditors age analysis', '', '', 'System report with run date', ''],
  ['Inventory count results', '', '', 'Signed count sheets and summary', ''],
  ['Payroll reconciliation', '', '', 'Payroll to general ledger reconciliation', ''],
  ['Leave pay and bonus provisions', '', '', 'Calculation with source data', ''],
  ['Contracts and lease agreements', '', '', 'Signed copies', ''],
  ['Board and committee minutes', '', '', 'Signed minutes for the period', ''],
  ['Tax computations and returns', '', '', 'Submitted returns and assessments', ''],
  ['Revenue cut-off listing', '', '', 'Transactions either side of year-end', ''],
  ['ERP user listing with roles and last logon', '', '', 'System-generated, timestamped, completeness evidence', ''],
  ['Privileged user listing', '', '', 'System-generated, timestamped', ''],
  ['HR joiners and leavers list', '', '', 'Excel with start and termination dates', ''],
  ['User access review evidence', '', '', 'Signed reviews with exceptions resolved', ''],
  ['Change management log', '', '', 'System export with approvals', ''],
  ['Backup and restore test evidence', '', '', 'Job logs and restore test results', ''],
  ['Prior-year findings and remediation status', '', '', 'Finding register with closure evidence', ''],
  ['Related party listing', '', '', 'Signed by management', ''],
];

export const AI_REGISTER_TEMPLATE = [
  ['Use case', 'Business owner', 'System or model', 'Data used', 'Personal information involved (Y/N)', 'Risk rating', 'Human oversight', 'Approved by', 'Next review date'],
  ['Example: drafting customer emails', '', '', '', '', '', 'Staff member reviews before sending', '', ''],
];
