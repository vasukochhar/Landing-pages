// Enhanced Mock Data for Strot AI Landing Page

export const mockData = {
  hero: {
    badge: "The Future of Work is Here",
    title: "AI-Powered Platform Revolutionizing Job Search, Hiring & Upskilling",
    subtitle: "From traditional job boards to an intelligent ecosystem. Empowering technical professionals, tradespeople, and the labor workforce with AI-driven matching, personalized learning, and instant gig opportunities.",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    stats: [
      { value: "98%", label: "Match Success" },
      { value: "50K+", label: "Jobs Filled" },
      { value: "24/7", label: "AI Support" }
    ]
  },

  journey: [
    {
      title: "The Problem",
      description: "Traditional job boards failed to connect the right talent with the right opportunities. Workers struggled to find jobs, employers wasted time on unqualified candidates, and skills gaps continued to widen.",
      icon: "AlertCircle",
      type: "problem"
    },
    {
      title: "The Vision",
      description: "We envisioned a platform where AI understands your skills, aspirations, and potential. Where learning happens in real-time, credentials are instantly verifiable, and every worker—from software engineers to electricians—has equal access to opportunities.",
      icon: "Lightbulb",
      type: "vision"
    },
    {
      title: "The Transformation",
      description: "Built an AI-first ecosystem powered by GPT-5, Claude 4, and multimodal solutions. Integrated blockchain credentials, VR/AR learning, and voice-first interfaces to make job search, hiring, and upskilling seamless for everyone.",
      icon: "Zap",
      type: "transformation"
    },
    {
      title: "The Impact Today",
      description: "Thousands of workers finding better jobs faster. Employers cutting hiring time by 80%. Tradespeople accessing instant gig opportunities. AI-powered learning closing skills gaps in weeks, not years.",
      icon: "TrendingUp",
      type: "impact"
    }
  ],

  coreFeatures: [
    {
      icon: "FileText",
      title: "AI-Tailored Resumes Per Job",
      description: "Our AI analyzes each job posting and automatically customizes your resume to highlight the most relevant skills and experience. One click, perfect match every time.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
      benefits: [
        "Auto-optimize for ATS systems",
        "Highlight relevant keywords",
        "Custom cover letters generated",
        "A/B testing for best results"
      ]
    },
    {
      icon: "Brain",
      title: "Intelligent Job Matching",
      description: "Advanced AI algorithms analyze your skills, experience, preferences, and career goals to match you with opportunities you'll love—before you even search.",
      image: "https://images.unsplash.com/photo-1758691737246-95bf8f09a997",
      benefits: [
        "Real-time opportunity alerts",
        "Skills gap analysis",
        "Salary insights & negotiation tips",
        "Culture fit predictions"
      ]
    },
    {
      icon: "GraduationCap",
      title: "Adaptive Learning & Upskilling",
      description: "Multimodal AI coaching with VR/AR simulations. Learn technical skills or trade crafts through immersive environments with real-time feedback and certification.",
      image: "https://images.pexels.com/photos/4012966/pexels-photo-4012966.jpeg",
      benefits: [
        "Personalized learning paths",
        "VR hands-on practice",
        "AI mentor available 24/7",
        "Blockchain verified certificates"
      ]
    },
    {
      icon: "Briefcase",
      title: "Instant Gig Marketplace",
      description: "Labor and trades workers: Find local gigs instantly. From plumbing to electrical work, connect with customers who need your skills right now.",
      image: "https://images.unsplash.com/photo-1659353587228-5dbbebb5d98f",
      benefits: [
        "Immediate local opportunities",
        "Verified customer reviews",
        "Instant payment processing",
        "AI route optimization"
      ]
    },
    {
      icon: "Users",
      title: "Smart Hiring & Feedback",
      description: "Employers: AI pre-screens candidates, schedules interviews, and provides feedback. Reduce hiring time from months to days with intelligent automation.",
      image: "https://images.unsplash.com/photo-1760611656007-f767a8082758",
      benefits: [
        "Automated candidate screening",
        "Bias-free evaluations",
        "Interview scheduling AI",
        "Real-time analytics dashboard"
      ]
    },
    {
      icon: "Mic",
      title: "Voice-First Experience",
      description: "Search for jobs, apply, learn, and get hired—all through natural conversation. Powered by ElevenLabs and Whisper for seamless voice interactions.",
      image: "https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg",
      benefits: [
        "Hands-free job search",
        "Voice-guided applications",
        "Audio learning modules",
        "Multi-language support"
      ]
    }
  ],

  technologies: [
    { name: "GPT-5", category: "AI Models", icon: "Sparkles" },
    { name: "Claude 4", category: "AI Models", icon: "Brain" },
    { name: "LangGraph", category: "Workflows", icon: "Workflow" },
    { name: "CrewAI", category: "Agents", icon: "Users" },
    { name: "Polygon", category: "Blockchain", icon: "ShieldCheck" },
    { name: "Unity/Unreal", category: "VR/AR", icon: "Glasses" },
    { name: "ElevenLabs", category: "Voice AI", icon: "Mic" },
    { name: "Whisper", category: "Speech", icon: "MessageCircle" }
  ],

  useCases: [
    {
      audience: "Software Engineers",
      icon: "Code",
      description: "AI matches you with remote/hybrid opportunities, customizes your resume for each application, and provides coding interview prep.",
      image: "https://images.pexels.com/photos/4012966/pexels-photo-4012966.jpeg"
    },
    {
      audience: "Tradespeople",
      icon: "Wrench",
      description: "Find local gigs instantly, get verified credentials on blockchain, and access VR training for new tools and techniques.",
      image: "https://images.unsplash.com/photo-1659353587228-5dbbebb5d98f"
    },
    {
      audience: "Career Changers",
      icon: "RefreshCw",
      description: "AI analyzes your transferable skills, recommends new career paths, and creates personalized upskilling roadmaps with certification.",
      image: "https://images.pexels.com/photos/733856/pexels-photo-733856.jpeg"
    },
    {
      audience: "Employers",
      icon: "Building",
      description: "Post jobs, let AI pre-screen and rank candidates, schedule interviews automatically, and reduce time-to-hire by 80%.",
      image: "https://images.unsplash.com/photo-1760611656007-f767a8082758"
    }
  ],

  testimonials: [
    {
      name: "Marcus Chen",
      role: "Full-Stack Developer",
      company: "Tech Startup",
      avatar: "MC",
      quote: "Strot's AI tailored my resume for 15 different companies in minutes. I got 12 interviews and 3 offers. The match quality was incredible.",
      rating: 5,
      metric: "3 offers in 2 weeks"
    },
    {
      name: "Sarah Martinez",
      role: "Electrician",
      company: "Self-Employed",
      avatar: "SM",
      quote: "The gig marketplace changed my life. I get 5-10 local jobs every week, all verified clients. The VR training helped me learn solar panel installation.",
      rating: 5,
      metric: "10 gigs/week"
    },
    {
      name: "David Kim",
      role: "Career Changer",
      company: "Now: Data Analyst",
      avatar: "DK",
      quote: "From retail manager to data analyst in 4 months. The AI learning path was personalized, the VR labs were engaging, and the credential helped me land my dream job.",
      rating: 5,
      metric: "Career switch in 4 months"
    },
    {
      name: "Jennifer Lopez",
      role: "HR Director",
      company: "Fortune 500",
      avatar: "JL",
      quote: "We reduced our hiring time from 45 days to 7 days. The AI screening is accurate, unbiased, and saves our team 30 hours per week.",
      rating: 5,
      metric: "85% time saved"
    }
  ],

  metrics: [
    { value: "50K+", label: "Jobs Filled", subtext: "Across 180+ countries" },
    { value: "15K+", label: "Verified Credentials", subtext: "Blockchain secured" },
    { value: "100K+", label: "Learning Hours", subtext: "VR & AI powered" },
    { value: "98%", label: "Match Satisfaction", subtext: "AI accuracy" },
    { value: "80%", label: "Faster Hiring", subtext: "For employers" },
    { value: "5K+", label: "Daily Gigs", subtext: "Local opportunities" }
  ],

  ctaSections: [
    {
      audience: "Job Seekers",
      title: "Find Your Dream Job Today",
      description: "Let AI match you with opportunities that align with your skills and aspirations.",
      button: "Start Job Search",
      icon: "Search",
      color: "primary"
    },
    {
      audience: "Employers",
      title: "Hire Smarter, Not Harder",
      description: "Post once, let AI handle screening, scheduling, and candidate ranking.",
      button: "Post a Job",
      icon: "Briefcase",
      color: "secondary"
    },
    {
      audience: "Learners",
      title: "Upskill for the AI Economy",
      description: "Get personalized learning paths with VR training and blockchain certificates.",
      button: "Start Learning",
      icon: "GraduationCap",
      color: "accent"
    }
  ],

  faqs: [
    {
      question: "How does AI tailor my resume for each job?",
      answer: "Our AI analyzes the job description, identifies key requirements and keywords, then restructures your resume to emphasize the most relevant experience and skills. It's optimized for both ATS systems and human recruiters."
    },
    {
      question: "Is the learning platform suitable for tradespeople?",
      answer: "Absolutely! We offer VR/AR training for trades like electrical, plumbing, HVAC, and construction. Practice in virtual environments before doing real work, and earn blockchain-verified credentials."
    },
    {
      question: "How do gig workers get paid?",
      answer: "Payments are processed instantly upon job completion through our secure platform. Workers can withdraw funds immediately or schedule regular deposits."
    },
    {
      question: "What makes your AI matching better than other platforms?",
      answer: "We use GPT-5 and Claude 4 to understand context, not just keywords. Our AI considers your career trajectory, learning patterns, culture fit preferences, and even communication style to find truly compatible opportunities."
    }
  ]
};