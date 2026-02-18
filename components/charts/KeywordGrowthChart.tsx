
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { KeywordData } from '../../types';

interface KeywordGrowthChartProps {
  data: KeywordData[];
}

const KeywordGrowthChart: React.FC<KeywordGrowthChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" width={150} fontSize={12} />
          <Tooltip 
            formatter={(value) => `${new Intl.NumberFormat('en-IN').format(value as number)} searches/month`}
            cursor={{fill: 'rgba(245, 158, 11, 0.1)'}} 
          />
          <Legend />
          <Bar dataKey="volume" name="Monthly Search Volume" fill="#f59e0b" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default KeywordGrowthChart;
