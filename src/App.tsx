import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CurriculumHub from './components/CurriculumHub';
import StudentProjects from './components/StudentProjects';
import Certifications from './components/Certifications';
import TrustAccreditation from './components/TrustAccreditation';
import LmsWalkthrough from './components/LmsWalkthrough';
import OperationalModel from './components/OperationalModel';
import PilotCTA from './components/PilotCTA';
import Footer from './components/Footer';
import CursorAura from './components/ui/CursorAura';
import ScrollProgress from './components/ui/ScrollProgress';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F9FC] font-body text-[#64748B] antialiased selection:bg-[#2C1B54] selection:text-white">
      <ScrollProgress />
      <CursorAura />
      <Navbar />
      <main>
        <Hero />
        <CurriculumHub />
        <StudentProjects />
        <Certifications />
        <TrustAccreditation />
        <LmsWalkthrough />
        <OperationalModel />
        <PilotCTA />
      </main>
      <Footer />
    </div>
  );
}
