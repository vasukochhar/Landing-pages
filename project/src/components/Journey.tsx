import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import './Journey.css';

const Journey = () => {
  const milestones = [
    {
      year: '2018',
      title: 'Job Board Launch',
      description: 'Started as a traditional job marketplace connecting workers and employers',
      icon: '📋',
    },
    {
      year: '2020',
      title: 'AI Workflow Automation',
      description: 'Introduced intelligent matching algorithms and automated resume screening',
      icon: '🤖',
    },
    {
      year: '2022',
      title: 'Blockchain Credentials',
      description: 'Launched verifiable digital credentials on Polygon blockchain',
      icon: '🔗',
    },
    {
      year: '2023',
      title: 'VR Training Labs',
      description: 'Immersive hands-on training with Unity/Unreal Engine environments',
      icon: '🥽',
    },
    {
      year: '2024',
      title: 'Voice AI Integration',
      description: 'Natural language job search powered by Whisper and ElevenLabs',
      icon: '🎙️',
    },
    {
      year: '2025',
      title: 'AI-First Ecosystem',
      description: 'Complete platform transformation with LangGraph, CrewAI, and multimodal AI',
      icon: '✨',
    },
  ];

  return (
    <section className="journey" id="journey">
      <div className="journey-container">
        <motion.div
          className="journey-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Journey to AI Excellence</h2>
          <p className="section-subtitle">
            From a simple job board to a cutting-edge AI ecosystem transforming
            careers worldwide
          </p>
        </motion.div>

        <div className="timeline">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              className="milestone"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="milestone-marker">
                <div className="milestone-icon">{milestone.icon}</div>
                <CheckCircle2 className="milestone-check" size={20} />
              </div>
              <div className="milestone-content">
                <div className="milestone-year">{milestone.year}</div>
                <h3 className="milestone-title">{milestone.title}</h3>
                <p className="milestone-description">{milestone.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
