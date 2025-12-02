
import type { WebsiteContent } from '../types';

export const defaultContent: WebsiteContent = {
  homepage: {
    headline: "Dominate Social Media with AI-Driven Precision",
    subheadline: "Automate your content, predict viral trends, and explode your growth on Instagram, LinkedIn, and TikTok with HumlansAI.",
    ctaText: "Start Your Viral Growth Strategy",
    valuePropositions: [
      { title: "Viral Trend Prediction", description: "Identify and capitalize on rising social trends before they peak." },
      { title: "Automated Content Engines", description: "Generate high-converting, platform-native posts at scale." },
      { title: "Data-Driven Engagement", description: "Maximize audience retention with algorithmic precision." }
    ]
  },
  services: {
    consulting: {
      title: "AI Strategy Consulting",
      points: [
        "Social media AI readiness assessments.",
        "Custom integration of content generation models.",
        "Workflow automation for marketing teams."
      ]
    },
    marketing: {
      title: "AI Social Media Marketing",
      points: [
        "Automated content creation for Instagram, LinkedIn, and TikTok.",
        "Trend prediction algorithms to maximize viral reach.",
        "Intelligent community engagement and sentiment analysis."
      ]
    }
  },
  pricing: {
    title: "Growth-Focused Investment Tiers",
    theme: "Scalable social media solutions designed to amplify your brand's voice.",
    tiers: [
      {
        name: "Starter Hive",
        price: "$950",
        features: ["Social Media Audit", "30 AI-Generated Posts/Mo", "Monthly Strategy Call"]
      },
      {
        name: "Viral Colony",
        price: "$2,500",
        features: ["Cross-Platform Strategy", "Trend Prediction Reports", "Daily Content Automation", "Priority Support"]
      },
      {
        name: "Queen's Court",
        price: "$5,000",
        features: ["Full-Service Management", "Custom Brand Voice Model", "Real-time Trend Jacking", "24/7 Dedicated Support"]
      }
    ],
    highestTierJustification: "For brands demanding the pinnacle of speed, viral reach, and hands-on expert guidance to dominate their market niche."
  },
  usp: "Unlike generalist agencies, HumlansAI operates with the specialized agility of a bumblebee, delivering high-frequency, high-impact social media strategies that guarantee visibility."
};
