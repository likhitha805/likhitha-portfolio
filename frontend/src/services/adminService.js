import api from './api';

export const adminService = {
  // Auth
  getSetupStatus: async () => {
    const { data } = await api.get('/auth/setup-status');
    return data;
  },
  setupAdmin: async (payload) => {
    const { data } = await api.post('/auth/setup', payload);
    return data;
  },
  login: async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },
  logout: async () => {
    const { data } = await api.post('/auth/logout');
    return data;
  },
  getMe: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },

  // Analytics
  getAnalytics: async () => {
    const { data } = await api.get('/analytics');
    return data.data;
  },

  // Profile
  updateProfile: async (payload) => {
    const { data } = await api.put('/profile', payload);
    return data;
  },
  uploadProfilePhoto: async (file) => {
    const formData = new FormData();
    formData.append('photo', file);
    const { data } = await api.post('/profile/photo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  // Projects
  createProject: async (formData) => {
    const { data } = await api.post('/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
  updateProject: async (id, formData) => {
    const { data } = await api.put(`/projects/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
  deleteProject: async (id) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },

  // Skills
  createSkill: async (payload) => {
    const { data } = await api.post('/skills', payload);
    return data;
  },
  updateSkill: async (id, payload) => {
    const { data } = await api.put(`/skills/${id}`, payload);
    return data;
  },
  deleteSkill: async (id) => {
    const { data } = await api.delete(`/skills/${id}`);
    return data;
  },

  // Experience
  createExperience: async (payload) => {
    const { data } = await api.post('/experience', payload);
    return data;
  },
  updateExperience: async (id, payload) => {
    const { data } = await api.put(`/experience/${id}`, payload);
    return data;
  },
  deleteExperience: async (id) => {
    const { data } = await api.delete(`/experience/${id}`);
    return data;
  },

  // Education
  createEducation: async (payload) => {
    const { data } = await api.post('/education', payload);
    return data;
  },
  updateEducation: async (id, payload) => {
    const { data } = await api.put(`/education/${id}`, payload);
    return data;
  },
  deleteEducation: async (id) => {
    const { data } = await api.delete(`/education/${id}`);
    return data;
  },

  // Certifications
  createCertification: async (payload) => {
    const { data } = await api.post('/certifications', payload);
    return data;
  },
  updateCertification: async (id, payload) => {
    const { data } = await api.put(`/certifications/${id}`, payload);
    return data;
  },
  deleteCertification: async (id) => {
    const { data } = await api.delete(`/certifications/${id}`);
    return data;
  },

  // Achievements
  createAchievement: async (payload) => {
    const { data } = await api.post('/achievements', payload);
    return data;
  },
  updateAchievement: async (id, payload) => {
    const { data } = await api.put(`/achievements/${id}`, payload);
    return data;
  },
  deleteAchievement: async (id) => {
    const { data } = await api.delete(`/achievements/${id}`);
    return data;
  },

  // Messages
  getMessages: async (status = 'all') => {
    const { data } = await api.get('/contact', { params: { status } });
    return data;
  },
  updateMessageStatus: async (id, status) => {
    const { data } = await api.patch(`/contact/${id}`, { status });
    return data;
  },
  deleteMessage: async (id) => {
    const { data } = await api.delete(`/contact/${id}`);
    return data;
  },

  // Resumes
  getAllResumes: async () => {
    const { data } = await api.get('/resume/all');
    return data.data;
  },
  uploadResume: async (file, title) => {
    const formData = new FormData();
    formData.append('resume', file);
    if (title) formData.append('title', title);
    const { data } = await api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
  deleteResume: async (id) => {
    const { data } = await api.delete(`/resume/${id}`);
    return data;
  },
};
