import { useCallback, useEffect, useState } from 'react';
import { portfolioService } from '../services/portfolioService';
import { DEFAULT_PORTFOLIO } from '../data/portfolioDefaults';

const UNVERIFIED_SEED_SKILLS = new Set([
  'pytorch',
  'tensorflow & keras',
  'vision transformers & cnns',
  'explainable ai (grad-cam / shap)',
  'nlp & transformers',
  'scikit-learn & xgboost',
  'pandas & numpy',
  'opencv',
  'statistical modeling & eda',
  'smote & class imbalance',
  'python',
  'javascript (es6+)',
  'sql',
  'java / c++',
  'react.js & tailwind css',
  'node.js & express.js',
  'mongodb & mongoose',
  'fastapi & flask',
  'git & github',
  'jupyter & google colab',
  'postman & rest testing',
  'vercel, render & mongodb atlas',
]);

const initialState = {
  data: DEFAULT_PORTFOLIO,
  loading: true,
  isUsingFallback: false,
  error: null,
};

export const usePortfolioData = () => {
  const [state, setState] = useState(initialState);

  const refetch = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }));
    try {
      const data = await portfolioService.getOverview();
      const education = (data.education || []).map((item) => {
        const hasCollege = item.institution && !/update your|college name/i.test(item.institution);
        return hasCollege ? item : DEFAULT_PORTFOLIO.education[0];
      });
      const certifications = (data.certifications || []).filter(
        (item) => !/placeholder|add your/i.test(item.issuer || '')
      );
      const isUnverifiedSeedProfile = data.profile?.bio?.includes(
        'My flagship research combines EfficientNet'
      );
      const requiredSkills = new Map(
        DEFAULT_PORTFOLIO.skills.map((skill) => [skill.name.toLowerCase(), skill])
      );
      const includedSkills = new Set();
      const sourceSkills = (data.skills || []).filter(
        (skill) =>
          !isUnverifiedSeedProfile ||
          !UNVERIFIED_SEED_SKILLS.has(skill.name?.trim().toLowerCase())
      );
      const skills = sourceSkills.map((skill) => {
        const key = skill.name?.trim().toLowerCase().replace(/\.js$/, '');
        const requiredSkill = requiredSkills.get(key);
        if (!requiredSkill) return skill;

        includedSkills.add(requiredSkill.name);
        return {
          ...requiredSkill,
          ...skill,
          name: requiredSkill.name,
          category: requiredSkill.category,
        };
      });
      skills.push(
        ...DEFAULT_PORTFOLIO.skills.filter((skill) => !includedSkills.has(skill.name))
      );
      const apiProfileImage = data.profile?.profileImage?.replace(/\\/g, '/');
      const isSeedPortrait = apiProfileImage?.endsWith('/uploads/seed/likhitha-portrait.svg');
      const safeProfileDefaults = isUnverifiedSeedProfile
        ? {
            headline: DEFAULT_PORTFOLIO.profile.headline,
            tagline: DEFAULT_PORTFOLIO.profile.tagline,
            role: DEFAULT_PORTFOLIO.profile.role,
            shortBio: DEFAULT_PORTFOLIO.profile.shortBio,
            bio: DEFAULT_PORTFOLIO.profile.bio,
            location: DEFAULT_PORTFOLIO.profile.location,
            email: DEFAULT_PORTFOLIO.profile.email,
            availability: DEFAULT_PORTFOLIO.profile.availability,
            isAvailable: DEFAULT_PORTFOLIO.profile.isAvailable,
            typingPhrases: DEFAULT_PORTFOLIO.profile.typingPhrases,
            focusAreas: DEFAULT_PORTFOLIO.profile.focusAreas,
            stats: DEFAULT_PORTFOLIO.profile.stats,
            socials: DEFAULT_PORTFOLIO.profile.socials,
          }
        : {};

      setState({
        data: {
          ...DEFAULT_PORTFOLIO,
          ...data,
          profile: {
            ...DEFAULT_PORTFOLIO.profile,
            ...data.profile,
            ...safeProfileDefaults,
            headline:
              !isUnverifiedSeedProfile &&
              data.profile?.headline &&
              !/building intelligent digital experiences/i.test(data.profile.headline)
                ? data.profile.headline
                : DEFAULT_PORTFOLIO.profile.headline,
            profileImage: isSeedPortrait
              ? DEFAULT_PORTFOLIO.profile.profileImage
              : data.profile?.profileImage || DEFAULT_PORTFOLIO.profile.profileImage,
            socials: {
              ...DEFAULT_PORTFOLIO.profile.socials,
              ...(!isUnverifiedSeedProfile ? data.profile?.socials : {}),
            },
            fullName: 'Likhitha Allu',
            displayName:
              data.profile?.displayName && data.profile.displayName !== 'Likhitha'
                ? data.profile.displayName
                : 'Likhitha Allu',
          },
          projects: data.projects?.length ? data.projects : DEFAULT_PORTFOLIO.projects,
          skills,
          education: education.length ? education : DEFAULT_PORTFOLIO.education,
          certifications,
        },
        loading: false,
        isUsingFallback: false,
        error: null,
      });
    } catch (error) {
      setState({
        data: DEFAULT_PORTFOLIO,
        loading: false,
        isUsingFallback: true,
        error: error.message || 'The portfolio API could not be reached.',
      });
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { ...state, refetch };
};
