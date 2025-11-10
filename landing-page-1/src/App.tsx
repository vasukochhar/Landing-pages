import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  TrendingUp, 
  Brain, 
  GraduationCap, 
  Briefcase, 
  Users, 
  Zap, 
  Shield, 
  Award, 
  MessageSquare, 
  Code, 
  Hammer,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Target,
  Workflow,
  Mic,
  Link2,
  Eye,
  Rocket,
  Globe,
  Play,
  Star,
  TrendingDown,
  BarChart3,
  Lightbulb,
  FileCheck,
  Fingerprint
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const fadeInScale = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const floatingAnimation = {
  y: [0, -20, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

export default function App() {
  const [activeFeature, setActiveFeature] = useState(0);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "Smart Job Matching & Resume AI",
      description: "Personalized resume optimization for every application using advanced LLMs to maximize your chances with tailored content that speaks to each employer.",
      color: "from-blue-500 via-blue-600 to-cyan-600",
      gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      icon: GraduationCap,
      title: "AI-Driven Upskilling & Microcredentialing",
      description: "Personalized learning paths with blockchain-verified credentials for both tech talent and tradespeople entering the AI economy.",
      color: "from-purple-500 via-purple-600 to-pink-600",
      gradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      icon: Workflow,
      title: "Agentic AI Assistants",
      description: "No-code AI agents that automate gig matching, reminders, scheduling, and feedback for seamless workflow management.",
      color: "from-orange-500 via-orange-600 to-red-600",
      gradient: "from-orange-500/10 to-red-500/10"
    }
  ];

  const uniqueFeatures = [
    {
      icon: Zap,
      title: "Agentic Workflow Automation",
      description: "Create custom AI assistants to boost productivity and automate career tasks.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Award,
      title: "Blockchain Microcredentials",
      description: "Verified, portable skill proof validated on the blockchain.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Multimodal VR Coaching",
      description: "Immersive VR experiences with real-time AI feedback.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Brain,
      title: "Unified AI Matching Engine",
      description: "Personalized career roadmaps that adapt to your growth.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Mic,
      title: "Conversational Voice AI",
      description: "Search jobs and learn through natural conversation.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Shield,
      title: "AI-First Trust & Safety",
      description: "Advanced fraud prevention and reputation scoring.",
      color: "from-red-500 to-rose-500"
    }
  ];

  const journey = [
    {
      title: "Job Board Foundation",
      description: "Built a powerful platform connecting talent with opportunities across industries.",
      icon: Briefcase,
      status: "completed",
      features: ["Smart search algorithms", "Industry categorization", "Real-time job alerts"]
    },
    {
      title: "AI-Powered Resume Tailoring",
      description: "Introduced LLM-powered resume optimization for personalized applications.",
      icon: Sparkles,
      status: "completed",
      features: ["Context-aware optimization", "ATS compatibility", "Multi-format export"]
    },
    {
      title: "Upskilling & Training Hub",
      description: "Comprehensive programs for tech talent and tradespeople.",
      icon: GraduationCap,
      status: "active",
      features: ["Personalized pathways", "Industry partnerships", "Progress tracking"]
    },
    {
      title: "Gig Economy Platform",
      description: "Instant local opportunities for labor sector workers.",
      icon: Users,
      status: "active",
      features: ["Real-time matching", "Location-based discovery", "Instant notifications"]
    },
    {
      title: "Agentic Workflow System",
      description: "No-code AI agents that automate your entire workflow.",
      icon: Workflow,
      status: "upcoming",
      features: ["Custom agent creation", "Multi-task automation", "Smart scheduling"]
    },
    {
      title: "Blockchain Credentials",
      description: "Immutable, verified skill certifications on the blockchain.",
      icon: Award,
      status: "upcoming",
      features: ["Portable credentials", "Instant verification", "Lifetime ownership"]
    },
    {
      title: "VR Training & Coaching",
      description: "Immersive hands-on learning with AI-powered feedback.",
      icon: Target,
      status: "upcoming",
      features: ["Realistic simulations", "Real-time feedback", "Performance analytics"]
    },
    {
      title: "Voice AI Interface",
      description: "Natural conversation for job search and learning.",
      icon: Mic,
      status: "upcoming",
      features: ["Multilingual support", "Voice commands", "Conversational queries"]
    },
    {
      title: "Trust & Safety AI",
      description: "Advanced fraud prevention and reputation systems.",
      icon: Shield,
      status: "upcoming",
      features: ["Identity verification", "Behavior analysis", "Reputation scoring"]
    },
    {
      title: "Global Marketplace",
      description: "Connecting talent and opportunities worldwide.",
      icon: Globe,
      status: "vision",
      features: ["Cross-border matching", "Currency support", "Time zone intelligence"]
    }
  ];

  const metrics = [
    { label: "Jobs Matched", value: "50,000+", icon: Briefcase, color: "from-blue-500 to-cyan-500" },
    { label: "Upskilling Hours", value: "100,000+", icon: Clock, color: "from-purple-500 to-pink-500" },
    { label: "Credentials Issued", value: "5,000+", icon: Award, color: "from-orange-500 to-red-500" },
    { label: "Trusted Employers", value: "1,200+", icon: Users, color: "from-green-500 to-emerald-500" }
  ];

  const testimonials = [
    {
      name: "Marcus Chen",
      role: "Software Engineer",
      company: "TechCorp",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      quote: "The AI resume tailoring helped me land my dream job. It understood exactly what each employer was looking for and tailored my experience perfectly.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "Electrician",
      company: "BuildTech Solutions",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      quote: "As a tradeswoman, I never thought AI could help me upskill. Strot's platform is a game-changer for our industry. The VR training is incredible!",
      rating: 5
    },
    {
      name: "David Rodriguez",
      role: "HR Director",
      company: "Global Innovations",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      quote: "Hiring with Strot's AI matching has reduced our time-to-hire by 60%. The quality of candidates is exceptional and the platform is incredibly intuitive.",
      rating: 5
    }
  ];

  const stats = [
    { icon: Users, label: "Active Users", value: "150K+", change: "+23%" },
    { icon: Briefcase, label: "Jobs Posted", value: "75K+", change: "+34%" },
    { icon: GraduationCap, label: "Courses Completed", value: "45K+", change: "+56%" },
    { icon: Star, label: "Avg. Rating", value: "4.9/5", change: "+0.3" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Enhanced Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="relative w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Sparkles className="w-6 h-6 text-white" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-xl blur-xl opacity-50 -z-10" />
              </div>
              <span className="text-2xl text-gray-900">Strot</span>
            </motion.div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors relative group">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#journey" className="text-gray-600 hover:text-gray-900 transition-colors relative group">
                Our Journey
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#demo" className="text-gray-600 hover:text-gray-900 transition-colors relative group">
                Demo
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900 transition-colors relative group">
                Stories
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </a>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all">
                Get Started
              </Button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Revolutionary Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
          
          {/* Animated gradient orbs */}
          <motion.div 
            className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute top-40 right-20 w-[500px] h-[500px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -30, 0],
              y: [0, 50, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.div 
            className="absolute bottom-20 left-1/2 w-[450px] h-[450px] bg-gradient-to-br from-orange-400 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
            animate={{ 
              scale: [1, 1.1, 1],
              x: [0, 40, 0],
              y: [0, -40, 0]
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Badge className="mb-8 px-6 py-3 bg-white/80 backdrop-blur-sm text-blue-700 hover:bg-white shadow-lg shadow-blue-500/20 border-2 border-blue-100">
                <Sparkles className="w-4 h-4 mr-2 inline animate-pulse" />
                Powered by Advanced AI & Multimodal LLMs
              </Badge>
            </motion.div>
            
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-8xl text-gray-900 mb-8 max-w-6xl mx-auto leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              The Future of Work Starts{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Here
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                />
              </span>
            </motion.h1>

            <motion.p 
              className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              AI-powered career matching, personalized learning, and instant gig opportunities for tech talent, tradespeople, and labor workers in the future economy.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
              variants={stagger}
              initial="initial"
              animate="animate"
            >
              <motion.div variants={fadeInUp}>
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-10 py-7 text-lg shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all group">
                  Find Jobs Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <Button size="lg" variant="outline" className="px-10 py-7 text-lg border-2 border-gray-300 hover:border-purple-500 hover:bg-purple-50 transition-all group">
                  Discover Learning
                  <GraduationCap className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <Button size="lg" variant="outline" className="px-10 py-7 text-lg border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                  Hire Smarter
                  <Users className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-24 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white max-w-6xl mx-auto group">
              <img 
                src="https://images.unsplash.com/photo-1758873268663-5a362616b5a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjI3NjMwMTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Diverse team collaboration"
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Floating stats on image */}
              <motion.div 
                className="absolute top-8 left-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl"
                animate={floatingAnimation}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl text-gray-900">150K+</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl"
                animate={floatingAnimation}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl text-gray-900">4.9/5</div>
                    <div className="text-sm text-gray-600">User Rating</div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20 blur-3xl" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronRight className="w-8 h-8 text-gray-400 rotate-90" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <stat.icon className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  <div className="text-4xl text-gray-900">{stat.value}</div>
                </div>
                <div className="text-gray-600 mb-1">{stat.label}</div>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.change}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Journey Section */}
      <section id="journey" className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-24"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 hover:from-purple-200 hover:to-pink-200 shadow-lg">
                <Rocket className="w-4 h-4 mr-2 inline" />
                From Vision to Reality
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-gray-900 mb-8">
              Our Journey to the Future
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transforming work with AI — from simple job boards to a comprehensive ecosystem that empowers everyone in the future economy.
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Timeline line - animated gradient */}
            <motion.div 
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-lg"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
            />

            <div className="space-y-24">
              {journey.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right lg:pr-20' : 'lg:text-left lg:pl-20'}`}>
                    <Card className={`p-10 hover:shadow-2xl transition-all duration-500 border-2 group relative overflow-hidden ${
                      item.status === 'completed' ? 'border-green-200 hover:border-green-400 hover:shadow-green-500/20' :
                      item.status === 'active' ? 'border-blue-200 hover:border-blue-400 hover:shadow-blue-500/20' :
                      item.status === 'upcoming' ? 'border-purple-200 hover:border-purple-400 hover:shadow-purple-500/20' :
                      'border-orange-200 hover:border-orange-400 hover:shadow-orange-500/20'
                    }`}>
                      {/* Background gradient */}
                      <motion.div 
                        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                          item.status === 'completed' ? 'bg-gradient-to-br from-green-50 to-emerald-50' :
                          item.status === 'active' ? 'bg-gradient-to-br from-blue-50 to-cyan-50' :
                          item.status === 'upcoming' ? 'bg-gradient-to-br from-purple-50 to-pink-50' :
                          'bg-gradient-to-br from-orange-50 to-red-50'
                        }`}
                        initial={{ scale: 0.8, rotate: 5 }}
                        whileHover={{ scale: 1, rotate: 0 }}
                      />
                      
                      <div className="relative z-10">
                        <div className={`flex items-start gap-6 ${index % 2 === 0 ? 'lg:flex-row-reverse lg:text-right' : 'lg:flex-row lg:text-left'}`}>
                          <div className={`flex-shrink-0 w-20 h-20 rounded-3xl bg-gradient-to-br ${
                            item.status === 'completed' ? 'from-green-500 to-emerald-500 shadow-lg shadow-green-500/30' :
                            item.status === 'active' ? 'from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30' :
                            item.status === 'upcoming' ? 'from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30' :
                            'from-orange-500 to-red-500 shadow-lg shadow-orange-500/30'
                          } flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                            <item.icon className="w-10 h-10 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                              <Badge className={`${
                                item.status === 'completed' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                                item.status === 'active' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                                item.status === 'upcoming' ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' :
                                'bg-orange-100 text-orange-700 hover:bg-orange-200'
                              } capitalize px-4 py-1`}>
                                {item.status === 'completed' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                {item.status === 'active' && <Zap className="w-3 h-3 mr-1" />}
                                {item.status === 'upcoming' && <Clock className="w-3 h-3 mr-1" />}
                                {item.status === 'vision' && <Eye className="w-3 h-3 mr-1" />}
                                {item.status}
                              </Badge>
                            </div>
                            <h3 className="text-2xl text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 group-hover:bg-clip-text transition-all">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                              {item.description}
                            </p>
                            <ul className={`space-y-2 ${index % 2 === 0 ? 'lg:ml-auto lg:text-right' : ''}`}>
                              {item.features.map((feature, idx) => (
                                <li key={idx} className={`flex items-center gap-2 text-sm text-gray-600 ${index % 2 === 0 ? 'lg:flex-row-reverse lg:justify-end' : ''}`}>
                                  <div className={`w-2 h-2 rounded-full ${
                                    item.status === 'completed' ? 'bg-green-500' :
                                    item.status === 'active' ? 'bg-blue-500' :
                                    item.status === 'upcoming' ? 'bg-purple-500' :
                                    'bg-orange-500'
                                  }`} />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Center dot with pulse animation */}
                  <motion.div 
                    className="hidden lg:block absolute left-1/2 w-6 h-6 rounded-full bg-white border-4 transform -translate-x-1/2 shadow-lg z-10"
                    style={{
                      borderColor: item.status === 'completed' ? '#10b981' :
                                   item.status === 'active' ? '#3b82f6' : 
                                   item.status === 'upcoming' ? '#a855f7' :
                                   '#f97316'
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 200 }}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: item.status === 'completed' ? '#10b981' :
                                       item.status === 'active' ? '#3b82f6' : 
                                       item.status === 'upcoming' ? '#a855f7' :
                                       '#f97316'
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.div>

                  {/* Connector line from dot to card */}
                  <motion.div 
                    className={`hidden lg:block absolute top-1/2 ${index % 2 === 0 ? 'left-1/2 right-1/2' : 'right-1/2 left-1/2'} h-0.5 bg-gradient-to-r ${
                      item.status === 'completed' ? 'from-green-500' :
                      item.status === 'active' ? 'from-blue-500' :
                      item.status === 'upcoming' ? 'from-purple-500' :
                      'from-orange-500'
                    } to-transparent`}
                    style={{
                      width: '10%',
                      marginLeft: index % 2 === 0 ? '3px' : 'auto',
                      marginRight: index % 2 === 0 ? 'auto' : '3px'
                    }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.5 }}
                    style={{ transformOrigin: index % 2 === 0 ? 'left' : 'right' }}
                  />

                  <div className="hidden lg:block w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section id="demo" className="py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        {/* Animated background */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-full opacity-30"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
            backgroundSize: '100% 100%'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 px-6 py-3 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 border border-white/20">
                <Play className="w-4 h-4 mr-2 inline" />
                See AI in Action
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-white mb-8">
              Experience the Future
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Watch how our AI transforms job search, hiring, and learning in real-time. From resume optimization to VR training.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 bg-gradient-to-br from-gray-800 to-gray-900 aspect-video group cursor-pointer">
              {/* Video placeholder */}
              <img 
                src="https://images.unsplash.com/photo-1717323454555-f053c31ff4b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkaWdpdGFsJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2Mjc2MzAxNHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Demo Interface"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Play button */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="w-24 h-24 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl group-hover:bg-white transition-colors">
                  <Play className="w-10 h-10 text-blue-600 ml-1" fill="currentColor" />
                </div>
              </motion.div>

              {/* Floating feature badges */}
              <motion.div 
                className="absolute top-6 left-6 bg-white/90 backdrop-blur-md rounded-xl px-4 py-2 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-900">AI Resume Tailoring</span>
                </div>
              </motion.div>

              <motion.div 
                className="absolute top-6 right-6 bg-white/90 backdrop-blur-md rounded-xl px-4 py-2 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-900">VR Training</span>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md rounded-xl px-4 py-2 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-gray-900">Agentic AI</span>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md rounded-xl px-4 py-2 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-900">Blockchain Credentials</span>
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Button size="lg" variant="outline" className="px-10 py-6 text-lg border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 transition-all">
              Request Full Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* AI Features Section */}
      <section id="features" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-24"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 px-6 py-3 bg-blue-100 text-blue-700 hover:bg-blue-200 shadow-lg">
                <Brain className="w-4 h-4 mr-2 inline" />
                Core AI Capabilities
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-gray-900 mb-8">
              How AI Enhances Everything
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Leveraging cutting-edge LLMs and multimodal AI to revolutionize how people find work, learn skills, and grow careers.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className={`p-10 h-full hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-transparent group cursor-pointer relative overflow-hidden`}>
                  {/* Animated gradient background */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />
                  
                  <div className="relative z-10">
                    <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                      <feature.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl text-gray-900 mb-5 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Hover arrow */}
                  <motion.div
                    className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <ArrowRight className="w-6 h-6 text-blue-600" />
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Features Grid */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-24"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 px-6 py-3 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 text-purple-700 hover:from-blue-200 hover:via-purple-200 hover:to-pink-200 shadow-lg">
                <Zap className="w-4 h-4 mr-2 inline" />
                Next-Generation Features
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-gray-900 mb-8">
              Beyond Traditional Platforms
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From blockchain credentials to VR coaching — we're not just building for today, we're creating the future of work.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {uniqueFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -12, transition: { duration: 0.2 } }}
              >
                <Card className="p-8 h-full bg-white border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 group-hover:bg-clip-text">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience Section - Enhanced */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-24"
          >
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-gray-900 mb-8">
              Built for Everyone
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're in tech, trades, or labor — we have the tools to accelerate your career in the AI economy.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Code,
                title: "Tech Talent",
                description: "AI-powered resume optimization, personalized job matching, and continuous upskilling in emerging technologies.",
                features: ["Smart resume tailoring with LLMs", "AI-driven learning paths", "Career growth analytics", "Remote opportunity matching"],
                color: "from-blue-600 to-cyan-600",
                bgColor: "from-blue-50 to-cyan-50"
              },
              {
                icon: Hammer,
                title: "Tradespeople",
                description: "Upskilling programs designed for the AI economy, with hands-on VR learning and verified credentials.",
                features: ["VR-based skill training", "Blockchain credentials", "Industry-specific pathways", "Safety certifications"],
                color: "from-purple-600 to-pink-600",
                bgColor: "from-purple-50 to-pink-50"
              },
              {
                icon: Users,
                title: "Labor Workers",
                description: "Instant access to local gig opportunities with AI-powered matching and workflow assistants.",
                features: ["Immediate local gig matching", "AI scheduling assistants", "Payment protection", "Reputation building"],
                color: "from-orange-600 to-red-600",
                bgColor: "from-orange-50 to-red-50"
              }
            ].map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-10 h-full border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden relative group">
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${audience.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${audience.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <audience.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl text-gray-900 mb-5">{audience.title}</h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                      {audience.description}
                    </p>
                    <ul className="space-y-3">
                      {audience.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Section - Enhanced */}
      <section className="py-32 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10"
            animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-white rounded-full filter blur-3xl opacity-10"
            animate={{ scale: [1, 1.3, 1], x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-white mb-8">
              Making Real Impact
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Numbers that showcase our commitment to transforming careers with AI innovation
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-8 bg-white/10 backdrop-blur-xl border-2 border-white/20 hover:bg-white/20 transition-all group">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${metric.color} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                    <metric.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-5xl text-white mb-3 text-center">{metric.value}</div>
                  <div className="text-white/90 text-center text-lg">{metric.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Enhanced */}
      <section id="testimonials" className="py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="text-center mb-24"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 px-6 py-3 bg-green-100 text-green-700 hover:bg-green-200 shadow-lg">
                <MessageSquare className="w-4 h-4 mr-2 inline" />
                Success Stories
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-gray-900 mb-8">
              Real People, Real Results
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from workers and employers who've transformed their careers and hiring with Strot's AI platform.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-10 h-full border-2 border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    
                    <p className="text-gray-600 italic mb-8 text-lg leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover ring-4 ring-gray-100 group-hover:ring-blue-100 transition-all"
                      />
                      <div>
                        <div className="text-gray-900 mb-1">{testimonial.name}</div>
                        <div className="text-sm text-gray-600">{testimonial.role}</div>
                        <div className="text-xs text-gray-500">{testimonial.company}</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Feature Showcase */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 px-6 py-3 bg-blue-100 text-blue-700 hover:bg-blue-200 shadow-lg">
                <GraduationCap className="w-4 h-4 mr-2 inline" />
                AI Learning Platform
              </Badge>
              <h2 className="text-5xl lg:text-6xl text-gray-900 mb-8 leading-tight">
                Education That Drives the Future Forward
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Our AI-powered learning services adapt to your pace, style, and career goals. Whether you're in tech or trades, we provide personalized pathways to success in the AI economy.
              </p>
              <ul className="space-y-6 mb-10">
                {[
                  {
                    title: "Personalized Learning Paths",
                    description: "AI analyzes your skills and creates custom curricula",
                    icon: Brain
                  },
                  {
                    title: "Multimodal Learning",
                    description: "Text, video, VR, and hands-on practice combined",
                    icon: Target
                  },
                  {
                    title: "Verified Credentials",
                    description: "Blockchain-backed certificates employers trust",
                    icon: Award
                  }
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start gap-4 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-gray-900 text-lg mb-2">{item.title}</div>
                      <div className="text-gray-600">{item.description}</div>
                    </div>
                  </motion.li>
                ))}
              </ul>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-10 py-6 text-lg shadow-xl shadow-blue-500/30 group">
                Explore Learning Paths
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1755548413928-4aaeba7c740e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMG9uJTIwbGVhcm5pbmclMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjI3NjI2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Learning and Training"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl opacity-20 blur-3xl" />
              <div className="absolute -top-8 -left-8 w-40 h-40 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl opacity-20 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600 rounded-full filter blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-5xl lg:text-7xl text-white mb-8 leading-tight">
              Ready to Transform Your Career?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-gray-300 mb-14 max-w-3xl mx-auto leading-relaxed">
              Join thousands of workers and employers who are already using AI to find better opportunities, develop new skills, and build the future of work.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-10 py-7 text-lg shadow-2xl group">
                Join as Worker
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="px-10 py-7 text-lg border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all">
                Hire with Strot
              </Button>
              <Button size="lg" variant="outline" className="px-10 py-7 text-lg border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all">
                Start Learning
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative max-w-md mx-auto mb-16">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1758876019673-704b039d405c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBzdWNjZXNzJTIwZ3Jvd3RofGVufDF8fHx8MTc2Mjc2MjYwM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Career Growth"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-gray-400 mb-6 text-lg">Stay updated with our latest AI features and opportunities</p>
              <div className="flex gap-4 max-w-lg mx-auto">
                <input 
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm text-lg"
                />
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 text-lg shadow-xl">
                  Subscribe
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl text-white">Strot</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                AI-powered platform for jobs, learning, and gigs in the future economy. Empowering tech talent, tradespeople, and labor workers worldwide.
              </p>
              <div className="flex gap-4">
                <Button size="sm" variant="outline" className="border-gray-700 text-gray-400 hover:text-white hover:border-white">
                  <MessageSquare className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="border-gray-700 text-gray-400 hover:text-white hover:border-white">
                  <Link2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div>
              <h4 className="text-white mb-6 text-lg">For Workers</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Jobs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Learning Paths</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gig Opportunities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Get Credentials</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-6 text-lg">For Employers</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Post Jobs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Matching</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-6 text-lg">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Journey</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">
              © 2025 Strot. All rights reserved. Powered by AI.
            </p>
            <div className="flex gap-8 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
