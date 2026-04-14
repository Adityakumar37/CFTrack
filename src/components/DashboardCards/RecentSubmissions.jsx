import { ExternalLink } from 'lucide-react';

export const RecentSubmissions = ({ submissions }) => {
  if (!submissions || submissions.length === 0) {
    return (
      <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Recent Accepted</h2>
        <div className="text-gray-500 py-8 text-center">No recent submissions found</div>
      </div>
    );
  }

  const formatDifficultyColor = (rating) => {
    if (rating === 'Unrated') return 'text-gray-500 border-gray-800';
    if (rating < 1200) return 'text-[#808080] border-[#808080]/30 bg-[#808080]/10';
    if (rating < 1400) return 'text-[#008000] border-[#008000]/30 bg-[#008000]/10';
    if (rating < 1600) return 'text-[#03a89e] border-[#03a89e]/30 bg-[#03a89e]/10';
    if (rating < 1900) return 'text-[#0000ff] border-[#0000ff]/30 bg-[#0000ff]/10';
    if (rating < 2100) return 'text-[#a000a0] border-[#a000a0]/30 bg-[#a000a0]/10';
    if (rating < 2400) return 'text-[#ff8c00] border-[#ff8c00]/30 bg-[#ff8c00]/10';
    return 'text-[#ff0000] border-[#ff0000]/30 bg-[#ff0000]/10';
  };

  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">Recent Accepted</h2>
      <div className="space-y-3">
        {submissions.map((sub) => (
          <a 
            key={sub.id}
            href={`https://codeforces.com/contest/${sub.contestId}/problem/${sub.index}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-[#0f0f0f] border border-[#1e1e1e] hover:border-[#3b82f6]/50 rounded-lg p-4 transition-all"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-gray-400 text-xs">
                    {sub.contestId}{sub.index}
                  </span>
                  <h3 className="font-medium text-gray-200 truncate group-hover:text-[#3b82f6] transition-colors">
                    {sub.name}
                  </h3>
                  <ExternalLink size={14} className="text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sub.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded border border-[#1e1e1e] text-gray-400 bg-[#111111]">
                      {tag}
                    </span>
                  ))}
                  {sub.tags.length > 4 && (
                    <span className="text-[10px] px-2 py-0.5 rounded text-gray-500">
                      +{sub.tags.length - 4} more
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2">
                <span className={`text-xs px-2 py-1 rounded border font-mono ${formatDifficultyColor(sub.rating)}`}>
                  {sub.rating !== 'Unrated' ? '*' : ''}{sub.rating}
                </span>
                <span className="text-xs text-gray-600 font-mono">
                  {new Date(sub.time).toLocaleDateString()}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
