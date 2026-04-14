import { useState, useEffect } from 'react';
import { processCodeforcesData } from '../utils/processData';

export const useCodeforcesData = (handle) => {
  const [userInfo, setUserInfo] = useState(null);
  const [ratingHist, setRatingHist] = useState([]);
  const [processedStats, setProcessedStats] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!handle) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setUserInfo(null);
      setRatingHist([]);
      setProcessedStats(null);

      try {
        const [infoRes, ratingRes, statusRes] = await Promise.all([
          fetch(`https://codeforces.com/api/user.info?handles=${handle}`),
          fetch(`https://codeforces.com/api/user.rating?handle=${handle}`),
          fetch(`https://codeforces.com/api/user.status?handle=${handle}`)
        ]);

        const infoData = await infoRes.json();
        const ratingData = await ratingRes.json();
        const statusData = await statusRes.json();

        if (infoData.status !== 'OK') {
          throw new Error(infoData.comment || 'User not found');
        }

        setUserInfo(infoData.result[0]);
        
        if (ratingData.status === 'OK') {
          // Add extra properties for charting
          const formattedRatings = ratingData.result.map(r => ({
            ...r,
            date: new Date(r.ratingUpdateTimeSeconds * 1000).toLocaleDateString()
          }));
          setRatingHist(formattedRatings);
        }

        if (statusData.status === 'OK') {
          setProcessedStats(processCodeforcesData(statusData.result));
        }

      } catch (err) {
        setError(err.message === 'User not found' ? 'User not found' : 'Failed to fetch user data. Please try again.');
        console.error("Fetch Error: ", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [handle]);

  return { userInfo, selectedRatingData: ratingHist, processedStats, loading, error };
};
