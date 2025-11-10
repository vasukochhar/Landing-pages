import { motion } from 'framer-motion';
import { Quote, Star, TrendingUp, Users, Award, Clock } from 'lucide-react';
import './SocialProof.css';

const SocialProof = () => {
  const testimonials = [
    {
      name: 'Marcus Johnson',
      role: 'Electrician',
      avatar: '👷',
      quote: 'The VR training helped me master new techniques before stepping on site. My clients love the blockchain-verified credentials.',
      rating: 5,
    },
    {
      name: 'Sarah Chen',
      role: 'Software Developer',
      avatar: '👩‍💻',
      quote: 'AI-powered resume tailoring landed me three interviews in one week. The voice search feature is a game changer.',
      rating: 5,
    },
    {
      name: 'David Martinez',
      role: 'Plumber',
      avatar: '🔧',
      quote: 'Finding local gigs has never been easier. The AI matches me with jobs that fit my schedule and pay what I deserve.',
      rating: 5,
    },
    {
      name: 'Emily Thompson',
      role: 'Hiring Manager',
      avatar: '💼',
      quote: 'Strot reduced our hiring time by 60%. The AI pre-screens candidates perfectly, and blockchain credentials ensure authenticity.',
      rating: 5,
    },
  ];

  const metrics = [
    { icon: <Users size={24} />, value: '50K+', label: 'Active Users' },
    { icon: <TrendingUp size={24} />, value: '100K+', label: 'Gigs Completed' },
    { icon: <Award size={24} />, value: '25K+', label: 'Skills Certified' },
    { icon: <Clock size={24} />, value: '500K+', label: 'Learning Hours' },
  ];

  const partners = [
    { name: 'OpenAI', logo: '🤖' },
    { name: 'Anthropic', logo: '🧠' },
    { name: 'Polygon', logo: '🔗' },
    { name: 'Unity', logo: '🎮' },
  ];

  return (
    <section className="social-proof" id="social-proof">
      <div className="social-proof-container">
        <motion.div
          className="social-proof-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Trusted by Thousands</h2>
          <p className="section-subtitle">
            Join workers and employers transforming their careers with AI
          </p>
        </motion.div>

        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              className="metric-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="metric-icon">{metric.icon}</div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Quote className="quote-icon" size={32} />
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="partners-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="partners-title">Powered By Industry Leaders</h3>
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                className="partner-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <div className="partner-logo">{partner.logo}</div>
                <div className="partner-name">{partner.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;
