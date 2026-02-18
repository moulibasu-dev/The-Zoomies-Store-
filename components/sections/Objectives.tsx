
import React from 'react';
import Card from '../Card';
import { OBJECTIVES_DATA } from '../../constants';
import { CheckCircle2, ListChecks } from 'lucide-react';

const Objectives: React.FC = () => {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Core Objectives: A Deep Dive
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          Setting the foundation for Zoomies Store’s digital marketing strategy to build a sustainable customer acquisition and retention model.
        </p>
      </div>
      <div className="space-y-8">
        {OBJECTIVES_DATA.map((obj, index) => (
          <Card key={obj.id} className="transform hover:-translate-y-1 transition-transform">
            <div className="grid md:grid-cols-12 gap-6">
              <div className="md:col-span-1 flex justify-center md:justify-start items-start pt-1">
                 <div className="bg-indigo-100 text-indigo-600 font-bold text-xl rounded-full h-12 w-12 flex items-center justify-center">
                    {obj.id}
                 </div>
              </div>
              <div className="md:col-span-11">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{obj.title}</h3>
                <p className="font-semibold text-indigo-700 bg-indigo-50 p-3 rounded-md mb-4">{obj.goal}</p>
                <p className="text-gray-600 mb-6">{obj.importance}</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-gray-700 mb-3 flex items-center"><CheckCircle2 className="h-5 w-5 mr-2 text-green-500" /> How to Achieve:</h4>
                        <ul className="space-y-2 text-gray-600">
                            {obj.howTo.map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <span className="text-green-500 mr-2 mt-1">&#10003;</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                     <div>
                        <h4 className="font-semibold text-gray-700 mb-3 flex items-center"><ListChecks className="h-5 w-5 mr-2 text-blue-500" /> {obj.metrics.title}:</h4>
                        <ul className="space-y-2 text-gray-600">
                           {obj.metrics.items.map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">&#9679;</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Objectives;