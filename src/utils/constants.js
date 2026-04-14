export const RANK_COLORS = {
  unrated: 'var(--color-rank-unrated)',
  newbie: 'var(--color-rank-newbie)',
  pupil: 'var(--color-rank-pupil)',
  specialist: 'var(--color-rank-specialist)',
  expert: 'var(--color-rank-expert)',
  'candidate master': 'var(--color-rank-candidate)',
  master: 'var(--color-rank-master)',
  'international master': 'var(--color-rank-master)',
  grandmaster: 'var(--color-rank-grandmaster)',
  'international grandmaster': 'var(--color-rank-grandmaster)',
  'legendary grandmaster': 'var(--color-rank-grandmaster)'
};

export const getRankColor = (rank) => {
  if (!rank) return RANK_COLORS.unrated;
  return RANK_COLORS[rank.toLowerCase()] || RANK_COLORS.unrated;
};
