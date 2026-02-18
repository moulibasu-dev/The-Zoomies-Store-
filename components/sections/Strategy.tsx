
import React, { useState } from 'react';
import Card, { CardHighlight } from '../Card';
import KeywordGrowthChart from '../charts/KeywordGrowthChart';
import { KEYWORD_DATA, KPI_DATA } from '../../constants';
import { 
    Zap, Search, Settings, Link as LinkIcon, Handshake, MessageCircle, Repeat, CheckCircle, Youtube, Globe, Users, Target as GoalIcon, LayoutGrid, FileCheck, Network, CalendarDays, Route, Volume2, Eye, Lightbulb, MessageSquare, Layers, FileText, LayoutTemplate, Share2, Link2, Activity, MousePointerClick, Filter, Package, AlertTriangle, BadgeCheck, TrendingUp
} from 'lucide-react';
import KpiChart from '../charts/KpiChart';

const strategyPillars = [
  { id: 'reach', label: 'Reach', icon: Zap },
  { id: 'communication', label: 'Communication', icon: MessageCircle },
  { id: 'infrastructure', label: 'Infrastructure', icon: Settings },
  { id: 'kpis', label: 'KPIs', icon: TrendingUp },
];

const Strategy: React.FC = () => {
  const [activePillar, setActivePillar] = useState(strategyPillars[0].id);

  const renderPillarContent = () => {
    switch (activePillar) {
      case 'reach':
        return (
          <div className="space-y-10">
            <p className="text-lg text-center text-gray-600">The Reach pillar focuses on attracting potential customers by targeting the right channels and creating awareness about the unique selling proposition (USP) of Zoomies — 50% more protein & real meat.</p>

            {/* --- Paid & Community Channels --- */}
            <div className="space-y-8">
                <h3 className="text-2xl font-bold text-center text-gray-800">Paid & Community Channels</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card title="Google Search Ads" icon={Search}>
                        <p className="font-semibold text-gray-700 mb-2">Goal:</p>
                        <p className="text-gray-600 mb-4">Target high-intent users actively searching for premium, high-protein pet food.</p>
                        <p className="font-semibold text-gray-700 mb-2">Tactics:</p>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>Mix of short & long-tail keywords.</li>
                            <li>Use Ad Extensions for offers & USPs.</li>
                            <li>Include call extensions for WhatsApp.</li>
                        </ul>
                    </Card>
                    <Card title="Google Display Network" icon={Globe}>
                        <p className="font-semibold text-gray-700 mb-2">Goal:</p>
                        <p className="text-gray-600 mb-4">Build awareness and retarget users based on interests and behaviors.</p>
                         <p className="font-semibold text-gray-700 mb-2">Tactics:</p>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>Use dynamic visual & carousel ads.</li>
                            <li>Retarget previous website visitors.</li>
                            <li>Target custom intent audiences.</li>
                        </ul>
                    </Card>
                    <Card title="Meta (Facebook & Instagram)" icon={MessageCircle}>
                        <p className="font-semibold text-gray-700 mb-2">Goal:</p>
                        <p className="text-gray-600 mb-4">Target pet parents in Tier-1 cities with interest-based ads to drive clicks.</p>
                         <p className="font-semibold text-gray-700 mb-2">Ad Types:</p>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>Carousel Ads for product variety.</li>
                            <li>Video Ads showing pets' health.</li>
                            <li>Instagram Stories for quick engagement.</li>
                        </ul>
                    </Card>
                    <Card title="YouTube (Video Marketing)" icon={Youtube} className="lg:col-span-2">
                         <p className="font-semibold text-gray-700 mb-2">Goal:</p>
                        <p className="text-gray-600 mb-4">Educate and build awareness about the benefits of Zoomies’ real meat and high-protein nutrition.</p>
                         <p className="font-semibold text-gray-700 mb-2">Ad Types & Tactics:</p>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>Short 6-second Bumper Ads highlighting USPs.</li>
                            <li>Longer, skippable educational video ads.</li>
                            <li>Collaborations with pet influencers for reviews.</li>
                        </ul>
                    </Card>
                     <Card title="Communities (FB, Reddit, Quora)" icon={Users}>
                         <p className="font-semibold text-gray-700 mb-2">Goal:</p>
                        <p className="text-gray-600 mb-4">Build relationships with pet parents in engaged communities to educate and answer questions.</p>
                        <p className="font-semibold text-gray-700 mb-2">Tactics:</p>
                        <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>Answer questions on Quora & Reddit.</li>
                            <li>Share educational content in FB groups.</li>
                            <li>Utilize promoted posts in groups.</li>
                        </ul>
                    </Card>
                </div>
            </div>

            {/* --- SEO Section --- */}
            <div className="space-y-8 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-bold text-center text-gray-800">Search Engine Optimization (SEO)</h3>
                
                <Card title="1) What the keyword data is telling us" icon={Search}>
                    <p className="text-gray-700 mb-2"><strong>A) “High protein” is the biggest demand pool (and growing fast).</strong> Your highest-volume theme is clearly high protein cat food with strong growth momentum.</p>
                    <p className="text-gray-700 mb-4"><strong>B) People are searching like “problem-solvers”, not brand-seekers.</strong> They look for solutions for indoor cats, vet recommendations, wet food, and kitten food.</p>
                    <CardHighlight>
                        <p className="font-semibold">Implication: Zoomies should win SEO by becoming the most helpful “answer brand” for these queries.</p>
                    </CardHighlight>
                </Card>

                <Card title="2) SEO goal for Zoomies (practical + measurable)" icon={GoalIcon}>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-800">Primary Goal (First 6 months):</h4>
                            <p className="text-gray-600">Build organic visibility & rankings for non-branded category keywords (high protein, indoor, vet recommended) and convert that traffic into first-time purchases.</p>
                        </div>
                        <div className="border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-6">
                            <h4 className="font-semibold text-gray-800">Secondary Goal:</h4>
                            <p className="text-gray-600">Start lifting branded search demand (“Zoomies Store”) by supporting organic discovery with content and influencers.</p>
                        </div>
                    </div>
                </Card>

                <Card title="3) Keyword Strategy (Clusters → Mapped to Pages)" icon={LinkIcon}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="p-4 bg-gray-50 rounded-lg"><strong>Cluster 1:</strong> High Protein (Core Pillar)</div>
                        <div className="p-4 bg-gray-50 rounded-lg"><strong>Cluster 2:</strong> Indoor Cats (High Intent)</div>
                        <div className="p-4 bg-gray-50 rounded-lg"><strong>Cluster 3:</strong> Vet Recommended (Trust Builder)</div>
                        <div className="p-4 bg-gray-50 rounded-lg"><strong>Cluster 4:</strong> Wet + High Protein (Commercial Intent)</div>
                        <div className="p-4 bg-gray-50 rounded-lg lg:col-span-2"><strong>Cluster 5:</strong> Kitten + High Protein (Fast Rising)</div>
                    </div>
                    <p className="mt-4 text-gray-600">Each cluster will have a dedicated pillar page (e.g., /high-protein-cat-food/) supported by blog posts answering specific user questions (e.g., "How much protein does a cat need?").</p>
                </Card>

                <div className="grid md:grid-cols-2 gap-8">
                    <Card title="4) Site & Content Architecture" icon={LayoutGrid}>
                        <p className="mb-2 text-gray-600">To support SEO, the site needs content-rich hubs beyond just products.</p>
                        <p className="font-semibold text-gray-700 mb-2">Must-add navigation:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                            <li>Learn (Blog/Guides)</li>
                            <li>Compare (Protein Clarity)</li>
                            <li>Reviews (UGC/Testimonials)</li>
                            <li>FAQs (Schema-ready)</li>
                        </ul>
                    </Card>
                     <Card title="5) On-page SEO Playbook" icon={FileCheck}>
                        <p className="font-semibold text-gray-700 mb-2">Product Page Enhancements:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                            <li>Protein % clearly visible</li>
                            <li>"Real meat" proof points</li>
                            <li>Feeding & transition guides</li>
                            <li>Reviews & FAQ Schema</li>
                        </ul>
                         <p className="font-semibold text-gray-700 mb-2">Pillar Page Requirements:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                            <li>800-1500 words of helpful content</li>
                            <li>Internal links to products & blogs</li>
                        </ul>
                    </Card>
                    <Card title="6) Technical SEO Checklist" icon={Settings}>
                        <p className="font-semibold text-gray-700 mb-2">Foundation:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                            <li>Setup GSC, GA4, E-commerce events</li>
                            <li>Validate XML sitemap & robots.txt</li>
                            <li>Improve Core Web Vitals (mobile speed)</li>
                        </ul>
                         <p className="font-semibold text-gray-700 mb-2">Schema Markup:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                            <li>Product, Review, FAQ, Organization</li>
                        </ul>
                    </Card>
                     <Card title="7) Off-page SEO (Earning Authority)" icon={Network}>
                        <p className="mb-2 text-gray-600">Focus on earning backlinks from the pet ecosystem:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                            <li>Pet bloggers / cat communities</li>
                            <li>Vet clinics (resource links)</li>
                            <li>Pet nutrition podcasts / YouTube creators</li>
                        </ul>
                        <p className="font-semibold text-gray-700">Link Magnets:</p>
                        <p className="text-gray-600">Create a "Cat Protein Calculator" tool or a "Cat Food Label Decoder" PDF guide.</p>
                    </Card>
                </div>

                <Card title="8) 90-Day Execution Plan (High Impact)" icon={CalendarDays}>
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                            <h4 className="font-bold text-indigo-800">Month 1 (Foundation)</h4>
                            <p className="text-sm text-indigo-700">Technical fixes, create High Protein & Indoor Cats pillars, upgrade PDPs.</p>
                        </div>
                        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                            <h4 className="font-bold text-indigo-800">Month 2 (Trust Building)</h4>
                            <p className="text-sm text-indigo-700">Add Vet, Wet, & Kitten pillars. Publish 8-10 supporting blogs.</p>
                        </div>
                        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                            <h4 className="font-bold text-indigo-800">Month 3 (Authority)</h4>
                            <p className="text-sm text-indigo-700">Launch link-building, add Review/FAQ hubs, refresh pillars.</p>
                        </div>
                    </div>
                </Card>
                
                <Card title="Embedded SEO Strategy Presentation" icon={Settings}>
                  <p className="text-gray-600 mb-4">A detailed breakdown of our SEO strategy, including keyword clusters, content architecture, and technical checklists.</p>
                  <div className="aspect-w-16 aspect-h-9">
                      <iframe src="https://docs.google.com/presentation/d/e/2PACX-1vQDqnPnFZiSYjBL5F0MT_VS5QT2mydbmk4etJxOoP93rsP0hqDUntKXUoS1PZMUPQQNGcaXKZkr91cx/pubembed?start=true&loop=true&delayms=3000" frameBorder="0" width="100%" height="450" allowFullScreen={true} className="rounded-md"></iframe>
                  </div>
                </Card>
            </div>
          </div>
        );
      case 'communication':
        return (
          <div className="space-y-10">
            <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-800">ICP-focused Journey Mapping + Messaging</h3>
                <p className="text-lg text-gray-600 mt-2">Connecting with the right customer, at the right time, with the right message.</p>
            </div>

            <Card title="Ideal Customer Personas (ICP)" icon={Users}>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-bold text-lg mb-2">A: Nutrition-first Cat Parent</h4>
                  <p className="text-sm text-gray-600 mb-2"><strong>Who:</strong> 28–45, Tier-1, reads labels, health-conscious.</p>
                  <p className="text-sm text-gray-600 mb-2"><strong>Pain Points:</strong> Unsure of ingredient quality, worries about fillers.</p>
                  <p className="text-sm text-gray-600"><strong>Proof Needed:</strong> Nutrition clarity, ingredient transparency, reviews.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-bold text-lg mb-2">B: Busy Urban Cat Parent</h4>
                  <p className="text-sm text-gray-600 mb-2"><strong>Who:</strong> 25–40, working professional, mobile-first.</p>
                  <p className="text-sm text-gray-600 mb-2"><strong>Pain Points:</strong> Wants easy choices, fast checkout, minimal confusion.</p>
                  <p className="text-sm text-gray-600"><strong>Proof Needed:</strong> Quick benefits, trust badges, WhatsApp support.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-bold text-lg mb-2">C: Cat Parent with a Problem</h4>
                  <p className="text-sm text-gray-600 mb-2"><strong>Who:</strong> 28–50, cat is picky, low energy, or has sensitivities.</p>
                  <p className="text-sm text-gray-600 mb-2"><strong>Pain Points:</strong> Wants a solution, fears trial-and-error waste.</p>
                  <p className="text-sm text-gray-600"><strong>Proof Needed:</strong> Testimonials, transition plans, "for cats like yours" messaging.</p>
                </div>
              </div>
            </Card>

            <Card title="Customer Journey & Messaging Matrix" icon={Route}>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-2">
                        <h4 className="font-bold text-lg flex items-center"><Volume2 className="h-5 w-5 mr-2 text-blue-500" /> Awareness (ToF)</h4>
                        <p className="text-sm text-gray-500 italic">“What’s the best cat food?”</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Goal:</strong> Make Zoomies memorable for “high protein + real meat”.</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Channels:</strong> IG/FB Reels, YouTube Shorts.</p>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-bold text-lg flex items-center"><Eye className="h-5 w-5 mr-2 text-purple-500" /> Consideration (MoF)</h4>
                        <p className="text-sm text-gray-500 italic">“Is this worth it? Is it safe?”</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Goal:</strong> Build trust and reduce uncertainty.</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Channels:</strong> IG Carousels, Landing Pages, WhatsApp.</p>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-bold text-lg flex items-center"><TrendingUp className="h-5 w-5 mr-2 text-green-500" /> Conversion (BoF)</h4>
                        <p className="text-sm text-gray-500 italic">“Ok I may try—how do I start?”</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Goal:</strong> Make purchase easy and low-risk.</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Channels:</strong> Retargeting Ads, Offer-led Ads, Optimized PDP.</p>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-bold text-lg flex items-center"><Repeat className="h-5 w-5 mr-2 text-indigo-500" /> Retention</h4>
                        <p className="text-sm text-gray-500 italic">“Should I stick with it?”</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Goal:</strong> Increase repeat purchases and referrals.</p>
                        <p className="text-sm text-gray-700"><strong className="font-semibold">Channels:</strong> WhatsApp Reminders, Subscriptions, Community.</p>
                    </div>
                </div>
            </Card>

            <div className="grid lg:grid-cols-2 gap-8">
                <Card title="AIDA Framework" icon={Lightbulb}>
                     <div className="space-y-4">
                        <div><strong className="text-lg font-bold text-indigo-600">A</strong><span className="font-semibold"> - Attention:</span> "50% more protein for cats", "Real meat-first (not fillers)".</div>
                        <div><strong className="text-lg font-bold text-indigo-600">I</strong><span className="font-semibold"> - Interest:</span> "Supports energy & vitality", "Simple ingredient transparency".</div>
                        <div><strong className="text-lg font-bold text-indigo-600">D</strong><span className="font-semibold"> - Desire:</span> "Pet parent stories", "Before/after transformations", "WhatsApp support".</div>
                        <div><strong className="text-lg font-bold text-indigo-600">A</strong><span className="font-semibold"> - Action:</span> "Try starter pack", "Subscribe for monthly delivery".</div>
                    </div>
                </Card>
                 <Card title="Channel Communication Mapping" icon={MessageSquare}>
                    <h4 className="font-semibold text-gray-800">Instagram:</h4>
                    <ul className="list-disc list-inside text-gray-600 text-sm mb-4">
                        <li><strong>Reels:</strong> Education, UGC, product demos (highest reach).</li>
                        <li><strong>Carousels:</strong> Nutrition explainers, ingredient clarity.</li>
                        <li><strong>Stories:</strong> Polls, Q&A, testimonials, offers.</li>
                    </ul>
                     <h4 className="font-semibold text-gray-800">Facebook:</h4>
                     <ul className="list-disc list-inside text-gray-600 text-sm">
                        <li><strong>Reels:</strong> Repurpose from Instagram.</li>
                        <li><strong>Long Captions:</strong> Deeper educational content.</li>
                        <li><strong>Groups Strategy:</strong> Share educational content, not ads.</li>
                    </ul>
                </Card>
            </div>

            <Card title="4-Week Content Calendar Example (IG + FB)" icon={CalendarDays}>
                <div className="mb-6">
                    <h4 className="font-bold text-lg mb-2">Weekly Cadence Structure (Ideal)</h4>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
                        <span><strong>4 Reels</strong> / week</span>
                        <span><strong>2 Carousels</strong> / week</span>
                        <span><strong>Daily Stories</strong> (5-8 frames)</span>
                        <span><strong>1 Live / week</strong> (optional Q&A)</span>
                    </div>
                     <p className="text-xs text-gray-500 mt-2">(Repeat the structure monthly; rotate themes + products)</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-bold mb-2">WEEK 1 — Protein Education + Brand Story</h5>
                        <ul className="text-sm list-disc list-inside space-y-1 text-gray-600">
                            <li>Reel: “Why cats need protein (simple explainer)”</li>
                            <li>Carousel: “3 signs your cat may need better nutrition”</li>
                            <li>Reel (UGC): “First time trying Zoomies – reaction”</li>
                            <li>Stories: Poll “How picky is your cat?” + CTA WhatsApp</li>
                            <li>Reel: “Real meat vs fillers (ingredient clarity)”</li>
                            <li>Carousel: “Zoomies vs typical cat food – what to check on labels”</li>
                        </ul>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-bold mb-2">WEEK 2 — Problem/Solution</h5>
                         <ul className="text-sm list-disc list-inside space-y-1 text-gray-600">
                            <li>Reel: “Picky eater hack: transition plan”</li>
                            <li>Carousel: “How to switch cat food in 7 days”</li>
                            <li>Reel: “Energy & playtime – why nutrition shows up here”</li>
                            <li>Stories: FAQs (answer 5 common questions)</li>
                            <li>Reel (testimonial): “What changed after 2 weeks”</li>
                            <li>FB post: Longer guide “Choosing premium cat food in India”</li>
                        </ul>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-bold mb-2">WEEK 3 — Product + Trust</h5>
                         <ul className="text-sm list-disc list-inside space-y-1 text-gray-600">
                            <li>Reel: “What’s inside Zoomies? (ingredient tour)”</li>
                            <li>Carousel: “Protein % explained + what it means”</li>
                            <li>Reel: “How much to feed? (portion guide)”</li>
                            <li>Stories: Review screenshots + “Swipe up / Shop now”</li>
                            <li>Reel: “For indoor cats: why protein quality matters”</li>
                            <li>FB post: “Common myths about cat food” (educational)</li>
                        </ul>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-bold mb-2">WEEK 4 — Conversion + Community + UGC</h5>
                         <ul className="text-sm list-disc list-inside space-y-1 text-gray-600">
                           <li>Reel: “Starter pack / first order – how to begin”</li>
                            <li>Carousel: “Zoomies routine: morning & evening feeding”</li>
                            <li>Reel: “Cat parent review montage”</li>
                            <li>Stories: UGC repost + “Tag your cat”</li>
                            <li>Reel: “Behind the brand (packing, quality checks)”</li>
                            <li>FB post: Community question “What do you look for in cat food?”</li>
                        </ul>
                    </div>
                </div>
            </Card>
          </div>
        );
      case 'infrastructure':
        return (
            <div className="space-y-10">
                <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-800">Infrastructure: Website + SEO Structure for Growth</h3>
                    <p className="text-lg text-gray-600 mt-2">Building a high-converting, SEO-optimized digital storefront.</p>
                </div>

                <Card title="Current Issue & Strategic Pivot" icon={AlertTriangle}>
                    <p className="text-gray-700">The current site is product-first and too minimalistic. To scale SEO and conversions, Zoomies needs:</p>
                    <ul className="list-disc list-inside mt-2 text-gray-600 space-y-1">
                        <li>More indexable, educational pages to capture organic traffic.</li>
                        <li>Content hubs to establish authority on key topics like "protein for cats".</li>
                        <li>An inbound strategy combining content, community, and backlinks.</li>
                        <li>An enhanced Product Detail Page (PDP) structure for better SEO and conversion.</li>
                    </ul>
                </Card>

                <Card title="SEO Architecture (Pages to Create)" icon={Layers}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">A) Core SEO Landing Pages</h4>
                            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                <li>/high-protein-cat-food-india/</li>
                                <li>/real-meat-cat-food/</li>
                                <li>/cat-food-for-indoor-cats/</li>
                                <li>/high-protein-wet-cat-food/</li>
                                <li>/kitten-high-protein-food/</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">B) Blog/Articles Hub</h4>
                             <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                <li>/blog/ with categories:</li>
                                <li>Protein & Nutrition</li>
                                <li>Indoor Cat Care</li>
                                <li>Feeding Guides</li>
                                <li>Ingredient Education</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">C) Utility & Trust Pages</h4>
                             <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                <li>/reviews/</li>
                                <li>/faqs/</li>
                                <li>/feeding-guide/</li>
                                <li>/about-ingredients/</li>
                                <li>/shipping-returns/</li>
                            </ul>
                        </div>
                    </div>
                </Card>
                
                <Card title="Product Page (PDP) Structure Improvements" icon={LayoutTemplate}>
                    <ol className="list-decimal list-inside space-y-4 text-gray-700">
                        <li><strong>Above the fold:</strong> Badges for "50% more protein" & "Real meat-first", price, ratings, and clear CTA.</li>
                        <li><strong>Why this product:</strong> 3-5 benefit bullets (energy, lean muscle) and "Who it’s for" (e.g., indoor cats).</li>
                        <li><strong>Ingredients & Nutrition:</strong> Readable ingredient list, nutrition panel, and "What we avoid" section.</li>
                        <li><strong>Feeding & Transition Guide:</strong> Portion table by weight and a 7-day transition plan.</li>
                        <li><strong>Reviews & UGC:</strong> Display photo/video reviews with "Verified buyer" tags.</li>
                        <li><strong>FAQs (SEO Gold):</strong> Address common questions about kitten suitability, picky eaters, etc.</li>
                        <li><strong>Cross-sell:</strong> Suggest bundles or starter packs.</li>
                    </ol>
                </Card>

                <div className="grid lg:grid-cols-2 gap-8">
                    <Card title="Inbound Strategy (SEO Momentum)" icon={Share2}>
                        <h4 className="font-semibold mb-2">A) Content Distribution</h4>
                        <p className="text-sm text-gray-600 mb-4">Every blog post becomes: 1 reel, 1 carousel, 3 stories, 1 Quora answer, and 1 FB group discussion seed.</p>
                        <h4 className="font-semibold mb-2">B) Community & Backlinks</h4>
                        <p className="text-sm text-gray-600 mb-4">Partner with pet blogs, cat shelters, vet clinics, and influencers for backlinks.</p>
                        <h4 className="font-semibold mb-2">C) Quora + Reddit Participation</h4>
                        <p className="text-sm text-gray-600">Answer weekly questions, linking to relevant guides (not just product pages).</p>
                    </Card>

                    <Card title="Tracking & Measurement Setup" icon={Activity}>
                        <ul className="list-disc list-inside space-y-2 text-gray-600">
                            <li><strong>GA4 Ecommerce Tracking:</strong> view_item, add_to_cart, begin_checkout, purchase.</li>
                            <li><strong>Meta Pixel + CAPI</strong> for accurate event tracking.</li>
                            <li><strong>Google Ads Conversion Tracking</strong> with enhanced conversions.</li>
                            <li><strong>Event Tracking</strong> for WhatsApp clicks from ads and site.</li>
                            <li><strong>Abandonment Remarketing Audiences</strong> for targeted follow-ups.</li>
                        </ul>
                    </Card>
                </div>

                <Card title="Reducing Customer Drop-off Points" icon={MousePointerClick}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-3 bg-red-50 border-l-4 border-red-400">
                            <h4 className="font-bold text-red-800">1. PDP Information Gap</h4>
                            <p className="text-sm text-red-700">Fix: Add nutrition panels, feeding guides, "who it's for", and FAQs.</p>
                        </div>
                         <div className="p-3 bg-red-50 border-l-4 border-red-400">
                            <h4 className="font-bold text-red-800">2. Price Hesitation</h4>
                            <p className="text-sm text-red-700">Fix: Offer starter packs, bundles, and "subscribe & save" options.</p>
                        </div>
                         <div className="p-3 bg-red-50 border-l-4 border-red-400">
                            <h4 className="font-bold text-red-800">3. Checkout Friction</h4>
                            <p className="text-sm text-red-700">Fix: Implement guest checkout, fewer steps, and trust badges.</p>
                        </div>
                         <div className="p-3 bg-red-50 border-l-4 border-red-400">
                            <h4 className="font-bold text-red-800">4. Unanswered Questions</h4>
                            <p className="text-sm text-red-700">Fix: Add a clear WhatsApp CTA on PDPs, story highlights, and FAQ pages.</p>
                        </div>
                    </div>
                </Card>

                 <Card title="Expert Recommendations" icon={BadgeCheck}>
                    <div className="grid md:grid-cols-2 gap-8">
                         <CardHighlight className="border-green-300 bg-green-50 text-green-800">
                             <h4 className="font-bold text-lg mb-2 flex items-center"><Filter className="mr-2"/> 1) "Food Finder" Quiz</h4>
                             <p className="text-sm mb-2">A simple 6-question quiz (age, indoor/outdoor, appetite, etc.) to recommend the perfect SKU and feeding guide.</p>
                             <p className="text-sm font-semibold">This becomes a powerful lead generation and retargeting tool.</p>
                         </CardHighlight>
                         <CardHighlight className="border-green-300 bg-green-50 text-green-800">
                              <h4 className="font-bold text-lg mb-2 flex items-center"><Package className="mr-2"/> 2) Starter Pack as a Strategic Lever</h4>
                             <p className="text-sm mb-2">Use trial packs, 2-product bundles, or first-time add-on freebies to reduce the barrier to entry for new customers.</p>
                             <p className="text-sm font-semibold">This is crucial for managing and reducing Customer Acquisition Cost (CAC).</p>
                         </CardHighlight>
                    </div>
                 </Card>
            </div>
        );
      case 'kpis':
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
      default:
        return null;
    }
  };

  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          The 4-Pillar Strategy
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          A holistic framework designed to Reach, Engage, Convert, and Retain high-value customers for Zoomies Store.
        </p>
      </div>

      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex justify-center space-x-6" aria-label="Strategy Pillars">
            {strategyPillars.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = activePillar === pillar.id;
                return (
                    <button
                      key={pillar.id}
                      onClick={() => setActivePillar(pillar.id)}
                      className={`flex items-center space-x-2 whitespace-nowrap py-3 px-1 border-b-2 font-semibold text-base transition-colors duration-200 focus:outline-none ${
                          isActive
                            ? 'border-indigo-500 text-indigo-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    >
                        <Icon className={`h-5 w-5 ${isActive ? 'text-indigo-500' : 'text-gray-400'}`} />
                        <span>{pillar.label}</span>
                    </button>
                )
            })}
        </nav>
      </div>

      <div className="mt-8">{renderPillarContent()}</div>
    </section>
  );
};

export default Strategy;