import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CurriculumHub from './components/CurriculumHub';
import TrainingModelStudyPlans from './components/TrainingModelStudyPlans';
import BusinessBooksStudyPlans from './components/BusinessBooksStudyPlans';
import StudentProjects from './components/StudentProjects';
import Certifications from './components/Certifications';
import TrustAccreditation from './components/TrustAccreditation';
import LmsWalkthrough from './components/LmsWalkthrough';
import OperationalModel from './components/OperationalModel';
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
        <TrainingModelStudyPlans />
        <BusinessBooksStudyPlans />
        <StudentProjects />
        <Certifications />
        <TrustAccreditation />
        <LmsWalkthrough />
        <OperationalModel />
      </main>
      <Footer />
    </div>
  );
}
