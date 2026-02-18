
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { KpiData } from '../../types';

interface KpiChartProps {
  data: KpiData[];
}

const KpiChart: React.FC<KpiChartProps> = ({ data }) => {
  const formattedData = data.map(item => ({
      name: item.name,
      Target: item.target
  }));

  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <BarChart
          data={formattedData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-15} textAnchor="end" height={60} interval={0} fontSize={12} />
          <YAxis />
          <Tooltip 
            formatter={(value) => new Intl.NumberFormat('en-IN').format(value as number)}
            cursor={{fill: 'rgba(245, 158, 11, 0.1)'}} 
           />
          <Legend />
          <Bar dataKey="Target" fill="#f59e0b" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default KpiChart;
