import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { ExpertiseSection } from '@/sections/ExpertiseSection';
import { PortfolioSection } from '@/sections/PortfolioSection';
import { AwardsSection } from '@/sections/AwardsSection';
import { ContactSection } from '@/sections/ContactSection';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <PortfolioSection />
        <AwardsSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
