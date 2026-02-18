
import type { Tab, Objective, Competitor, Persona, KpiData, KeywordData } from './types';

export const TABS: Tab[] = [
  { id: 'objectives', label: 'Objectives' },
  { id: 'competitor-analysis', label: 'Competitor Analysis' },
  { id: 'customer-profiles', label: 'Customer Profiles' },
  { id: 'strategy', label: '4-Pillar Strategy' },
  { id: 'case-studies', label: 'Case Studies' },
];

export const OBJECTIVES_DATA: Objective[] = [
    {
      id: "1.1",
      title: "Increase Brand Awareness & Position as a Premium Brand",
      goal: "Establish Zoomies Store as the go-to premium pet food brand that is known for its high protein and real meat content.",
      importance: "Brand awareness is crucial for Zoomies as it enters the competitive pet food market in India. By highlighting its core values—real ingredients, high protein content, and health benefits—Zoomies will establish itself as a premium alternative to mainstream brands.",
      howTo: [
        "Targeting Tier‑1 cities: Focus heavily on metropolitan areas like Mumbai, Delhi, Bengaluru, and Hyderabad.",
        "Social Media Campaigns: Leverage Instagram, Facebook, and YouTube to showcase product benefits and build credibility.",
        "Content Marketing: Educate consumers on the importance of high protein diets for pets with blog posts, videos, and infographics.",
      ],
      metrics: {
        title: "Key Metrics",
        items: ["Impressions", "Reach", "Brand Awareness Surveys", "Engagement rates on social media platforms"],
      },
    },
    {
      id: "1.2",
      title: "Drive Customer Acquisition through Digital Channels",
      goal: "Leverage digital channels (Google Ads, social media, and e-commerce) to acquire high-quality leads and customers for Zoomies Store.",
      importance: "Digital acquisition allows Zoomies to target pet owners directly. Given the rise of online shopping in India, especially among urban pet parents, e-commerce is crucial for scaling the brand quickly.",
      howTo: [
        "Google Search Ads: Target high-intent search keywords like 'premium cat food', 'real meat cat food'.",
        "Meta Ads (Facebook & Instagram): Create conversion-driven campaigns with well-designed creatives highlighting key USPs.",
        "SEO Strategy: Optimize the website to rank for long-tail keywords like 'best cat food for digestion'.",
      ],
      metrics: {
        title: "Key Metrics",
        items: ["Customer Acquisition Cost (CAC)", "Click-through Rate (CTR)", "Conversion Rate", "Total Leads & Sign-Ups"],
      },
    },
    {
      id: "1.3",
      title: "Increase Repeat Purchases and Build Customer Loyalty",
      goal: "Establish a loyal customer base through effective retention strategies, ensuring customers continue to buy from Zoomies over the long term.",
      importance: "The cost of acquiring a new customer can be 5–7 times higher than retaining an existing one. By focusing on customer retention, Zoomies can reduce its CAC over time and increase the Customer Lifetime Value (LTV).",
      howTo: [
        "Subscription Models: Offer discounts for recurring orders.",
        "Email & SMS Nurturing: Send post-purchase follow-ups, exclusive offers, and reminders.",
        "Loyalty Programs: Launch a points-based reward system.",
      ],
      metrics: {
        title: "Key Metrics",
        items: ["Repeat Purchase Rate", "Customer Lifetime Value (LTV)", "Retention Rate", "Churn Rate"],
      },
    },
    {
      id: "1.4",
      title: "Optimize E-Commerce Conversions and Reduce Drop-offs",
      goal: "Improve the user journey on the website, reduce cart abandonment, and optimize conversion rates.",
      importance: "A seamless, optimized website is crucial for e-commerce success. The website needs to be intuitive, educational, and mobile-friendly to convert visitors into paying customers.",
      howTo: [
        "Improve Product Pages: Provide more information on product ingredients, real meat claims, and protein benefits.",
        "Simplified Checkout: Implement a single-page checkout, visible trust badges, and a guest checkout option.",
        "Exit-Intent Popups: Display discount codes or reminders when users show signs of abandoning their carts.",
      ],
      metrics: {
        title: "Key Metrics",
        items: ["Bounce Rate", "Conversion Rate (CR)", "Cart Abandonment Rate", "Checkout Completion Rate"],
      },
    },
    {
        id: "1.5",
        title: "Build Digital Infrastructure and Tracking Systems",
        goal: "Set up robust tracking systems (Google Analytics, Meta Pixel) to continuously optimize campaigns and measure key e-commerce performance metrics.",
        importance: "Without proper tracking, it’s impossible to understand the effectiveness of campaigns or optimize for better ROI. The more data-driven the decision-making process, the better the performance and growth of Zoomies.",
        howTo: [
            "Integrate Google Analytics 4 (GA4) and Meta Pixel to track user interactions, conversions, and sales.",
            "Set up UTM parameters for campaign tracking across social, Google Ads, and email channels.",
        ],
        metrics: {
            title: "Key Metrics",
            items: ["Goal Tracking (Product View → Add to Cart → Purchase)", "E-commerce Tracking (Revenue, AOV, Transactions)", "Attribution Reporting (Which channels are driving conversions)"],
        },
    }
  ];

  export const COMPETITOR_DATA: Competitor[] = [
    {
        name: "Smylo (Natural Cat Food)",
        description: "Smylo promotes 100% fresh ingredients, preservative-free formulations and natural wet food for cats.",
        sections: [
            { title: "Website & Product", content: "Product pages emphasize variety (Adult, Kitten, Broths), combos, and detailed ingredients." },
            { title: "SEO & Content", content: "Smylo has blog content (e.g., Best Cat Food in India), addressing age-based nutritional needs. Their content is not deeply optimized for SEO long-tail terms — an opportunity for Zoomies." },
            { title: "Social Media Presence", content: "Active on Instagram (@smylo_in) with real user content, product shots, and short videos. Posts highlight taste and fresh meat rather than structured education." },
            { title: "Paid Ads & E-commerce", content: "Smylo products are sold via their site and Amazon listings, showing reviews and images but limited SEO for product benefits." },
        ],
        strengths: ["Transparent ingredient lists", "Good UGC engagement", "Trial/booster products (broths)"],
        weaknesses: ["Limited SEO for educational content", "Social content focus is light on scientific differentiation"],
    },
    {
        name: "Pedigree (Mars Petcare)",
        description: "Major global brand with heavy brand recall in India. Content emphasizes trust and mass appeal rather than nutritional science.",
        sections: [
            { title: "Brand Presence", content: "Website has broad categories for dry food, treats, and nutrition guides. Emphasizes mass appeal." },
            { title: "Social Media", content: "Strong reach on Facebook & Instagram with pet stories, adoption campaigns, and emotional themes." },
            { title: "SEO Strength", content: "Pedigree ranks widely for dog food search terms, but less so for premium high-protein or cat-specific nutrition search trends." },
            { title: "Opportunity for Zoomies", content: "Pedigree’s broad approach leaves space for specialized premium positioning specifically geared to cats and high-protein nutrition." },
        ],
        strengths: ["High brand recall", "Strong distribution network", "Large marketing budget"],
        weaknesses: ["Not perceived as premium", "Less focus on cat-specific nutrition", "Generic messaging"],
    },
    {
        name: "Royal Canin (Nestlé Purina)",
        description: "Very strong SEO and product taxonomy in India with breed and condition-based product pages.",
        sections: [
            { title: "Digital Presence", content: "Educational content (blogs/videos) explaining pet nutrition, digestion, weight management, etc." },
            { title: "Social & Video", content: "YouTube and Instagram content featuring vets, tips, and breed info. This drives consideration stage traffic." },
            { title: "Key Takeaway", content: "Royal Canin’s personalization (breed, age) and vet voice are major strengths that Zoomies can emulate with nutrition categories and education modules." },
        ],
        strengths: ["Strong SEO & educational content", "Vet endorsements and scientific backing", "Personalized product lines (breed/age specific)"],
        weaknesses: ["Higher price point", "Complex product range can be overwhelming"],
    }
  ];

  export const PERSONA_DATA: Persona[] = [
    {
        name: "Nutrition-Conscious Pet Parent",
        demographics: {
            Age: "28–45 years old",
            Location: "Primarily Tier‑1 cities (Mumbai, Delhi, Bengaluru, Pune, Hyderabad)",
            Income: "₹6–15 LPA",
            Occupation: "Working professionals, tech-savvy, and middle to upper-middle class",
            Pets: "Cats (preferably 1–2 indoor cats)",
            'Technology Usage': "Active on mobile, often searches for information on pet care and health online.",
        },
        painPoints: ["Nutritional Transparency: Difficulty in understanding the ingredients in their pet’s food.", "Price Sensitivity: High price, but seeking value for money through quality.", "Uncertainty: Concern about fillers and preservatives in food."],
        journey: ["Awareness: Discovers Zoomies via a Google search ad while searching for high-protein cat food.", "Engagement: Engages with Zoomies’ Instagram reels, watches videos on real meat vs fillers.", "Consideration: Visits Zoomies’ product pages, reads nutritional breakdown, and compares prices.", "Decision: Makes a first purchase after receiving a first-time discount and positive reviews."],
        messaging: ["“50% More Protein for Stronger Cats”", "“Real Meat, No Fillers. Just Pure Nutrition”"],
    },
    {
        name: "Busy Working Pet Parent",
        demographics: {
            Age: "25–40 years old",
            Location: "Primarily metros (Mumbai, Delhi NCR, Bengaluru)",
            Income: "₹6–12 LPA",
            Occupation: "Working professionals (tech, finance, etc.)",
            Pets: "Cats and small dogs",
            'Technology Usage': "Heavy social media user, but less time for research.",
        },
        painPoints: ["Convenience: Time‑sensitive, looking for easy purchasing options and quick delivery.", "Brand Trust: Needs quick validation from social proof or influencers."],
        journey: ["Awareness: Sees an Instagram ad from a pet influencer about Zoomies’ protein benefits.", "Engagement: Watches a story/reel showing how pets thrive on Zoomies.", "Consideration: Clicks on Zoomies’ ad to website and compares the product to competitors.", "Decision: Makes the purchase via mobile checkout with a first-time offer."],
        messaging: ["“Nutrition That Fits Your Busy Schedule”", "“Shiny Coat. Happy Pet. Easy Delivery.”"],
    },
    {
        name: "Value + Health Shopper",
        demographics: {
            Age: "30–50 years old",
            Location: "Tier‑1 cities",
            Income: "₹10–20 LPA",
            Occupation: "Entrepreneurs, Small Business Owners",
            Pets: "Multiple pets (dogs and cats)",
            'Technology Usage': "Regularly engages in pet care groups and forums.",
        },
        painPoints: ["Value Perception: Needs assurance that the premium price provides value over time.", "Health Concerns: Wants clear evidence of improved health benefits for pets."],
        journey: ["Awareness: Learns about Zoomies through word of mouth or a Facebook pet group recommendation.", "Engagement: Reviews Zoomies blog post on the importance of protein in pet food.", "Consideration: Visits Zoomies’ website for detailed product descriptions.", "Decision: Makes a purchase based on Zoomies’ transparent ingredients and health claims."],
        messaging: ["“Healthy Pets, Happy Lives — Value in Every Meal”", "“Nutritional Power for Your Pets at Affordable Rates”"],
    }
  ];

  export const KPI_DATA: KpiData[] = [
      { name: 'Impressions', target: 1000000, unit: '/month' },
      { name: 'CTR', target: 1.5, unit: '%' },
      { name: 'Conversion Rate', target: 3, unit: '%' },
      { name: 'CAC', target: 1200, unit: '₹' },
      { name: 'AOV', target: 800, unit: '₹' },
      { name: 'ROAS', target: 3, unit: ':1' }
  ];

  export const KEYWORD_DATA: KeywordData[] = [
    { name: "High Protein Cat Food", volume: 12000 },
    { name: "Vet Recommended Cat Food", volume: 8500 },
    { name: "Indoor Cat Food", volume: 7000 },
    { name: "Wet High Protein Cat Food", volume: 5500 },
    { name: "High Protein Kitten Food", volume: 4000 },
  ];
