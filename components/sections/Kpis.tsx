
import React from 'react';
import Card, { CardHighlight } from '../Card';
import { KPI_DATA } from '../../constants';
import KpiChart from '../charts/KpiChart';

const Kpis: React.FC = () => {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          KPIs, Customer Acquisition & Retention Metrics
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          Measuring success with clear, actionable metrics to ensure a strong return on investment.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
          <CardHighlight>
            <h3 className="font-bold text-lg mb-2">Customer Acquisition Cost (CAC)</h3>
            <p><strong>Estimated Initial CAC:</strong> ₹1,000–₹1,200</p>
            <p><strong>Break-even Timeline:</strong> 6 months (achieved through repeat purchases)</p>
          </CardHighlight>
          <CardHighlight>
            <h3 className="font-bold text-lg mb-2">Customer Lifetime Value (LTV)</h3>
            <p>Expected higher value from repeat customers due to subscription models, with an estimated AOV of ₹600-₹1,000 over multiple cycles.</p>
          </CardHighlight>
          <Card>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Metric</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {KPI_DATA.map((kpi) => (
                    <tr key={kpi.name}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{kpi.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{kpi.target.toLocaleString()}{kpi.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <Card title="Key Performance Indicator Targets">
          <p className="text-gray-600 mb-4">Visualizing our primary goals for the initial campaign phase.</p>
          <KpiChart data={KPI_DATA} />
        </Card>
      </div>
    </section>
  );
};

export default Kpis;
