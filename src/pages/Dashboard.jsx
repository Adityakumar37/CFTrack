import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useCodeforcesData } from '../hooks/useCodeforcesData';

import { SearchForm } from '../components/SearchForm';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ProfileCard } from '../components/DashboardCards/ProfileCard';
import { StatsGrid } from '../components/DashboardCards/StatsGrid';
import { TagChart } from '../components/DashboardCards/TagChart';
import { RatingChart } from '../components/DashboardCards/RatingChart';
import { RecentSubmissions } from '../components/DashboardCards/RecentSubmissions';

export const Dashboard = () => {
  const { handle } = useParams();
  const { userInfo, selectedRatingData, processedStats, loading, error } = useCodeforcesData(handle);

  return (
    <div className="min-h-screen bg-bg-base p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-in opacity-0">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-[#1e1e1e]">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Home</span>
          </Link>
          <div className="w-full md:w-auto md:min-w-[300px]">
            <SearchForm initialValue={handle} />
          </div>
        </header>

        {/* Status / Loading / Error Handling */}
        {loading && <SkeletonLoader />}
        
        {error && !loading && (
          <div className="flex flex-col items-center justify-center p-12 bg-[#111111] border border-[#1e1e1e] rounded-xl text-center">
            <AlertCircle size={48} className="text-red-500 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Error Loading Profile</h2>
            <p className="text-gray-400">{error}</p>
          </div>
        )}

        {/* Dashboard Content */}
        {!loading && !error && userInfo && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <ProfileCard userInfo={userInfo} />
              </div>
              <div className="lg:col-span-2">
                <StatsGrid 
                  userInfo={userInfo} 
                  processedStats={processedStats} 
                  ratingHist={selectedRatingData}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RatingChart data={selectedRatingData} />
              <TagChart data={processedStats?.tagsData} />
            </div>

            <div>
              <RecentSubmissions submissions={processedStats?.recentSubmissions} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
