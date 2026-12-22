const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Certification = require('../models/Certification');
const Achievement = require('../models/Achievement');

const profileData = {
  singletonKey: 'primary_profile',
  fullName: 'Likhitha Allu',
  displayName: 'Likhitha Allu',
  headline: 'Aspiring AI & Machine Learning Engineer | Full-Stack Developer',
  tagline:
    'B.Tech CSE student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering.',
  role: 'B.Tech CSE · Artificial Intelligence and Machine Learning',
  shortBio:
    'I’m a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering.',
  bio: 'I’m Likhitha Allu, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering. My interests include AI and machine learning, deep learning, and full-stack development.',
  location: '',
  email: '',
  phone: '',
  availability: '',
  isAvailable: false,
  profileImage: '/uploads/seed/likhitha-portrait.svg',
  typingPhrases: [
    'Artificial Intelligence',
    'Machine Learning',
    'Full-Stack Development',
  ],
  focusAreas: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Full-Stack Development',
  ],
  stats: [
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Specialization', value: 'AI & ML' },
  ],
  socials: {
    github: 'https://github.com/likhitha-aiml',
    linkedin: 'https://www.linkedin.com/in/likhitha-aiml',
  },
};

const projectsData = [
  {
    title:
      'Hybrid EfficientNet and Vision Transformer for Explainable Brain Tumor Classification with Uncertainty Estimation',
    slug: 'hybrid-efficientnet-vit-brain-tumor-classification',
    shortDescription:
      'Medical imaging research architecture fusing EfficientNet local feature extraction with Vision Transformer global attention, Grad-CAM explainability, and Monte Carlo Dropout uncertainty quantification.',
    fullDescription: `Brain tumor diagnosis from MRI scans demands not only high classification accuracy, but also visual interpretability and reliable confidence calibration. This flagship capstone project introduces a dual-branch hybrid deep learning model combining EfficientNet (for fine-grained convolutional texture extraction) with a Vision Transformer (for global spatial context across cranial slices).

Predictions are passed through Monte Carlo Dropout inference across multiple stochastic forward passes to estimate predictive entropy and epistemic uncertainty — flagging ambiguous scans for radiologist review rather than making overconfident mistakes. Grad-CAM and attention rollout heatmaps overlay tumor regions directly onto the original MRI to establish transparent human-in-the-loop decision support.`,
    category: 'Medical AI & Deep Learning',
    status: 'Research',
    year: '2025',
    techStack: [
      'Python',
      'PyTorch',
      'EfficientNet',
      'Vision Transformer (ViT)',
      'Grad-CAM',
      'Monte Carlo Dropout',
      'OpenCV',
      'NumPy',
      'Scikit-learn',
      'FastAPI',
    ],
    image: '/uploads/seed/brain-tumor-xai.svg',
    githubUrl: 'https://github.com/likhitha-aiml/hybrid-efficientnet-vit-brain-tumor',
    demoUrl: '',
    highlights: [
      'Dual-stream fusion combines EfficientNet-B0/B3 local MRI textures with ViT global self-attention tokens.',
      'Monte Carlo Dropout computes predictive mean, variance, and entropy to identify uncertain scans.',
      'Grad-CAM & attention rollout heatmaps provide slice-level visual explainability for clinicians.',
      'End-to-end preprocessing pipeline with skull normalization, augmentation, and stratified splits.',
      'Evaluated across Glioma, Meningioma, Pituitary, and No-Tumor MRI classes with confusion matrix & ROC-AUC analysis.',
    ],
    architecture:
      'Input MRI (224x224) -> Normalization & Augmentation -> Parallel Branches [EfficientNet Feature Extractor + ViT Patch Transformer] -> Feature Fusion & LayerNorm -> MC Dropout Classification Head -> Softmax Class + Entropy Uncertainty Score + Grad-CAM Heatmap Overlay.',
    metrics: [
      { label: 'Architecture', value: 'CNN + ViT' },
      { label: 'Classes', value: '4 MRI Types' },
      { label: 'XAI Layer', value: 'Grad-CAM' },
      { label: 'Reliability', value: 'MC Dropout' },
    ],
    featured: true,
    order: 1,
  },
  {
    title: 'Cyberbullying Detection Chatbot',
    slug: 'cyberbullying-detection-chatbot',
    shortDescription:
      'Real-time conversational NLP moderation assistant that detects abusive, harassing, or toxic messages, explains toxicity severity, and suggests respectful rephrasing.',
    fullDescription: `Online harassment disproportionately affects students and young digital communities. The Cyberbullying Detection Chatbot leverages transformer-based and TF-IDF/ensemble NLP classification to evaluate incoming chat messages in real time across categories such as insult, threat, hate speech, and personal attack.

Rather than simply blocking users silently, the assistant responds empathetically: flagging harmful intent with a confidence breakdown, explaining why the phrasing can cause harm, and offering constructive, non-toxic alternatives.`,
    category: 'NLP & Safety',
    status: 'Completed',
    year: '2025',
    techStack: [
      'Python',
      'NLP',
      'Transformers',
      'Scikit-learn',
      'NLTK',
      'Flask',
      'React',
      'REST API',
    ],
    image: '/uploads/seed/cyberbullying-chatbot.svg',
    githubUrl: 'https://github.com/likhitha-aiml/cyberbullying-detection-chatbot',
    demoUrl: '',
    highlights: [
      'Real-time text preprocessing, tokenization, lemmatization, and profanity normalization.',
      'Multi-class classification distinguishing neutral, insulting, threatening, and harassment phrasing.',
      'Interactive chatbot interface providing immediate safety scores and positive rephrasing hints.',
      'Modular REST inference endpoint designed for seamless integration with chat and forum apps.',
    ],
    architecture:
      'User Message -> Text Cleaning & Normalization -> Vectorization / Transformer Embedding -> Toxicity Classifier -> Confidence Calibration -> Empathetic Chatbot Response & Safe Rewrite Engine.',
    metrics: [
      { label: 'Domain', value: 'Online Safety' },
      { label: 'Pipeline', value: 'NLP + API' },
      { label: 'Mode', value: 'Real-Time' },
      { label: 'Output', value: 'Score + Advice' },
    ],
    featured: true,
    order: 2,
  },
  {
    title: 'Student Placement Prediction System',
    slug: 'student-placement-prediction-system',
    shortDescription:
      'Predictive analytics platform forecasting campus placement readiness from academic, coding, internship, and aptitude profiles with actionable skill-gap feedback.',
    fullDescription: `Preparing students for technical campus placements requires timely, data-driven guidance. The Student Placement Prediction System compares multiple supervised learning classifiers — including Logistic Regression, Random Forest, SVM, and XGBoost — on historical academic and co-curricular indicators.

Students enter metrics such as CGPA, DSA practice score, internships, projects, and communication ratings to receive a placement probability score alongside personalized feature-importance insights showing which skills would raise their readiness fastest.`,
    category: 'Predictive Analytics',
    status: 'Completed',
    year: '2024',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'SHAP',
      'Streamlit',
      'Matplotlib',
    ],
    image: '/uploads/seed/student-placement.svg',
    githubUrl: 'https://github.com/likhitha-aiml/student-placement-prediction',
    demoUrl: '',
    highlights: [
      'Benchmarked Random Forest, XGBoost, SVM, and Logistic Regression using cross-validation.',
      'Handled class imbalance and feature scaling with reproducible Scikit-learn pipelines.',
      'Interactive prediction dashboard surfacing top factors influencing placement probability.',
      'Actionable readiness checklist tailored to each student profile.',
    ],
    architecture:
      'Student Profile Form -> Feature Scaling & Encoding Pipeline -> Trained Ensemble Classifier -> Probability Calibration -> Feature Contribution Explanation -> Interactive Dashboard View.',
    metrics: [
      { label: 'Task', value: 'Classification' },
      { label: 'Models', value: 'RF / XGB / SVM' },
      { label: 'Explain', value: 'Feature Impact' },
      { label: 'UI', value: 'Interactive' },
    ],
    featured: true,
    order: 3,
  },
  {
    title: 'Emotion-Based Music Recommendation System',
    slug: 'emotion-based-music-recommendation',
    shortDescription:
      'Affective computing application that detects user facial or text mood signals and dynamically curates personalized playlists matching the detected emotional state.',
    fullDescription: `Music profoundly shapes focus, stress relief, and emotional wellbeing. This system bridges computer vision and recommender systems by classifying real-time emotional states (such as Happy, Sad, Calm, Energetic, Angry, and Neutral) from facial expressions or mood prompts.

Once an emotion is predicted with confidence thresholding, a weighted mapping engine selects curated tracks aligned to target valence and energy characteristics — offering smooth, mood-aware discovery without endless scrolling.`,
    category: 'Computer Vision & RecSys',
    status: 'Completed',
    year: '2024',
    techStack: [
      'Python',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'CNN',
      'Flask',
      'JavaScript',
      'HTML/CSS',
    ],
    image: '/uploads/seed/emotion-music.svg',
    githubUrl: 'https://github.com/likhitha-aiml/emotion-based-music-recommendation',
    demoUrl: '',
    highlights: [
      'Convolutional Neural Network trained for facial expression classification from grayscale crops.',
      'Haar cascade & OpenCV webcam capture pipeline with frame smoothing to prevent jitter.',
      'Mood-to-audio attribute mapping recommending uplifting or calming playlists per emotion.',
      'Privacy-conscious client-triggered inference without storing raw camera frames.',
    ],
    architecture:
      'Webcam / Mood Input -> Face Detection (OpenCV) -> CNN Emotion Classifier -> Temporal Smoothing -> Valence-Energy Track Mapper -> Curated Playlist Feed.',
    metrics: [
      { label: 'Modality', value: 'Vision + Audio' },
      { label: 'Core Model', value: 'CNN Classifier' },
      { label: 'Privacy', value: 'No Frame Store' },
      { label: 'Response', value: 'Instant Mood' },
    ],
    featured: false,
    order: 4,
  },
  {
    title: 'Online Payment Fraud Detection',
    slug: 'online-payment-fraud-detection',
    shortDescription:
      'High-imbalance anomaly detection engine scoring digital payment transactions in real time using SMOTE resampling, Random Forest, and XGBoost with precision-recall optimization.',
    fullDescription: `Digital payment fraud represents a needle-in-a-haystack challenge where fraudulent transactions account for less than 1% of total volume. This system tackles extreme class imbalance through stratified validation, cost-sensitive weighting, and SMOTE resampling before training Random Forest, Isolation Forest, and XGBoost detectors.

Because raw accuracy is misleading on imbalanced financial data, model tuning centers on Precision-Recall AUC, Recall on fraudulent events, and configurable alert thresholds to balance fraud capture against customer friction.`,
    category: 'Fintech & Anomaly Detection',
    status: 'Completed',
    year: '2024',
    techStack: [
      'Python',
      'XGBoost',
      'Scikit-learn',
      'Imbalanced-learn (SMOTE)',
      'Pandas',
      'NumPy',
      'Seaborn',
      'FastAPI',
    ],
    image: '/uploads/seed/fraud-detection.svg',
    githubUrl: 'https://github.com/likhitha-aiml/online-payment-fraud-detection',
    demoUrl: '',
    highlights: [
      'Engineered temporal, velocity, and amount-deviation features from transactional records.',
      'Mitigated extreme class skew using SMOTE inside cross-validation folds to prevent data leakage.',
      'Optimized decision thresholds using Precision-Recall curves and F2-score trade-offs.',
      'Clear risk-tier output (Low / Review / High Risk) for automated payment gateway triage.',
    ],
    architecture:
      'Transaction Stream -> Feature Engineering & Scaling -> Leakage-Free SMOTE Training -> Ensemble Risk Scorer (XGBoost + RF) -> Threshold Triage (Approve / Review / Block).',
    metrics: [
      { label: 'Focus', value: 'PR-AUC / Recall' },
      { label: 'Balance', value: 'SMOTE Pipeline' },
      { label: 'Risk Tiers', value: '3 Levels' },
      { label: 'Sector', value: 'Fintech AI' },
    ],
    featured: false,
    order: 5,
  },
];

