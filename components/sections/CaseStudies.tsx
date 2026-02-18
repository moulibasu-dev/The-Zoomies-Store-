
import React from 'react';
import Card, { CardHighlight } from '../Card';
import { BrainCircuit, BookCopy } from 'lucide-react';

const CaseStudies: React.FC = () => {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Case Studies: Leveraging Industry Learnings
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          Applying successful strategies from innovative and established brands in the pet care space.
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <div className="flex items-center mb-4">
             <BookCopy className="h-10 w-10 text-amber-500 mr-4" />
             <div>
                <h3 className="text-2xl font-bold">Celagenex Dog Longevity GTM</h3>
                <p className="text-gray-500">A Case Study in Market Creation</p>
             </div>
          </div>
          <p className="mb-4 text-gray-600">Celagenex aimed to educate pet parents about extending their pets’ health span, using education, community engagement, and veterinary endorsements to build trust.</p>
          <CardHighlight>
            <h4 className="font-semibold mb-2 flex items-center"><BrainCircuit className="h-5 w-5 mr-2" /> Key Takeaways for Zoomies:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm">
                <li><strong>Educational Content is King:</strong> Replicate Celagenex's success by educating parents on high-protein diets, backed by science and vet endorsements.</li>
                <li><strong>Emotional Brand Storytelling:</strong> Develop content showing how Zoomies improves pets' energy and long-term health. Hook: "Give your pet not just more years, but better years."</li>
                <li><strong>Influencer & KOL Strategy:</strong> Partner with petfluencers and vets for Instagram Lives or YouTube Q&As to build credibility.</li>
                <li><strong>Community Building:</strong> Create a 'Zoomies Pet Parent Community' on WhatsApp for exclusive content and expert access.</li>
            </ul>
          </CardHighlight>
        </Card>

        <Card>
          <div className="flex items-center mb-4">
             <BookCopy className="h-10 w-10 text-amber-500 mr-4" />
             <div>
                <h3 className="text-2xl font-bold">Heads Up For Tails (HUFT)</h3>
                <p className="text-gray-500">A Case Study in Brand Positioning</p>
             </div>
          </div>
          <p className="mb-4 text-gray-600">HUFT, a leading premium pet care brand in India, focuses on a premium lifestyle narrative, emotional appeal, and deep community connection.</p>
          <CardHighlight>
            <h4 className="font-semibold mb-2 flex items-center"><BrainCircuit className="h-5 w-5 mr-2" /> Key Takeaways for Zoomies:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li><strong>Branding as a Lifestyle:</strong> Position Zoomies as a premium brand with a nutritional science and health-first approach to tap into health-conscious pet owners.</li>
              <li><strong>Leverage User-Generated Content:</strong> Use UGC, Reels, and stories to highlight real-life health improvements in pets using Zoomies.</li>
              <li><strong>Micro-Influencer Focus:</strong> Collaborate with nano and micro-influencers for genuine reviews and before-and-after transformations.</li>
              <li><strong>E-commerce Optimization:</strong> Build a high-converting website with strong product storytelling and use retargeting for cart abandonment.</li>
            </ul>
          </CardHighlight>
        </Card>
      </div>
    </section>
  );
};

export default CaseStudies;
