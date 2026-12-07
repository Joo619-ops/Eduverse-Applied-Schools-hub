import { AudienceProvider, useAudience } from './context/AudienceContext';
import AudienceGateway from './components/AudienceGateway';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UnifiedAcademicHub from './components/UnifiedAcademicHub';
import StudentProjects from './components/StudentProjects';
import Certifications from './components/Certifications';
import TrustAccreditation from './components/TrustAccreditation';
import LmsWalkthrough from './components/LmsWalkthrough';
import OperationalModel from './components/OperationalModel';
import Footer from './components/Footer';
import CursorAura from './components/ui/CursorAura';
import ScrollProgress from './components/ui/ScrollProgress';

function HubShell() {
  const { audience } = useAudience();

  return (
    <div className="min-h-screen bg-[#F7F9FC] font-body text-[#64748B] antialiased selection:bg-[#2C1B54] selection:text-white">
      <AudienceGateway />
      <ScrollProgress />
      <CursorAura />
      <Navbar />
      <main>
        <Hero />
        <UnifiedAcademicHub />
        <StudentProjects />
        <Certifications />
        <TrustAccreditation />
        <LmsWalkthrough />
        {audience === 'school' && <OperationalModel />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AudienceProvider>
      <HubShell />
    </AudienceProvider>
  );
}
