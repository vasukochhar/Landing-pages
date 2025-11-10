import Hero from './components/Hero';
import Journey from './components/Journey';
import AIPowers from './components/AIPowers';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import CTASection from './components/CTASection';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Journey />
      <AIPowers />
      <Features />
      <SocialProof />
      <CTASection />
    </div>
  );
}

export default App;
