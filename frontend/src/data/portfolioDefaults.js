import portraitImage from '../../../backend/uploads/seed/likhitha-portrait.svg';

export const DEFAULT_PORTFOLIO = {
  profile: {
    fullName: 'Likhitha Allu',
    displayName: 'Likhitha Allu',
    headline: 'Aspiring AI & Machine Learning Engineer | Full-Stack Developer',
    role: 'B.Tech CSE · Artificial Intelligence & Machine Learning',
    tagline:
      'B.Tech CSE student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering.',
    shortBio:
      'I’m a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering.',
    bio: 'I’m Likhitha Allu, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Lakireddy Balireddy College of Engineering. My interests include AI and machine learning, deep learning, and full-stack development.',
    location: '',
    email: '',
    availability: '',
    isAvailable: false,
    profileImage: portraitImage,
    typingPhrases: ['AI & Machine Learning', 'Curious by design', 'Building with purpose'],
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
  },
  projects: [
    {
      title: 'Brain Tumor Classification with Explainable AI',
      slug: 'brain-tumor-classification-explainable-ai',
      category: 'Medical AI',
      status: 'Research',
      shortDescription:
        'An exploration of MRI classification, model explainability, and uncertainty-aware predictions.',
      description:
        'This project explores a hybrid computer-vision workflow for brain MRI classification. The interface is designed to make model output easier to inspect, pairing predictions with visual explanations and confidence context.',
      techStack: ['Python', 'PyTorch', 'EfficientNet', 'Vision Transformer', 'Grad-CAM'],
      highlights: [
        'Combines local image features with broader spatial context.',
        'Explores visual explanations alongside model predictions.',
        'Treats uncertainty as useful context for reviewing results.',
      ],
      architecture:
        'MRI image → preprocessing → feature extraction → classification → visual explanation and confidence context.',
      featured: true,
      order: 1,
    },
    {
      title: 'Cyberbullying Detection Chatbot',
      slug: 'cyberbullying-detection-chatbot',
      category: 'NLP & Safety',
      status: 'Completed',
      shortDescription:
        'A conversational NLP concept for identifying harmful language and encouraging safer alternatives.',
      description:
        'A text-classification and conversational interface concept focused on online safety. It pairs language analysis with clear feedback so moderation can be more understandable and constructive.',
      techStack: ['Python', 'NLP', 'Transformers', 'Scikit-learn', 'Flask', 'React'],
      highlights: [
        'Processes text and classifies potentially harmful language.',
        'Designed around clear, constructive feedback.',
        'Separates the interface from the inference service.',
      ],
      architecture:
        'Message → text processing → classifier → confidence-aware result → supportive response.',
      featured: true,
      order: 2,
    },
    {
      title: 'Student Placement Prediction',
      slug: 'student-placement-prediction',
      category: 'Predictive Analytics',
      status: 'Completed',
      shortDescription:
        'A student-focused analytics concept that turns academic and skills data into useful readiness insights.',
      description:
        'This project explores supervised learning for placement-readiness estimation. The experience focuses on translating model output into understandable insights that can guide a student’s next steps.',
      techStack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'SHAP', 'Streamlit'],
      highlights: [
        'Compares common classification approaches.',
        'Uses feature insights to make results easier to interpret.',
        'Presents model output through an interactive dashboard concept.',
      ],
      architecture:
        'Student profile → feature preparation → model scoring → feature insights → dashboard.',
      featured: true,
      order: 3,
    },
    {
      title: 'Emotion-Based Music Recommendations',
      slug: 'emotion-based-music-recommendations',
      category: 'Computer Vision',
      status: 'Completed',
      shortDescription:
        'An affective-computing concept connecting mood signals with more personal music discovery.',
      description:
        'A small exploration of emotion recognition and recommendation design. Mood signals are mapped to curated music suggestions, with an emphasis on a simple, responsive user experience.',
      techStack: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'Flask', 'JavaScript'],
      highlights: [
        'Explores visual emotion classification.',
        'Maps mood categories to recommendation attributes.',
        'Designed to avoid retaining raw camera frames.',
      ],
      architecture:
        'Mood input → emotion classification → recommendation mapping → playlist interface.',
      featured: false,
      order: 4,
    },
    {
      title: 'Online Payment Fraud Detection',
      slug: 'online-payment-fraud-detection',
      category: 'Fintech & ML',
      status: 'Completed',
      shortDescription:
        'An imbalanced-data machine-learning workflow for surfacing transactions that may need review.',
      description:
        'This project explores transaction-risk scoring with a focus on class imbalance and useful evaluation measures. The goal is to make model output actionable without presenting a score as certainty.',
      techStack: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'FastAPI'],
      highlights: [
        'Explores strategies for highly imbalanced data.',
        'Focuses evaluation on precision-recall trade-offs.',
        'Groups predictions into review-friendly risk levels.',
      ],
      architecture:
        'Transaction data → feature preparation → risk scoring → thresholding → review workflow.',
      featured: false,
      order: 5,
    },
  ],
  skills: [
    { name: 'Python', category: 'Programming' },
    { name: 'C', category: 'Programming' },
    { name: 'Java', category: 'Programming' },
    { name: 'JavaScript', category: 'Programming' },
    { name: 'HTML', category: 'Frontend' },
    { name: 'CSS', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Artificial Intelligence', category: 'AI/ML' },
    { name: 'Machine Learning', category: 'AI/ML' },
    { name: 'Deep Learning', category: 'AI/ML' },
    { name: 'SQL', category: 'Other' },
    { name: 'Git', category: 'Other' },
    { name: 'GitHub', category: 'Other' },
  ],
  experience: [],
  education: [
    {
      degree: 'B.Tech CSE',
      field: 'Artificial Intelligence and Machine Learning',
      institution: 'Lakireddy Balireddy College of Engineering',
      highlights: [],
    },
  ],
  certifications: [],
  achievements: [],
  resume: null,
};
