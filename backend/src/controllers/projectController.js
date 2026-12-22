const fs = require('fs');
const path = require('path');
const Project = require('../models/Project');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const { ApiError } = require('../middleware/errorHandler');
const { sanitizeStringList, sanitizeHttpUrl } = require('../utils/sanitize');

const parseJsonField = (val, fallback) => {
  if (val === undefined || val === null || val === '') return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
};

const ensureUniqueSlug = async (baseSlug, excludeId = null) => {
  let candidate = baseSlug || `project-${Date.now()}`;
  let suffix = 1;
  while (true) {
    const query = excludeId ? { slug: candidate, _id: { $ne: excludeId } } : { slug: candidate };
    const exists = await Project.findOne(query).select('_id').lean();
    if (!exists) return candidate;
    suffix += 1;
    candidate = `${baseSlug}-${suffix}`;
  }
};

// GET /api/projects
const getProjects = asyncHandler(async (req, res) => {
  const { category, featured, q } = req.query;
  const filter = {};

  if (category && category !== 'All') filter.category = category;
  if (featured === 'true') filter.featured = true;
  if (q && String(q).trim()) {
    const regex = new RegExp(String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ title: regex }, { shortDescription: regex }, { techStack: regex }];
  }

  const projects = await Project.find(filter).sort({ order: 1, featured: -1, createdAt: -1 }).lean();
  res.json({ success: true, count: projects.length, data: projects });
});

// GET /api/projects/:slugOrId
const getProjectBySlug = asyncHandler(async (req, res) => {
  const key = req.params.slugOrId;
  let project = await Project.findOne({ slug: key }).lean();
  if (!project && /^[0-9a-fA-F]{24}$/.test(key)) {
    project = await Project.findById(key).lean();
  }
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }
  res.json({ success: true, data: project });
});

// POST /api/projects (Protected)
const createProject = asyncHandler(async (req, res) => {
  const {
    title,
    shortDescription,
    fullDescription,
    category,
    status,
    year,
    techStack,
    githubUrl,
    demoUrl,
    highlights,
    architecture,
    metrics,
    featured,
    order,
    image,
  } = req.body;

  const slug = await ensureUniqueSlug(slugify(title));
  const imageUrl = req.file ? `/uploads/projects/${req.file.filename}` : sanitizeHttpUrl(image);
  const parsedMetrics = parseJsonField(metrics, []);

  const project = await Project.create({
    title,
    slug,
    shortDescription,
    fullDescription: fullDescription || shortDescription,
    category: category || 'AI & ML',
    status: status || 'Completed',
    year: year || String(new Date().getFullYear()),
    techStack: sanitizeStringList(parseJsonField(techStack, techStack)),
    image: imageUrl || '',
    githubUrl: sanitizeHttpUrl(githubUrl),
    demoUrl: sanitizeHttpUrl(demoUrl),
    highlights: sanitizeStringList(parseJsonField(highlights, highlights)),
    architecture: architecture || '',
    metrics: Array.isArray(parsedMetrics)
      ? parsedMetrics.filter((m) => m && m.label && m.value)
      : [],
    featured: featured === true || featured === 'true',
    order: Number(order) || 0,
  });

  res.status(201).json({
    success: true,
    message: 'Project created successfully.',
    data: project,
  });
});

// PUT /api/projects/:id (Protected)
const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  const {
    title,
    shortDescription,
    fullDescription,
    category,
    status,
    year,
    techStack,
    githubUrl,
    demoUrl,
    highlights,
    architecture,
    metrics,
    featured,
    order,
    image,
  } = req.body;

  if (title !== undefined && title.trim() !== project.title) {
    project.title = title.trim();
    project.slug = await ensureUniqueSlug(slugify(title), project._id);
  }
  if (shortDescription !== undefined) project.shortDescription = shortDescription;
  if (fullDescription !== undefined) project.fullDescription = fullDescription;
  if (category !== undefined) project.category = category;
  if (status !== undefined) project.status = status;
  if (year !== undefined) project.year = year;
  if (techStack !== undefined) {
    project.techStack = sanitizeStringList(parseJsonField(techStack, techStack));
  }
  if (githubUrl !== undefined) project.githubUrl = sanitizeHttpUrl(githubUrl);
  if (demoUrl !== undefined) project.demoUrl = sanitizeHttpUrl(demoUrl);
  if (highlights !== undefined) {
    project.highlights = sanitizeStringList(parseJsonField(highlights, highlights));
  }
  if (architecture !== undefined) project.architecture = architecture;
  if (metrics !== undefined) {
    const parsedMetrics = parseJsonField(metrics, []);
    project.metrics = Array.isArray(parsedMetrics)
      ? parsedMetrics.filter((m) => m && m.label && m.value)
      : [];
  }
  if (featured !== undefined) project.featured = featured === true || featured === 'true';
  if (order !== undefined) project.order = Number(order) || 0;

  if (req.file) {
    if (project.image && project.image.startsWith('/uploads/projects/')) {
      const oldPath = path.join(env.uploads.rootDir, 'projects', path.basename(project.image));
      if (fs.existsSync(oldPath)) fs.unlink(oldPath, () => {});
    }
    project.image = `/uploads/projects/${req.file.filename}`;
  } else if (image !== undefined) {
    project.image = sanitizeHttpUrl(image);
  }

  await project.save();

  res.json({
    success: true,
    message: 'Project updated successfully.',
    data: project,
  });
});

// DELETE /api/projects/:id (Protected)
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  if (project.image && project.image.startsWith('/uploads/projects/')) {
    const oldPath = path.join(env.uploads.rootDir, 'projects', path.basename(project.image));
    if (fs.existsSync(oldPath)) fs.unlink(oldPath, () => {});
  }

  res.json({ success: true, message: 'Project deleted successfully.' });
});

module.exports = {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
};
