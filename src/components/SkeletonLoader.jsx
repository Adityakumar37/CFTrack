export const SkeletonLoader = () => {
  return (
    <div className="animate-pulse space-y-6">
      {/* Profile Card & Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6 h-[200px]">
          <div className="w-20 h-20 bg-gray-800 rounded-full mb-4"></div>
          <div className="h-6 bg-gray-800 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-800 rounded w-1/3"></div>
        </div>
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6">
              <div className="h-4 bg-gray-800 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-800 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Charts placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6 h-[350px]">
          <div className="h-4 bg-gray-800 rounded w-1/3 mb-6"></div>
          <div className="h-[250px] bg-gray-800/30 rounded w-full"></div>
        </div>
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6 h-[350px]">
          <div className="h-4 bg-gray-800 rounded w-1/3 mb-6"></div>
          <div className="h-[250px] bg-gray-800/30 rounded w-full"></div>
        </div>
      </div>
    </div>
  );
};