const skillsData = [
  { name: 'Python', category: 'Programming', order: 1 },
  { name: 'C', category: 'Programming', order: 2 },
  { name: 'Java', category: 'Programming', order: 3 },
  { name: 'JavaScript', category: 'Programming', order: 4 },
  { name: 'HTML', category: 'Frontend', order: 1 },
  { name: 'CSS', category: 'Frontend', order: 2 },
  { name: 'React', category: 'Frontend', order: 3 },
  { name: 'Artificial Intelligence', category: 'AI/ML', order: 1 },
  { name: 'Machine Learning', category: 'AI/ML', order: 2 },
  { name: 'Deep Learning', category: 'AI/ML', order: 3 },
  { name: 'SQL', category: 'Other', order: 1 },
  { name: 'Git', category: 'Other', order: 2 },
  { name: 'GitHub', category: 'Other', order: 3 },
];

const experienceData = [
  {
    role: 'Undergraduate AI Research Scholar (Capstone)',
    organization: 'Computer Science & AI Lab',
    type: 'Research',
    location: 'Campus Lab',
    startDate: '2025',
    endDate: 'Present',
    isCurrent: true,
    summary:
      'Leading deep learning research on explainable medical image classification combining hybrid EfficientNet-ViT backbones with uncertainty estimation for safer clinical decision support.',
    highlights: [
      'Designed reproducible PyTorch training and evaluation pipelines with stratified MRI splits.',
      'Integrated Monte Carlo Dropout to quantify epistemic uncertainty and highlight low-confidence cases.',
      'Generated Grad-CAM and attention rollout visualizations for interpretable clinical review.',
    ],
    technologies: ['PyTorch', 'EfficientNet', 'ViT', 'Grad-CAM', 'MC Dropout'],
    order: 1,
  },
  {
    role: 'Machine Learning Project Developer',
    organization: 'Academic & Applied AI Portfolio',
    type: 'Freelance',
    location: 'Remote',
    startDate: '2024',
    endDate: '2025',
    isCurrent: false,
    summary:
      'Architected and delivered end-to-end ML applications spanning NLP moderation chatbots, predictive placement analytics, affective computing, and payment fraud detection.',
    highlights: [
      'Built clean REST APIs wrapping trained Scikit-learn, XGBoost, and deep learning models.',
      'Delivered full-stack React + Node.js dashboards with real-time validation and clear visual insights.',
    ],
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'React', 'Node.js', 'MongoDB'],
    order: 2,
  },
  {
    role: 'AI/ML Club Technical Coordinator',
    organization: 'Student Technical Society',
    type: 'Leadership',
    location: 'University Campus',
    startDate: '2023',
    endDate: '2025',
    isCurrent: false,
    summary:
      'Organized peer coding workshops, model-building hackathons, and study sessions introducing undergraduate students to Python, data science, and neural networks.',
    highlights: [
      'Mentored junior peers on data preprocessing, model evaluation metrics, and Git workflows.',
      'Co-led project showcase events encouraging reproducible research notebooks and demos.',
    ],
    technologies: ['Python', 'Jupyter', 'Git', 'Public Speaking'],
    order: 3,
  },
];

