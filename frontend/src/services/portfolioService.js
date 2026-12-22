import api, { API_BASE_URL } from './api';

export const portfolioService = {
  getOverview: async () => {
    const { data } = await api.get('/portfolio');
    return data.data;
  },
  getProfile: async () => {
    const { data } = await api.get('/profile');
    return data.data;
  },
  getProjects: async (params = {}) => {
    const { data } = await api.get('/projects', { params });
    return data.data;
  },
  getProjectBySlug: async (slug) => {
    const { data } = await api.get(`/projects/${slug}`);
    return data.data;
  },
  getSkills: async () => {
    const { data } = await api.get('/skills');
    return data.data;
  },
  getExperience: async () => {
    const { data } = await api.get('/experience');
    return data.data;
  },
  getEducation: async () => {
    const { data } = await api.get('/education');
    return data.data;
  },
  getCertifications: async () => {
    const { data } = await api.get('/certifications');
    return data.data;
  },
  getAchievements: async () => {
    const { data } = await api.get('/achievements');
    return data.data;
  },
  getActiveResume: async () => {
    const { data } = await api.get('/resume');
    return data.data;
  },
  getResumeDownloadUrl: () => `${API_BASE_URL}/resume/download`,
  submitContact: async (payload) => {
    const { data } = await api.post('/contact', payload);
    return data;
  },
  checkHealth: async () => {
    const { data } = await api.get('/health');
    return data;
  },
};
