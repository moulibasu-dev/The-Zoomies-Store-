
import React from 'react';
import Card, { CardHighlight } from '../Card';
import { PERSONA_DATA } from '../../constants';
import { User, MapPin, Briefcase, Heart, MessageSquare, Route } from 'lucide-react';
import PersonaDistributionChart from '../charts/PersonaDistributionChart';

const CustomerProfiles: React.FC = () => {
  return (
    <section className="space-y-12">
      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Ideal Customer Profile (ICP) Mapping
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Detailed personas and pain points of pet parents who prioritize health and wellness for their pets.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {PERSONA_DATA.map((persona) => (
            <Card key={persona.name}>
              <div className="text-center mb-6">
                <User className="mx-auto h-16 w-16 text-indigo-500 bg-indigo-100 rounded-full p-3"/>
                <h3 className="text-2xl font-bold mt-4">{persona.name}</h3>
              </div>

              <div className="space-y-4 mb-6 text-sm text-gray-700">
                  {Object.entries(persona.demographics).map(([key, value]) => (
                      <div key={key} className="flex items-start">
                          <p className="w-1/3 font-semibold text-gray-500">{key}</p>
                          <p className="w-2/3 text-gray-800">{value}</p>
                      </div>
                  ))}
              </div>

              <div className="mb-6">
                  <h4 className="font-semibold mb-2 flex items-center"><Heart className="h-5 w-5 mr-2 text-red-500" /> Pain Points</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {persona.painPoints.map((point, i) => <li key={i}>{point}</li>)}
                  </ul>
              </div>
              
               <div className="mb-6">
                  <h4 className="font-semibold mb-2 flex items-center"><Route className="h-5 w-5 mr-2 text-blue-500" /> Customer Journey</h4>
                  <ul className="list-none space-y-2 text-gray-600">
                      {persona.journey.map((step, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-500 font-bold mr-2">&#8227;</span>
                          {step}
                        </li>
                      ))}
                  </ul>
              </div>

              <CardHighlight>
                  <h4 className="font-semibold mb-2 flex items-center"><MessageSquare className="h-5 w-5 mr-2" /> Key Messaging</h4>
                  <div className="space-y-1">
                      {persona.messaging.map((msg, i) => <p key={i} className="italic">"{msg}"</p>)}
                  </div>
              </CardHighlight>

            </Card>
          ))}
        </div>
      </div>

      <Card title="Target Audience Distribution">
        <p className="text-gray-600 mb-4 text-center">Estimated breakdown of our Ideal Customer Profiles.</p>
        <PersonaDistributionChart />
      </Card>
    </section>
  );
};

export default CustomerProfiles;