import { getRankColor } from '../../utils/constants';

export const ProfileCard = ({ userInfo }) => {
  if (!userInfo) return null;
  
  const rankColor = getRankColor(userInfo.rank);
  const maxRankColor = getRankColor(userInfo.maxRank);

  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 h-full">
      <img 
        src={userInfo.titlePhoto || userInfo.avatar} 
        alt={`${userInfo.handle}'s avatar`}
        className="w-24 h-24 rounded-full border-2 object-cover object-center"
        style={{ borderColor: rankColor }}
      />
      <div className="flex-1 text-center sm:text-left">
        <h1 
          className="text-2xl font-bold font-sans mb-1"
          style={{ color: rankColor }}
        >
          {userInfo.handle}
        </h1>
        <p className="text-gray-400 capitalize mb-4 text-sm font-medium">
          {userInfo.rank || 'Unrated'}
        </p>
        
        <div className="space-y-1 text-sm">
          <div className="flex justify-between items-center sm:justify-start sm:gap-4">
            <span className="text-gray-500">Rating:</span>
            <span className="font-mono text-gray-200">
              {userInfo.rating || 0} (max: <span style={{color: maxRankColor}}>{userInfo.maxRating || 0}</span>)
            </span>
          </div>
          {userInfo.country && (
            <div className="flex justify-between items-center sm:justify-start sm:gap-4">
              <span className="text-gray-500">Country:</span>
              <span className="text-gray-200">{userInfo.country}</span>
            </div>
          )}
          <div className="flex justify-between items-center sm:justify-start sm:gap-4">
            <span className="text-gray-500">Friends:</span>
            <span className="text-gray-200">{userInfo.friendOfCount?.toLocaleString() || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