const educationData = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science & Engineering (AI & ML Specialization)',
    institution: 'Update Your University Name in Admin Dashboard',
    location: 'India',
    startDate: '2022',
    endDate: '2026',
    gpa: 'Final Year',
    coursework: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning & Neural Networks',
      'Natural Language Processing',
      'Computer Vision',
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems & Computer Networks',
    ],
    highlights: [
      'Specializing in Explainable AI, Vision Transformers, and uncertainty-aware medical imaging.',
      'Active participant in AI hackathons, paper reading circles, and full-stack product builds.',
    ],
    order: 1,
  },
];

const certificationsData = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Stanford Online / DeepLearning.AI (Placeholder — Update in Admin)',
    issueDate: '2025',
    credentialId: '',
    credentialUrl: 'https://www.coursera.org/',
    description:
      'Core foundations in supervised learning, neural networks, decision trees, anomaly detection, and recommender systems.',
    skills: ['Supervised Learning', 'Neural Networks', 'XGBoost'],
    order: 1,
  },
  {
    title: 'Deep Learning & Computer Vision Foundations',
    issuer: 'Add Your Certificate Issuer in Admin',
    issueDate: '2024',
    credentialId: '',
    credentialUrl: '',
    description:
      'CNNs, transfer learning, attention mechanisms, Vision Transformers, and model explainability techniques.',
    skills: ['PyTorch', 'CNN', 'Grad-CAM'],
    order: 2,
  },
  {
    title: 'Full-Stack Web Development (MERN)',
    issuer: 'Add Your Certificate Issuer in Admin',
    issueDate: '2024',
    credentialId: '',
    credentialUrl: '',
    description:
      'Building secure REST APIs with Node.js/Express, MongoDB schemas, JWT auth, and modern React frontends.',
    skills: ['React', 'Node.js', 'MongoDB', 'JWT'],
    order: 3,
  },
];

