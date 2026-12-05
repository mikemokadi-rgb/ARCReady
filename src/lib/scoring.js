export function calcAccessReview(v) {
  const reviewHours = (v.apps * v.users * v.layers * v.reviews * v.minutes) / 60;
  const prepHours = v.apps * v.layers * v.reviews * v.prep;
  const totalHours = reviewHours + prepHours;
  return { reviewHours, prepHours, totalHours, totalCost: totalHours * v.rate };
}

export function scoreRepeatFindings(answers) {
  const score = answers.filter((a) => a === 'yes').length;
  if (score >= 7) return { score, band: 'Operated', text: 'Your controls are being run between audits. Focus on keeping the evidence of operation complete for the whole period.', next: { label: 'Try the evidence check', to: '/tools/evidence-check' } };
  if (score >= 4) return { score, band: 'Partly operated', text: 'Some controls run, but the review layer has gaps. These gaps are usually where repeat findings come from.', next: { label: 'See Operate Access', to: '/pricing' } };
  return { score, band: 'Certified, not operated', text: 'Your controls exist on paper but nobody runs them between audits. Expect the same findings to come back until the review layer is built.', next: { label: 'See Operate All', to: '/pricing' } };
}

