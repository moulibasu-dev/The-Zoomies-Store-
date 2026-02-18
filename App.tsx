
import React, { useState } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import Objectives from './components/sections/Objectives';
import CompetitorAnalysis from './components/sections/CompetitorAnalysis';
import CustomerProfiles from './components/sections/CustomerProfiles';
import Strategy from './components/sections/Strategy';
import CaseStudies from './components/sections/CaseStudies';
import { TABS } from './constants';
import type { Tab } from './types';
import { Target, BarChart3, Users, Rocket, BookOpen } from 'lucide-react';

const ICONS: { [key: string]: React.ElementType } = {
  Objectives: Target,
  'Competitor Analysis': BarChart3,
  'Customer Profiles': Users,
  '4-Pillar Strategy': Rocket,
  'Case Studies': BookOpen,
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(TABS[0]);

  const renderContent = () => {
    switch (activeTab.id) {
      case 'objectives':
        return <Objectives />;
      case 'competitor-analysis':
        return <CompetitorAnalysis />;
      case 'customer-profiles':
        return <CustomerProfiles />;
      case 'strategy':
        return <Strategy />;
      case 'case-studies':
        return <CaseStudies />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <Tabs
            tabs={TABS}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            icons={ICONS}
          />
          <div className="p-6 sm:p-10">
            {renderContent()}
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Digital Marketing Proposal for The Zoomies Store</p>
      </footer>
    </div>
  );
};

export default App;