const achievementsData = [
  {
    title: 'Capstone Research Distinction Track',
    issuer: 'Department of CSE (AI & ML)',
    date: '2025',
    category: 'Publication',
    highlightStat: 'Hybrid XAI',
    description:
      'Selected hybrid EfficientNet + Vision Transformer architecture with Monte Carlo Dropout uncertainty estimation for final-year research evaluation.',
    order: 1,
  },
  {
    title: 'End-to-End AI Portfolio Showcase',
    issuer: 'Applied Engineering',
    date: '2025',
    category: 'Award',
    highlightStat: '5 Systems',
    description:
      'Designed, trained, and integrated five distinct AI/ML systems across healthcare, online safety, education, music intelligence, and fintech.',
    order: 2,
  },
  {
    title: 'Peer Mentorship & AI Workshop Speaker',
    issuer: 'University Tech Community',
    date: '2024',
    category: 'Community',
    highlightStat: 'Leadership',
    description:
      'Guided undergraduate peers through hands-on Python, Scikit-learn, and neural network fundamentals during campus bootcamps.',
    order: 3,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('[Seed] Updating primary profile...');
    await Profile.findOneAndUpdate(
      { singletonKey: 'primary_profile' },
      { $setOnInsert: profileData },
      { upsert: true, new: true }
    );

    console.log('[Seed] Seeding projects (upsert by slug)...');
    for (const proj of projectsData) {
      await Project.findOneAndUpdate(
        { slug: proj.slug },
        { $setOnInsert: proj },
        { upsert: true, new: true }
      );
    }

    const seedIfEmpty = async (Model, data, label) => {
      const count = await Model.countDocuments();
      if (count === 0) {
        await Model.insertMany(data);
        console.log(`[Seed] Inserted ${data.length} ${label}.`);
      } else {
        console.log(`[Seed] Skipping ${label} (${count} already exist).`);
      }
    };

    await seedIfEmpty(Skill, skillsData, 'skills');
    await seedIfEmpty(Experience, experienceData, 'experience entries');
    await seedIfEmpty(Education, educationData, 'education entries');
    await seedIfEmpty(Certification, certificationsData, 'certifications');
    await seedIfEmpty(Achievement, achievementsData, 'achievements');

    console.log('\n[Seed] Portfolio content seeded successfully!');
    console.log('[Seed] Note: No default admin password was created.');
    console.log('[Seed] Create your secure admin account via: npm run setup:admin OR via /admin/login in the browser.');
  } catch (err) {
    console.error('[Seed] Failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
