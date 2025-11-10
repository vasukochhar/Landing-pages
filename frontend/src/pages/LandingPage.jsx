import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Brain, Workflow, ShieldCheck, Glasses, Mic, MessageCircle,
  Sparkles, Users, FileText, GraduationCap, Briefcase, Search,
  AlertCircle, Lightbulb, Zap, TrendingUp, Code, Wrench, RefreshCw,
  Building, Star, ArrowRight, Play, CheckCircle, ChevronDown,
  Globe, Lock, BadgeCheck, Target, Award, Rocket, Menu, X
} from 'lucide-react';
import { mockData } from '../mock';

const iconMap = {
  Brain, Workflow, ShieldCheck, Glasses, Mic, MessageCircle,
  Sparkles, Users, FileText, GraduationCap, Briefcase, Search,
  AlertCircle, Lightbulb, Zap, TrendingUp, Code, Wrench, RefreshCw,
  Building, CheckCircle, Globe, Lock, BadgeCheck, Target, Award
};

const springConfig = {
  type: 'spring',
  damping: 80,
  stiffness: 400,
  mass: 1
};

const LandingPage = () => {
  const [email, setEmail] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    alert(`Welcome aboard! We'll reach out to ${email} soon.`);
    setEmail('');
  };

  return (
    <div className="landing-page">
      <Header />
      <HeroSection />
      <StatsBar />
      <JourneySection />
      <CoreFeaturesSection />
      <TechnologiesSection />
      <UseCasesSection />
      <TestimonialsSection />
      <MetricsSection />
      <CTASections email={email} setEmail={setEmail} handleSubmit={handleSubmit} />
      <FAQSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <Footer />
    </div>
  );
};

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...springConfig, delay: 0.1 }}
      style={{
        position: 'sticky',
        top: 0,
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-medium)',
        padding: '20px 0',
        zIndex: 1000,
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Rocket size={32} color="var(--brand-primary)" />
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--brand-primary)' }}>Strot</div>
        </div>
        
        <nav style={{ display: 'flex', gap: '40px', alignItems: 'center' }} className="desktop-nav">
          <a href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '16px', fontWeight: 500 }}>Features</a>
          <a href="#journey" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '16px', fontWeight: 500 }}>Journey</a>
          <a href="#solutions" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '16px', fontWeight: 500 }}>Solutions</a>
          <a href="#testimonials" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '16px', fontWeight: 500 }}>Testimonials</a>
          <button className="btn-primary" style={{ padding: '14px 32px', minHeight: '48px' }}>Get Started</button>
        </nav>
        
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px'
          }}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mobile-menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '20px',
            padding: '32px 24px',
            background: 'white',
            borderTop: '1px solid var(--border-medium)'
          }}
        >
          <a href="#features" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '18px', fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#journey" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '18px', fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Journey</a>
          <a href="#solutions" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '18px', fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Solutions</a>
          <a href="#testimonials" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '18px', fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '16px' }}>Get Started</button>
        </motion.div>
      )}
    </motion.header>
  );
};

