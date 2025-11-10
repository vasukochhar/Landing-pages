import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, Building2 } from 'lucide-react';
import './CTASection.css';

const CTASection = () => {
  const userTypes = [
    {
      icon: <Briefcase size={32} />,
      title: 'Workers & Freelancers',
      description: 'Find your next gig, automate applications, and grow your career with AI',
      cta: 'Explore Jobs',
      color: '#667eea',
    },
    {
      icon: <GraduationCap size={32} />,
      title: 'Learners & Upskilers',
      description: 'Master new skills with VR training and earn blockchain-verified credentials',
      cta: 'Start Learning',
      color: '#10b981',
    },
    {
      icon: <Building2 size={32} />,
      title: 'Employers',
      description: 'Hire smarter with AI-powered matching and automated candidate screening',
      cta: 'Hire Talent',
      color: '#f59e0b',
    },
  ];

  return (
    <section className="cta-section">
      <div className="cta-container">
        <motion.div
          className="cta-hero"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="cta-title">Ready to Transform Your Future?</h2>
          <p className="cta-subtitle">
            Join thousands of professionals already leveraging AI to advance their careers
          </p>
          <div className="cta-buttons">
            <button className="btn-primary btn-large">
              Get Started Free
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary btn-large">
              Schedule a Demo
            </button>
          </div>
        </motion.div>

        <div className="user-types-grid">
          {userTypes.map((type, index) => (
            <motion.div
              key={type.title}
              className="user-type-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div
                className="user-type-icon"
                style={{ background: `${type.color}15`, color: type.color }}
              >
                {type.icon}
              </div>
              <h3 className="user-type-title">{type.title}</h3>
              <p className="user-type-description">{type.description}</p>
              <button
                className="user-type-cta"
                style={{ color: type.color }}
              >
                {type.cta} →
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="demo-section"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="demo-content">
            <div className="demo-text">
              <h3 className="demo-title">See Strot in Action</h3>
              <p className="demo-description">
                Watch our 2-minute demo to discover how AI can revolutionize your career journey
              </p>
              <button className="demo-button">
                <div className="play-icon">▶</div>
                Watch Demo Video
              </button>
            </div>
            <div className="demo-visual">
              <div className="demo-placeholder">
                <div className="demo-play">
                  <div className="play-circle">
                    <ArrowRight size={32} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="footer">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-text">Strot</span>
                <span className="logo-badge">AI</span>
              </div>
              <p className="footer-tagline">
                Empowering careers through AI innovation
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Platform</h4>
                <a href="#features">Features</a>
                <a href="#ai-powers">How It Works</a>
                <a href="#journey">Our Journey</a>
              </div>
              <div className="footer-column">
                <h4>Resources</h4>
                <a href="#">Documentation</a>
                <a href="#">API</a>
                <a href="#">Support</a>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#">About</a>
                <a href="#">Careers</a>
                <a href="#">Contact</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Strot AI. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default CTASection;
