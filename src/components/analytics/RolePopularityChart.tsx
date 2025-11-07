import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import type { RolePopularity } from '../../services/analytics.service';

interface RolePopularityChartProps {
  data: RolePopularity[];
}

const COLORS = ['#F44336', '#1565C0', '#FFB74D', '#F06263', '#4CAF50'];

export function RolePopularityChart({ data }: RolePopularityChartProps) {
  const chartData = data.map(role => ({
    name: role.roleName,
    students: role.count,
    percentage: role.percentage,
  }));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold mb-4">Role Popularity</h3>
      <p className="text-sm text-gray-600 mb-4">
        Distribution of target roles among students
      </p>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={100}
            style={{ fontSize: '12px' }}
          />
          <YAxis label={{ value: 'Number of Students', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
                    <p className="font-semibold">{payload[0].payload.name}</p>
                    <p className="text-sm">Students: {payload[0].value}</p>
                    <p className="text-sm">Percentage: {payload[0].payload.percentage}%</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Bar dataKey="students" name="Students" radius={[8, 8, 0, 0]}>
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
        {data.map((role, index) => (
          <div key={role.role} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-xs text-gray-600">
              {role.roleName}: {role.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
