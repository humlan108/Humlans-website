
export interface WebsiteContent {
  homepage: {
    headline: string;
    subheadline: string;
    ctaText: string;
    valuePropositions: { title: string; description: string }[];
  };
  services: {
    consulting: {
      title: string;
      points: string[];
    };
    marketing: {
      title: string;
      points: string[];
    };
  };
  pricing: {
    title: string;
    theme: string;
    tiers: {
      name: string;
      price: string;
      features: string[];
    }[];
    highestTierJustification: string;
  };
  usp: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
