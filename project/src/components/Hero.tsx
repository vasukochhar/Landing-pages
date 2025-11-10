import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Sparkles size={16} />
            <span>AI-First Platform for the Future of Work</span>
          </motion.div>

          <h1 className="hero-title">
            Reshaping Careers with
            <span className="gradient-text"> Intelligent AI</span>
          </h1>

          <p className="hero-subtitle">
            From job board to AI powerhouse. Strot revolutionizes how you find work,
            get hired, and upskill—powered by cutting-edge AI, blockchain credentials,
            and immersive learning for technical professionals and tradespeople alike.
          </p>

          <div className="hero-cta">
            <button className="btn-primary btn-large">
              Get Started Free
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary btn-large">
              <Play size={20} />
              Watch Demo
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">50K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat">
              <div className="stat-value">100K+</div>
              <div className="stat-label">Gigs Completed</div>
            </div>
            <div className="stat">
              <div className="stat-value">25K+</div>
              <div className="stat-label">Skills Certified</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="visual-grid">
            <motion.div
              className="visual-card card-1"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <div className="card-icon">🤖</div>
              <div className="card-title">AI Matching</div>
              <div className="card-description">Personalized job recommendations</div>
            </motion.div>

            <motion.div
              className="visual-card card-2"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.2, ease: "easeInOut" }}
            >
              <div className="card-icon">🎓</div>
              <div className="card-title">VR Training</div>
              <div className="card-description">Immersive skill development</div>
            </motion.div>

            <motion.div
              className="visual-card card-3"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.4, ease: "easeInOut" }}
            >
              <div className="card-icon">🔗</div>
              <div className="card-title">Blockchain Verified</div>
              <div className="card-description">Portable credentials</div>
            </motion.div>

            <motion.div
              className="visual-card card-4"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.6, ease: "easeInOut" }}
            >
              <div className="card-icon">🎙️</div>
              <div className="card-title">Voice AI</div>
              <div className="card-description">Natural conversations</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