const HeroSection = () => (
  <section style={{ 
    background: 'linear-gradient(135deg, #F0EDF5 0%, #E1DFE6 50%, #F0EDF5 100%)',
    padding: '120px 0 80px',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <div className="container">
      <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springConfig, delay: 0.3 }}
            style={{
              display: 'inline-block',
              background: 'var(--brand-primary)',
              color: 'white',
              padding: '10px 24px',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: 600,
              marginBottom: '32px',
              letterSpacing: '0.5px'
            }}
          >
            {mockData.hero.badge}
          </motion.div>
          
          <h1 className="display-hero" style={{ marginBottom: '28px', color: 'var(--text-primary)', lineHeight: '1.15' }}>
            {mockData.hero.title}
          </h1>
          
          <p className="body-large" style={{ marginBottom: '48px', color: 'var(--text-secondary)', lineHeight: '1.75' }}>
            {mockData.hero.subtitle}
          </p>
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <motion.button 
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              style={{ fontSize: '18px', padding: '20px 40px' }}
            >
              Get Started Free
              <ArrowRight size={22} />
            </motion.button>
            <motion.button 
              className="btn-secondary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{ fontSize: '18px', padding: '18px 36px' }}
            >
              <Play size={20} />
              Watch Demo
            </motion.button>
          </div>
          
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
            {mockData.hero.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springConfig, delay: 0.5 + index * 0.1 }}
              >
                <div style={{ fontSize: '36px', fontWeight: 700, color: 'var(--brand-primary)' }}>{stat.value}</div>
                <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: 500 }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ ...springConfig, delay: 0.4 }}
          style={{ 
            borderRadius: '24px', 
            overflow: 'hidden', 
            boxShadow: '0 30px 80px rgba(0,0,0,0.15)',
            border: '4px solid white'
          }}
        >
          <img 
            src={mockData.hero.image} 
            alt="AI Technology"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const StatsBar = () => (
  <section style={{ background: 'var(--brand-primary)', padding: '24px 0' }}>
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '32px' }}>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}
        >
          <CheckCircle size={24} />
          <span style={{ fontSize: '16px', fontWeight: 500 }}>AI-Powered Matching</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}
        >
          <CheckCircle size={24} />
          <span style={{ fontSize: '16px', fontWeight: 500 }}>Blockchain Credentials</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}
        >
          <CheckCircle size={24} />
          <span style={{ fontSize: '16px', fontWeight: 500 }}>VR/AR Learning</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white' }}
        >
          <CheckCircle size={24} />
          <span style={{ fontSize: '16px', fontWeight: 500 }}>Instant Gig Marketplace</span>
        </motion.div>
      </div>
    </div>
  </section>
);

