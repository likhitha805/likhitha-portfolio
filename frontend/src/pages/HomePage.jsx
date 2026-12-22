import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import EducationSection from '../components/sections/EducationSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import AchievementsSection from '../components/sections/AchievementsSection';
import ResumeSection from '../components/sections/ResumeSection';
import ContactSection from '../components/sections/ContactSection';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { portfolioService } from '../services/portfolioService';

const HomePage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPortfolio = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const overview = await portfolioService.getOverview();
      setData(overview);
    } catch (err) {
      setError(err.message || 'Unable to load portfolio data from the backend API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  if (loading) {
    return <LoadingState label="Loading Likhitha's AI Portfolio..." fullScreen />;
  }

  if (error || !data) {
    return (
      <div className="aurora-bg flex min-h-screen flex-col items-center justify-center px-5">
        <ErrorState
          title="Portfolio API Unreachable"
          message={error}
          onRetry={loadPortfolio}
        />
      </div>
    );
  }

  const {
    profile,
    projects = [],
    skills = [],
    experience = [],
    education = [],
    certifications = [],
    achievements = [],
    resume,
  } = data;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative min-h-screen bg-obsidian"
    >
      <Navbar profile={profile} resume={resume} />

      <main>
        <HeroSection profile={profile} resume={resume} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experience={experience} />
        <EducationSection education={education} />
        <CertificationsSection certifications={certifications} />
        <AchievementsSection achievements={achievements} />
        <ResumeSection resume={resume} profile={profile} />
        <ContactSection profile={profile} />
      </main>

      <Footer profile={profile} />
    </motion.div>
  );
};

export default HomePage;
