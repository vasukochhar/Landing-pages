import { motion } from 'framer-motion';
import { Brain, FileText, Shield, Headphones, Blocks, GraduationCap } from 'lucide-react';
import './AIPowers.css';

const AIPowers = () => {
  const capabilities = [
    {
      icon: <Brain size={32} />,
      title: 'Agentic Workflows',
      description: 'No-code AI agents automate repetitive tasks, freeing you to focus on what matters.',
      tech: 'LangGraph, CrewAI',
    },
    {
      icon: <FileText size={32} />,
      title: 'Resume Tailoring',
      description: 'AI personalizes your resume for each job, highlighting relevant skills and experience.',
      tech: 'GPT-4, Claude 4',
    },
    {
      icon: <Blocks size={32} />,
      title: 'Blockchain Credentials',
      description: 'Earn verifiable microcredentials stored on Polygon blockchain, portable anywhere.',
      tech: 'Polygon Network',
    },
    {
      icon: <GraduationCap size={32} />,
      title: 'VR/AR Training',
      description: 'Immersive learning environments with real-time multimodal AI feedback and coaching.',
      tech: 'Unity, Unreal Engine',
    },
    {
      icon: <Headphones size={32} />,
      title: 'Voice Conversations',
      description: 'Natural dialogue with AI to explore jobs, apply, and learn through voice interactions.',
      tech: 'Whisper, ElevenLabs',
    },
    {
      icon: <Shield size={32} />,
      title: 'Trust & Safety',
      description: 'AI-powered verification prevents fraud and maintains transparent reputation scores.',
      tech: 'ML Models',
    },
  ];

  return (
    <section className="ai-powers" id="ai-powers">
      <div className="ai-powers-container">
        <motion.div
          className="ai-powers-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">How AI Powers Strot</h2>
          <p className="section-subtitle">
            Leveraging cutting-edge AI technologies to transform every aspect of your career journey
          </p>
        </motion.div>

        <div className="capabilities-grid">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              className="capability-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <div className="capability-icon">{capability.icon}</div>
              <h3 className="capability-title">{capability.title}</h3>
              <p className="capability-description">{capability.description}</p>
              <div className="capability-tech">{capability.tech}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="ai-powers-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="visual-diagram">
            <div className="diagram-center">
              <div className="center-icon">✨</div>
              <div className="center-text">AI Core</div>
            </div>
            <div className="diagram-orbits">
              <div className="orbit orbit-1"></div>
              <div className="orbit orbit-2"></div>
              <div className="orbit orbit-3"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIPowers;