const JourneySection = () => (
  <section id="journey" style={{ padding: '120px 0', background: 'white' }}>
    <div className="container-narrow">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', fontSize: '48px' }}>Our Journey to Transform Work</h2>
        <p className="body-large" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
          From identifying the problem to building the future of work—powered by AI
        </p>
      </motion.div>

      <div style={{ position: 'relative' }}>
        {mockData.journey.map((milestone, index) => {
          const Icon = iconMap[milestone.icon];
          const isEven = index % 2 === 0;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isEven ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: index * 0.1 }}
              style={{
                display: 'flex',
                flexDirection: isEven ? 'row' : 'row-reverse',
                gap: '48px',
                marginBottom: '80px',
                alignItems: 'center',
                position: 'relative'
              }}
              className="journey-item"
            >
              <div style={{ flex: 1, textAlign: isEven ? 'right' : 'left' }} className="journey-content">
                <h3 className="heading-medium" style={{ marginBottom: '16px', fontSize: '28px' }}>{milestone.title}</h3>
                <p className="body-standard" style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{milestone.description}</p>
              </div>
              
              <div style={{
                minWidth: '100px',
                height: '100px',
                borderRadius: '50%',
                background: milestone.type === 'problem' ? '#FF6B6B' :
                           milestone.type === 'vision' ? '#4ECDC4' :
                           milestone.type === 'transformation' ? '#FFD93D' :
                           'var(--brand-primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                zIndex: 1
              }}>
                {Icon && <Icon size={40} />}
              </div>
              
              <div style={{ flex: 1 }} className="journey-spacer" />
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

const CoreFeaturesSection = () => (
  <section id="features" style={{ padding: '120px 0', background: 'var(--bg-light)' }}>
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', fontSize: '48px' }}>Powerful Features for Everyone</h2>
        <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
          From AI-tailored resumes to instant gig opportunities—everything you need in one platform
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
        {mockData.coreFeatures.map((feature, index) => {
          const Icon = iconMap[feature.icon];
          const isEven = index % 2 === 0;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: 0.1 }}
              style={{
                display: 'grid',
                gridTemplateColumns: isEven ? '1.2fr 1fr' : '1fr 1.2fr',
                gap: '64px',
                alignItems: 'center',
                background: 'white',
                borderRadius: '24px',
                padding: '48px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
              }}
              className="feature-card"
            >
              <div style={{ order: isEven ? 1 : 2 }}>
                <div style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '18px',
                  background: 'var(--brand-primary)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px'
                }}>
                  {Icon && <Icon size={36} />}
                </div>
                <h3 className="heading-medium" style={{ marginBottom: '16px', fontSize: '32px' }}>{feature.title}</h3>
                <p className="body-standard" style={{ marginBottom: '28px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                  {feature.description}
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={20} color="var(--brand-primary)" />
                      <span style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ order: isEven ? 2 : 1, borderRadius: '16px', overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.1)' }}>
                <img src={feature.image} alt={feature.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

const TechnologiesSection = () => (
  <section style={{ padding: '100px 0', background: 'var(--text-primary)', color: 'white' }}>
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '64px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', color: 'white', fontSize: '42px' }}>Powered by Cutting-Edge AI</h2>
        <p className="body-large" style={{ color: 'rgba(255,255,255,0.8)' }}>
          We leverage the most advanced AI technologies to deliver exceptional experiences
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
        {mockData.technologies.map((tech, index) => {
          const Icon = iconMap[tech.icon];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                padding: '32px 24px',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                background: 'var(--brand-primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px'
              }}>
                {Icon && <Icon size={28} />}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>{tech.name}</div>
              <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>{tech.category}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

const UseCasesSection = () => (
  <section id="solutions" style={{ padding: '120px 0', background: 'white' }}>
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', fontSize: '48px' }}>Solutions for Every Role</h2>
        <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
          Whether you're a developer, tradesperson, career changer, or employer—we've got you covered
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        {mockData.useCases.map((useCase, index) => {
          const Icon = iconMap[useCase.icon];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
              style={{
                background: 'var(--bg-light)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img src={useCase.image} alt={useCase.audience} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '32px' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'var(--brand-primary)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  marginTop: '-48px',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
                }}>
                  {Icon && <Icon size={28} />}
                </div>
                <h3 className="heading-medium" style={{ marginBottom: '12px', fontSize: '24px' }}>{useCase.audience}</h3>
                <p className="body-standard" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{useCase.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section id="testimonials" style={{ padding: '120px 0', background: 'var(--bg-light)' }}>
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', fontSize: '48px' }}>Success Stories</h2>
        <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
          Real results from real people transforming their careers with Strot
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        {mockData.testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: index * 0.1 }}
            style={{
              background: 'white',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={18} fill="#FFD93D" color="#FFD93D" />
              ))}
            </div>
            <p className="body-standard" style={{ marginBottom: '24px', color: 'var(--text-secondary)', lineHeight: '1.7', fontStyle: 'italic' }}>
              "{testimonial.quote}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'var(--brand-primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700
              }}>
                {testimonial.avatar}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>{testimonial.name}</div>
                <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{testimonial.role}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-caption)' }}>{testimonial.company}</div>
              </div>
            </div>
            <div style={{
              display: 'inline-block',
              background: 'var(--brand-primary)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 600
            }}>
              {testimonial.metric}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const MetricsSection = () => (
  <section style={{ padding: '100px 0', background: 'var(--brand-primary)', color: 'white' }}>
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '64px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', color: 'white', fontSize: '42px' }}>Platform Impact</h2>
        <p className="body-large" style={{ color: 'rgba(255,255,255,0.9)' }}>
          Numbers that showcase our commitment to transforming work
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px' }}>
        {mockData.metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: index * 0.08 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{ fontSize: '56px', fontWeight: 800, marginBottom: '12px' }}>{metric.value}</div>
            <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{metric.label}</div>
            <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>{metric.subtext}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CTASections = ({ email, setEmail, handleSubmit }) => (
  <section style={{ padding: '120px 0', background: 'white' }}>
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', fontSize: '48px' }}>Ready to Transform Your Career?</h2>
        <p className="body-large" style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>
          Join thousands already using AI to accelerate their professional growth
        </p>
        
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={springConfig}
          onSubmit={handleSubmit}
          style={{ maxWidth: '600px', margin: '0 auto' }}
        >
          <div style={{ position: 'relative' }}>
            <input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
              style={{ paddingRight: '160px', height: '64px', fontSize: '16px' }}
            />
            <button 
              type="submit"
              style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                bottom: '8px',
                width: '140px',
                background: 'var(--brand-secondary)',
                color: 'white',
                border: 'none',
                borderRadius: '26px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = 'var(--brand-primary)'}
              onMouseLeave={(e) => e.target.style.background = 'var(--brand-secondary)'}
            >
              Get Started
            </button>
          </div>
        </motion.form>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
        {mockData.ctaSections.map((cta, index) => {
          const Icon = iconMap[cta.icon];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springConfig, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
              style={{
                background: 'var(--bg-light)',
                borderRadius: '24px',
                padding: '48px 40px',
                textAlign: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--brand-primary)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                {Icon && <Icon size={40} />}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700 }}>
                {cta.audience}
              </div>
              <h3 className="heading-medium" style={{ marginBottom: '16px', fontSize: '26px' }}>{cta.title}</h3>
              <p className="body-standard" style={{ marginBottom: '28px', color: 'var(--text-secondary)' }}>{cta.description}</p>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '18px' }}>
                {cta.button}
                <ArrowRight size={20} />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

const FAQSection = ({ openFaq, setOpenFaq }) => (
  <section style={{ padding: '120px 0', background: 'var(--bg-light)' }}>
    <div className="container-narrow">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={springConfig}
        style={{ textAlign: 'center', marginBottom: '64px' }}
      >
        <h2 className="heading-large" style={{ marginBottom: '20px', fontSize: '42px' }}>Frequently Asked Questions</h2>
        <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
          Everything you need to know about Strot
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {mockData.faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springConfig, delay: index * 0.05 }}
            style={{
              background: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
            }}
          >
            <button
              onClick={() => setOpenFaq(openFaq === index ? null : index)}
              style={{
                width: '100%',
                padding: '24px 28px',
                background: 'none',
                border: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>{faq.question}</span>
              <motion.div
                animate={{ rotate: openFaq === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={24} color="var(--brand-primary)" />
              </motion.div>
            </button>
            {openFaq === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ padding: '0 28px 24px' }}
              >
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{faq.answer}</p>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{ background: 'var(--text-primary)', color: 'white', padding: '80px 0 32px' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '48px', marginBottom: '64px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Rocket size={32} color="var(--brand-primary)" />
            <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--brand-primary)' }}>Strot</div>
          </div>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', marginBottom: '24px' }}>
            AI-powered platform revolutionizing job search, hiring, and upskilling for the future of work.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <BadgeCheck size={24} color="var(--brand-primary)" />
            <Lock size={24} color="var(--brand-primary)" />
            <Globe size={24} color="var(--brand-primary)" />
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '18px', marginBottom: '20px', fontWeight: 600 }}>For Job Seekers</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Find Jobs</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>AI Resume Builder</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Learning Platform</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Gig Marketplace</a>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '18px', marginBottom: '20px', fontWeight: 600 }}>For Employers</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Post Jobs</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>AI Screening</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Analytics</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Pricing</a>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '18px', marginBottom: '20px', fontWeight: 600 }}>Company</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>About Us</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Blog</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Careers</a>
            <a href="#" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Contact</a>
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
          © 2025 Strot AI. All rights reserved. Powered by cutting-edge AI technology.
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Terms of Service</a>
          <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Security</a>
        </div>
      </div>
    </div>
  </footer>
);

export default LandingPage;