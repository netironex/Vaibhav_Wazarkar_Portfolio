import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioGrid } from './components/PortfolioGrid';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      {/* Fixed Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Portfolio Grid */}
        <PortfolioGrid />

        {/* Resume / Experience */}
        <Resume />

        {/* Skills & Tech Stack */}
        <Skills />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
