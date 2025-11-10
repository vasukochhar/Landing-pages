import { motion } from 'framer-motion';
import { Bot, Award, Boxes, Mic, Target, ShieldCheck } from 'lucide-react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <Bot size={28} />,
      title: 'AI Assistant Delegation',
      description: 'Automate job applications, schedule interviews, and manage your career pipeline with intelligent AI agents.',
      color: '#667eea',
    },
    {
      icon: <Award size={28} />,
      title: 'Blockchain Microcredentials',
      description: 'Earn verified digital badges for every skill mastered, stored securely on the blockchain and recognized globally.',
      color: '#10b981',
    },
    {
      icon: <Boxes size={28} />,
      title: 'Immersive Learning',
      description: 'Practice real-world scenarios in VR/AR environments with AI coaches providing instant feedback and guidance.',
      color: '#f59e0b',
    },
    {
      icon: <Target size={28} />,
      title: 'Personalized Matching',
      description: 'AI analyzes your skills, goals, and preferences to create custom career roadmaps and gig opportunities.',
      color: '#8b5cf6',
    },
    {
      icon: <Mic size={28} />,
      title: 'Conversational Voice AI',
      description: 'Search for jobs, learn new skills, and get career advice through natural voice conversations powered by advanced AI.',
      color: '#ec4899',
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Trust & Safety AI',
      description: 'Automated user verification, fraud detection, and transparent reputation systems keep the platform secure for everyone.',
      color: '#06b6d4',
    },
  ];

  return (
    <section className="features" id="features">
      <div className="features-container">
        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Platform Features</h2>
          <p className="section-subtitle">
            Everything you need to succeed in the AI-powered economy
          </p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div
                className="feature-icon-wrapper"
                style={{ background: `${feature.color}15` }}
              >
                <div className="feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <button className="feature-learn-more">
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="features-carousel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="carousel-header">
            <h3 className="carousel-title">See It In Action</h3>
            <div className="carousel-controls">
              <button className="carousel-btn">←</button>
              <button className="carousel-btn">→</button>
            </div>
          </div>
          <div className="carousel-content">
            <div className="carousel-item active">
              <div className="carousel-image">
                <div className="placeholder-image">
                  <Bot size={64} />
                  <p>AI Matching Demo</p>
                </div>
              </div>
              <div className="carousel-info">
                <h4>Intelligent Job Matching</h4>
                <p>Watch how our AI analyzes thousands of opportunities to find your perfect match in seconds.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
