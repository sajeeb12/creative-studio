import { FeaturedWork, Insight, Person, Service } from "../interfaces/studio.model";

export const CLIENTS_IMG = ['google-wordmark.svg', 'meta.svg', 'microsoft.svg', 'netflix-wordmark.svg', 'amazon-q.svg', 'stripe_wordmark.svg'];

export const SERVICES : Service[] = [
    {
        title:"Branding",
        description:"Visual identities that resonate and endure across all digital and physical mediums.",
        imgSrc:"branding.svg"
    },
    {
        title:"Web Development",
        description:"Custom web solutions that seamlessly integrate design, functionality, and performance.",
        imgSrc:"design.svg"
    },
    {
        title:"Advertising",
        description:"Strategic campaigns that amplify your brand's reach and impact across digital platforms.",
        imgSrc:"advertising.svg"
    },
    {
        title:"Digital Marketing",
        description:"Data-driven strategies that enhance online visibility, engagement, and conversion rates.",
        imgSrc:"digital.svg"
    }
]

export const FEATURED_WORKS : FeaturedWork[] = [
    {
        type:"Fintech",
        title:"Aura Banking",
        imgSrc:"fintech.svg"
    },
    {
        type:"E-commerce",
        title:"Vogue Sphere",
        imgSrc:"e-com.svg"
    },
    {
        type:"Sustainability",
        title:"Eco-Trace",
        imgSrc:"sustain.svg"
    }
]

export const ROADMAP_STEPS = [
  {
    id: "01",
    title: "Discovery",
    description: "In-depth research and auditing to understand your brand's unique DNA."
  },
  {
    id: "02",
    title: "Strategy",
    description: "Defining goals, user personas, and a comprehensive digital blueprint."
  },
  {
    id: "03",
    title: "Design",
    description: "Translating strategy into high-fidelity visuals and interactive prototypes."
  },
  {
    id: "04",
    title: "Delivery",
    description: "Rigorous testing followed by seamless deployment and ongoing support."
  }
];

export const SUMMARY_POINTS = [
    {
        value: "10+",
        label: "YEARS OF EXPERIENCE"
    },
    {
        value: "500+",
        label: "SUCCESSFUL PROJECTS"
    },
    {
        value: "50+",
        label: "INDUSTRY AWARDS"
    }
]

export const SUCCESS_STORIES = [
    {
        quote: "Working with Creative Studio transformed our online presence. Their strategic insight and design precision are unmatched in the industry.",
        name: "Sarah Johnson",
        title: "CEO, Tech Innovators",
        imgSrc: "sarah.svg"
    },
    {
        quote: "The team at Creative Studio brought our vision to life with unparalleled creativity and professionalism. Our brand has never looked better.",
        name: "Michael Lee",
        title: "Founder, Eco Solutions",
        imgSrc: "sarah.svg"
    },
    {
        quote: "From concept to execution, Creative Studio exceeded our expectations. Their innovative approach has significantly boosted our market presence.",
        name: "Emily Davis",
        title: "Marketing Director, FinTech Global",
        imgSrc: "sarah.svg"
    }
];

export const PERSONS : Person[] = [
    {
        name:"Julian Vance",
        title:"Creative Director",
        imgSrc:"julian.svg"
    },
    {
        name:"Sophia Chen",
        title:"Head of Engineering",
        imgSrc:"sophia.svg"
    },
    {
        name:"Alex Mercer",
        title:"Strategy Lead",
        imgSrc:"alex.svg"
    }
]

export const INSIGHTS : Insight[] = [
    {
        title:"The Future of Minimalism in 2026",
        description:"How emerging technologies are redefining the boundaries of minimalist digital design.",
        imgSrc:"laptop.svg",
        date:"April 10, 2026"
    },
    {
        title:"Integrating AI in Creative Workflows",
        description:"Exploring the synergy between human creativity and machine intelligence in branding.",
        imgSrc:"ai.svg",
        date:"May 12, 2024"
    },
    {
        title:"Scaling Global Identity Systems",
        description:"Best practices for maintaining brand consistency across international markets.",
        imgSrc:"table.svg",
        date:"May 15, 2024"
    }
]