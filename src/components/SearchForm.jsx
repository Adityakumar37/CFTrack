import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export const SearchForm = ({ initialValue = '' }) => {
  const [handle, setHandle] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (handle.trim()) {
      navigate(`/user/${handle.trim()}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto">
      <input
        type="text"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
        placeholder="Enter Codeforces handle..."
        className="w-full bg-[#111111] border border-[#1e1e1e] rounded-lg py-3 px-12 text-gray-200 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-colors font-mono placeholder:font-sans"
      />
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
        <Search size={20} />
      </div>
      <button 
        type="submit" 
        disabled={!handle.trim()}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#3b82f6] hover:bg-blue-600 text-white p-1.5 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Search size={16} />
      </button>
    </form>
  );
};
