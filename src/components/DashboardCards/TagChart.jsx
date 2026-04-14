import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const TagChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-500">No tag data available</div>;
  }

  // Show top 15 tags to keep it clean
  const displayData = data.slice(0, 15);

  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-xl p-6 h-[400px] flex flex-col">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">Topics Breakdown</h2>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={displayData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <XAxis type="number" hide />
            <YAxis 
              type="category" 
              dataKey="topic" 
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              width={100}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#1e1e1e' }}
              contentStyle={{ backgroundColor: '#0f0f0f', borderColor: '#1e1e1e', borderRadius: '8px', color: '#f3f4f6' }}
              itemStyle={{ color: '#3b82f6', fontWeight: 500 }}
              labelStyle={{ display: 'none' }}
              formatter={(value, name, props) => [value, props.payload.topic]}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={16}>
              {displayData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="#3b82f6" fillOpacity={0.8 + (index * 0.01)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
