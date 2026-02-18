
import React from 'react';
import Card, { CardHighlight } from '../Card';
import { Lightbulb, Rocket, Target, Zap, BarChart3, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface RatingCellProps {
  text: string;
  rating: 'strength' | 'weakness' | 'neutral';
}

const RatingCell: React.FC<RatingCellProps> = ({ text, rating }) => {
  const ratingMap = {
    strength: { icon: TrendingUp, color: 'text-green-600', bgColor: 'bg-green-100', label: 'Strength' },
    weakness: { icon: TrendingDown, color: 'text-red-600', bgColor: 'bg-red-100', label: 'Weakness' },
    neutral: { icon: Minus, color: 'text-gray-600', bgColor: 'bg-gray-100', label: 'Neutral' },
  };

  const { icon: Icon, color, bgColor, label } = ratingMap[rating];

  return (
    <div className="flex flex-col h-full justify-between">
      <p>{text}</p>
      <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-dashed border-gray-200">
        <span className={`p-1 rounded-full ${bgColor}`}>
          <Icon className={`h-4 w-4 ${color}`} />
        </span>
        <span className={`text-xs font-semibold ${color}`}>
          {label}
        </span>
      </div>
    </div>
  );
};


const CompetitorAnalysis: React.FC = () => {
  const learningMap = [
    {
      learning: "Smylo shows D2C + blog can build consideration.",
      action: "Build SEO hubs: “High Protein Cat Food”, “Indoor Cat Nutrition”, “Wet vs Dry”, “Kitten High Protein”, “Real Meat Benefits” with internal links to PDPs."
    },
    {
      learning: "Purina’s hub structure shows category discovery matters.",
      action: "Create category + use-case landing pages (Indoor Cats, Picky Eaters, Coat Health, Digestion) to drive SEO + conversion."
    },
    {
      learning: "Royal Canin’s finder proves guided choice increases confidence.",
      action: "Launch “Find the right food for your cat” quiz → output product + feeding plan + WhatsApp nurture flow."
    },
    {
      learning: "Community hooks improve retention and repeat purchase.",
      action: "Build WhatsApp flows: onboarding, transition plan, reorder reminders, subscription prompts, review capture."
    }
  ];
  
  const benchmarkData = [
    {
        dim: 'Positioning (owned media)',
        smylo: { text: 'Promotes “natural cat food”, fresh ingredients; strong D2C storytelling with trust cues like “As Seen on Shark Tank.”', rating: 'strength' as const },
        purina: { text: 'Positions as a global pet nutrition brand; the India cat food hub is structured as a category gateway for cat food discovery.', rating: 'neutral' as const },
        royal: { text: 'Positions around “tailored/precise nutrition” and “find the right food” type journeys driven by pet needs.', rating: 'strength' as const }
    },
    {
        dim: 'Product discovery & taxonomy',
        smylo: { text: 'Clear category navigation (Adult/Kitten/Broths/Trial Box etc.) and bundle-led browsing for easier entry.', rating: 'strength' as const },
        purina: { text: 'Cat food content is organized via the hub at /food/cat, acting as a discovery layer for formats/life stages.', rating: 'neutral' as const },
        royal: { text: 'Strong product taxonomy with a guided “finder” approach and structured product listing paths.', rating: 'strength' as const }
    },
    {
        dim: 'Education & SEO engine',
        smylo: { text: 'Maintains a content section (blogs/news) covering cat food guidance topics that support consideration-stage intent.', rating: 'neutral' as const },
        purina: { text: 'Global brand ecosystem typically supports advice/education; India hub acts as a gateway for exploration.', rating: 'neutral' as const },
        royal: { text: 'Builds consideration via guidance pages and tools like the pet food finder; content supports decision-making based on pet needs.', rating: 'strength' as const }
    },
    {
        dim: 'Trust signals on site',
        smylo: { text: 'Uses product ratings/reviews and benefit callouts across product browsing.', rating: 'strength' as const },
        purina: { text: 'Trust is anchored through brand stature and structured product portfolios; category hub supports guided choice.', rating: 'neutral' as const },
        royal: { text: 'Trust anchored via science-led approach and structured “advisor/help” pathways.', rating: 'strength' as const }
    },
    {
        dim: 'Conversion hooks',
        smylo: { text: 'Bundles/combos and trial-style entry points lower purchase hesitation.', rating: 'strength' as const },
        purina: { text: 'Hub-led browsing supports discovery and intent-building before purchase.', rating: 'neutral' as const },
        royal: { text: 'Finder-led product recommendation reduces confusion and increases confidence before purchase.', rating: 'strength' as const }
    },
    {
        dim: 'Community & retention hooks',
        smylo: { text: 'Dedicated “Community” approach with social + WhatsApp style joining signals and ongoing engagement.', rating: 'strength' as const },
        purina: { text: 'Runs brand communities/brand clubs in the portfolio ecosystem (e.g., Pro Plan Pet Club style programs).', rating: 'neutral' as const },
        royal: { text: 'Some markets run club-style engagement; India presence uses discovery tools and guidance as retention anchors.', rating: 'neutral' as const }
    },
    {
        dim: 'Social presence',
        smylo: { text: 'Instagram presence emphasizes UGC, product moments, and pet reactions; limited structured education at scale.', rating: 'neutral' as const },
        purina: { text: 'Global social ecosystem exists; content commonly mixes pet parenting tips, product stories, and brand campaigns.', rating: 'neutral' as const },
        royal: { text: 'India Instagram + YouTube presence supports education-forward storytelling (tips, pet guidance) and builds consideration.', rating: 'strength' as const }
    },
    {
        dim: 'Strength in SEO moat',
        smylo: { text: 'Blog + D2C structure helps capture mid-intent queries; UGC improves trust.', rating: 'neutral' as const },
        purina: { text: 'Brand authority + hub taxonomy supports broad category visibility and discovery.', rating: 'strength' as const },
        royal: { text: 'Strong structured taxonomy + guided recommendation journeys + science-led positioning support organic depth.', rating: 'strength' as const }
    },
    {
        dim: 'Likely weakness / white-space',
        smylo: { text: 'Less “science-led” structured education compared to vet-led brands; long-tail keyword ownership can be expanded.', rating: 'weakness' as const },
        purina: { text: 'Breadth creates room for niche brands to win on sharp differentiation (e.g., high-protein + real meat) and depth of education.', rating: 'weakness' as const },
        royal: { text: 'Premium/clinical positioning can feel complex for casual pet parents; approachable education in simpler language is a gap niche brands can exploit.', rating: 'weakness' as const }
    }
  ];

  return (
    <section className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Competitor Digital Presence Analysis (Deep Dive)
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          Benchmarking against key players to uncover strategic opportunities and define Zoomies' unique market position.
        </p>
      </div>

      {/* Benchmarking Chart */}
      <Card title="Comprehensive Competitor Benchmarking Chart">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider w-1/4">Dimension</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">Smylo</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">Purina (Cat Food Hub)</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">Royal Canin</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {benchmarkData.map((row, index) => (
                <tr key={row.dim} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-normal text-sm font-medium text-gray-800 align-top">{row.dim}</td>
                  <td className="px-6 py-4 whitespace-normal text-sm text-gray-700 align-top">
                    <RatingCell text={row.smylo.text} rating={row.smylo.rating} />
                  </td>
                  <td className="px-6 py-4 whitespace-normal text-sm text-gray-700 align-top">
                    <RatingCell text={row.purina.text} rating={row.purina.rating} />
                  </td>
                  <td className="px-6 py-4 whitespace-normal text-sm text-gray-700 align-top">
                    <RatingCell text={row.royal.text} rating={row.royal.rating} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Actionable Learning Map */}
      <Card title="Actionable Learning Map: What This Means for Zoomies">
          <div className="space-y-6">
              {learningMap.map((item, index) => (
                  <div key={index} className="grid md:grid-cols-2 gap-x-6 gap-y-2 p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="font-semibold text-gray-700 flex items-start">
                        <Lightbulb className="h-5 w-5 mr-2 mt-1 text-yellow-500 flex-shrink-0" />
                        <span><span className="font-bold text-gray-500">Learning:</span> {item.learning}</span>
                      </div>
                       <div className="font-medium text-green-800 bg-green-50 p-3 rounded-md flex items-start">
                        <Rocket className="h-5 w-5 mr-2 mt-1 text-green-500 flex-shrink-0" />
                         <span><span className="font-bold">Action:</span> {item.action}</span>
                      </div>
                  </div>
              ))}
          </div>
      </Card>
      
      {/* Ad Landscape */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Competitor Ad Landscape</h3>
        <div className="grid lg:grid-cols-2 gap-8">
            <Card title="A) Google Ads (Search + Display patterns)">
               <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 font-medium">Brand</th>
                                <th className="px-4 py-2 font-medium">Message Angle</th>
                                <th className="px-4 py-2 font-medium">Tactics</th>
                            </tr>
                        </thead>
                        <tbody>
                             <tr className="bg-white border-b">
                                <td className="px-4 py-2 font-medium text-gray-800">Purina</td>
                                <td className="px-4 py-2 text-gray-700">Mix of education-led (“cat training basics”) + product portfolio (“nutritious food”).</td>
                                <td className="px-4 py-2 text-gray-700">Uses non-food content to capture broad intent, then retargets.</td>
                            </tr>
                            <tr className="bg-gray-50 border-b">
                                <td className="px-4 py-2 font-medium text-gray-800">Royal Canin</td>
                                <td className="px-4 py-2 text-gray-700">Authority + development (“training your kitten”) + product trust.</td>
                                <td className="px-4 py-2 text-gray-700">Strong consideration capture via training pages + display ads.</td>
                            </tr>
                            <tr className="bg-white border-b">
                                <td className="px-4 py-2 font-medium text-gray-800">Smylo</td>
                                <td className="px-4 py-2 text-gray-700">“India’s first fresh cat food” + product combos.</td>
                                <td className="px-4 py-2 text-gray-700">Hard USP headline; multiple sitelinks for quick routing.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Card>
             <Card title="B) Meta Ads (FB/IG feed-style patterns)">
               <div className="overflow-x-auto">
                    <table className="min-w-full">
                         <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 font-medium">Brand</th>
                                <th className="px-4 py-2 font-medium">Primary Hook</th>
                                <th className="px-4 py-2 font-medium">Credibility Used</th>
                            </tr>
                        </thead>
                        <tbody>
                             <tr className="bg-white border-b">
                                <td className="px-4 py-2 font-medium text-gray-800">Royal Canin</td>
                                <td className="px-4 py-2 text-gray-700">Premium/quality framing via retailers.</td>
                                <td className="px-4 py-2 text-gray-700">Authenticity + same-day delivery.</td>
                            </tr>
                            <tr className="bg-gray-50 border-b">
                                <td className="px-4 py-2 font-medium text-gray-800">Purina (Felix)</td>
                                <td className="px-4 py-2 text-gray-700">“Quality you can trust” brand messaging.</td>
                                <td className="px-4 py-2 text-gray-700">Brand authority (“#1 cat food company”).</td>
                            </tr>
                            <tr className="bg-white border-b">
                                <td className="px-4 py-2 font-medium text-gray-800">Smylo</td>
                                <td className="px-4 py-2 text-gray-700">Low entry price (₹499) + “fresh food”.</td>
                                <td className="px-4 py-2 text-gray-700">“Trusted by vets”, “SharkTank” trust cues.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
      </div>

       {/* Creative Strategy Insights */}
       <Card title="Copy & Creative Strategy Insights">
         <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg">Insight 1: Competitors use “education” to expand the funnel</h4>
              <p className="text-gray-700 my-2">Purina & Royal Canin run ads for "cat training", not just "buy cat food". This brings pet parents in earlier before they've picked a brand, allowing for retargeting into product pages.</p>
              <CardHighlight>
                <strong>Zoomies Takeaway:</strong> Build Top-of-Funnel ads & content around “Cat nutrition basics”, “How much protein does a cat need?”, and retarget into “50% more protein + real meat” messaging.
              </CardHighlight>
            </div>
             <div>
              <h4 className="font-bold text-lg">Insight 2: Smylo is playing an aggressive direct-response playbook</h4>
              <p className="text-gray-700 my-2">Smylo’s Meta ads stack 4 conversion levers: low starter price, "no preservatives", social proof, and convenience (quick-commerce).</p>
              <CardHighlight>
                <strong>Zoomies Takeaway:</strong> Compete with a strong entry offer: a starter pack, a first-purchase bundle, or a subscribe & save discount to lower the barrier to entry.
              </CardHighlight>
            </div>
             <div>
              <h4 className="font-bold text-lg">Insight 3: Retailer-led trust is a big part of conversion</h4>
              <p className="text-gray-700 my-2">Royal Canin ads use retailer context (e.g., “authentic products”, delivery benefits) to remove purchase barriers like "authenticity + availability".</p>
              <CardHighlight>
                <strong>Zoomies Takeaway:</strong> Add trust blocks across ads & landing pages: “Secure checkout + fast shipping”, “Ingredients transparency”, “Reviews + UGC”, and “WhatsApp support”.
              </CardHighlight>
            </div>
             <div>
              <h4 className="font-bold text-lg">Insight 4: Competitors are routing traffic with sitelinks</h4>
              <p className="text-gray-700 my-2">Smylo’s search ads use multiple sitelinks (broths, adult food, starter box) to reduce friction and send users directly to what they need.</p>
              <CardHighlight>
                <strong>Zoomies Takeaway:</strong> Create 4-6 landing pages for specific needs: High-protein, Real meat, Indoor cats, Kitten nutrition, and Starter packs.
              </CardHighlight>
            </div>
         </div>
       </Card>

      {/* Counter Strategy */}
       <Card title="Counter-Strategy: What Zoomies Should Do Next">
         <div className="grid md:grid-cols-2 gap-8">
            <div>
                <h4 className="font-bold text-lg flex items-center mb-2"><Target className="h-5 w-5 mr-2 text-blue-500" /> Google Search: Keyword & Intent Mapping</h4>
                <p className="font-semibold text-gray-700">High-intent purchase keywords:</p>
                <ul className="list-disc list-inside text-gray-700 mb-4">
                    <li>“high protein cat food”</li>
                    <li>“real meat cat food”</li>
                    <li>“premium cat food India”</li>
                </ul>
                <p className="font-semibold text-gray-700">Consideration/education keywords:</p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>“cat food protein requirement”</li>
                    <li>“wet vs dry cat food”</li>
                    <li>“best food for kitten growth”</li>
                </ul>
            </div>
             <div>
                <h4 className="font-bold text-lg flex items-center mb-2"><Zap className="h-5 w-5 mr-2 text-purple-500" /> Meta: Creative Playbook to Win</h4>
                <p className="text-gray-700 mb-2">Smylo wins on convenience; Zoomies can win by owning Protein + Real Meat with greater clarity.</p>
                 <p className="font-semibold text-gray-700">Top 3 creative routes to test:</p>
                <ul className="list-disc list-inside text-gray-700">
                    <li><strong>UGC Reel:</strong> “Switched to higher protein—see the difference”</li>
                    <li><strong>Ingredient Carousel:</strong> “Real meat + 50% more protein (what it means)”</li>
                    <li><strong>Problem-Solution Static:</strong> “Low energy / picky eater? → Try a protein-forward diet”</li>
                </ul>
            </div>
         </div>
       </Card>

      {/* Quick Gaps */}
      <Card title="Quick Competitor Gaps (Where Zoomies Can Stand Out Fast)">
         <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Competitor</th>
                <th className="px-4 py-2 text-left font-medium">What they emphasize</th>
                <th className="px-4 py-2 text-left font-bold text-green-700">Gap you can exploit with Zoomies</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-4 py-2 font-medium text-gray-800">Purina</td>
                <td className="px-4 py-2 text-gray-700">Broad trust + portfolio products</td>
                <td className="px-4 py-2 text-green-800">Sharp differentiation: high-protein + real meat explained simply.</td>
              </tr>
               <tr className="border-b bg-gray-50">
                <td className="px-4 py-2 font-medium text-gray-800">Royal Canin</td>
                <td className="px-4 py-2 text-gray-700">Science + authority + structured solutions</td>
                <td className="px-4 py-2 text-green-800">Make “nutrition science” more accessible + relatable via UGC and simple explainers.</td>
              </tr>
               <tr className="border-b">
                <td className="px-4 py-2 font-medium text-gray-800">Smylo</td>
                <td className="px-4 py-2 text-gray-700">Fresh + no preservatives + speed + low entry</td>
                <td className="px-4 py-2 text-green-800">Own a clearer “protein leadership” story + build a premium trust layer (reviews, proof, feeding guides).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
      
      {/* Embedded Presentation */}
      <Card title="Embedded Presentation" icon={BarChart3}>
        <p className="text-gray-700 mb-4">A closer look at the competitive landscape and market positioning.</p>
        <div className="aspect-w-16 aspect-h-9">
            <iframe 
                src="https://docs.google.com/presentation/d/e/2PACX-1vSg-9S5eyU4bjK1IlFzIKKoic0-vtor53Z9DCw_PbEbS7Xh_5WUTOGKM0uxbiOGaiy8N5_bR2gIg9Yc/pubembed?start=true&loop=true&delayms=10000" 
                frameBorder="0" 
                width="100%" 
                height="450" 
                allowFullScreen={true}
                className="rounded-md"
            ></iframe>
        </div>
      </Card>
    </section>
  );
};

export default CompetitorAnalysis;