export const processCodeforcesData = (submissions) => {
  // Filter for accepted submissions
  const accepted = submissions.filter(sub => sub.verdict === 'OK');

  // Deduplicate by contestId + index
  const uniqueSolved = new Map();
  accepted.forEach(sub => {
    const key = `${sub.problem.contestId}-${sub.problem.index}`;
    if (!uniqueSolved.has(key)) {
      uniqueSolved.set(key, sub);
    }
  });

  const uniqueSolvedList = Array.from(uniqueSolved.values());

  // Count tags
  const tagCounts = {};
  uniqueSolvedList.forEach(sub => {
    if (sub.problem.tags) {
      sub.problem.tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    }
  });

  // Calculate tag chart data
  const tagsData = Object.entries(tagCounts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count);

  return {
    totalSolved: uniqueSolvedList.length,
    tagsData,
    recentSubmissions: accepted.slice(0, 10).map(sub => ({
      id: sub.id,
      contestId: sub.problem.contestId,
      index: sub.problem.index,
      name: sub.problem.name,
      rating: sub.problem.rating || 'Unrated',
      tags: sub.problem.tags || [],
      time: sub.creationTimeSeconds * 1000,
    }))
  };
};
