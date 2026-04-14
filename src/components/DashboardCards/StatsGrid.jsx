import { Trophy, Activity, Hash, ArrowUpCircle } from 'lucide-react';

export const StatsGrid = ({ userInfo, processedStats, ratingHist }) => {
  const stats = [
    {
      label: 'Total Solved',
      value: processedStats?.totalSolved?.toLocaleString() || 0,
      icon: <Hash size={18} className="text-[#3b82f6]" />,
      mono: true
    },
    {
      label: 'Contests',
      value: ratingHist?.length || 0,
      icon: <Activity size={18} className="text-green-500" />,
      mono: true
    },
    {
      label: 'Highest Rating',
      value: userInfo?.maxRating || 0,
      icon: <ArrowUpCircle size={18} className="text-orange-500" />,
      mono: true
    },
    {
      label: 'Best Rank',
      value: userInfo?.maxRank ? userInfo.maxRank.replace(/(^\w|\s\w)/g, m => m.toUpperCase()) : 'Unrated',
      icon: <Trophy size={18} className="text-yellow-500" />,
      mono: false
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
      {stats.map((stat, i) => (
        <div key={i} className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3 text-gray-400 text-sm font-medium">
            {stat.icon}
            <span>{stat.label}</span>
          </div>
          <div className={`text-2xl text-gray-100 ${stat.mono ? 'font-mono' : 'font-sans font-bold'}`}>
            {stat.value}
          </div>
        </div>
      ))}
    </div>
  );
};
