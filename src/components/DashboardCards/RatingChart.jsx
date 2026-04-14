import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export const RatingChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-500">No rating history</div>;
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const contest = payload[0].payload;
      return (
        <div className="bg-[#0f0f0f] border border-[#1e1e1e] p-3 rounded-lg shadow-xl shrink-0 max-w-xs">
          <p className="text-gray-300 text-xs mb-1 mb-2 font-mono">{contest.date}</p>
          <p className="text-[#3b82f6] font-semibold text-sm leading-tight mb-2 truncate">
            {contest.contestName}
          </p>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Rating:</span>
            <span className="font-mono text-white flex items-center gap-2">
              {contest.oldRating} → {contest.newRating}
              <span className={contest.newRating >= contest.oldRating ? 'text-green-500' : 'text-red-500'}>
                ({contest.newRating >= contest.oldRating ? '+' : ''}{contest.newRating - contest.oldRating})
              </span>
            </span>
          </div>
          <div className="flex justify-between items-center text-sm mt-1">
            <span className="text-gray-400">Rank:</span>
            <span className="font-mono text-gray-200">{contest.rank}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const domainMin = Math.max(0, Math.min(...data.map(d => d.newRating)) - 100);
  const domainMax = Math.max(...data.map(d => d.newRating)) + 100;

  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6 h-[400px] flex flex-col">
      <h2 className="text-lg font-semibold mb-6 text-gray-200">Rating Progression</h2>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#6b7280', fontSize: 12, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={false}
              minTickGap={50}
            />
            <YAxis 
              domain={[domainMin, domainMax]} 
              tick={{ fill: '#6b7280', fontSize: 12, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Ranks background lines */}
            <ReferenceLine y={1200} stroke="#1e1e1e" strokeDasharray="3 3" />
            <ReferenceLine y={1400} stroke="#1e1e1e" strokeDasharray="3 3" />
            <ReferenceLine y={1600} stroke="#1e1e1e" strokeDasharray="3 3" />
            <ReferenceLine y={1900} stroke="#1e1e1e" strokeDasharray="3 3" />
            <ReferenceLine y={2100} stroke="#1e1e1e" strokeDasharray="3 3" />
            <ReferenceLine y={2400} stroke="#1e1e1e" strokeDasharray="3 3" />

            <Line 
              type="monotone" 
              dataKey="newRating" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ r: 2, fill: '#111111', stroke: '#3b82f6', strokeWidth: 1 }}
              activeDot={{ r: 5, fill: '#3b82f6', stroke: '#0f0f0f', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
