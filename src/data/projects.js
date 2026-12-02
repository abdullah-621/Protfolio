export const projectCategories = [
  'All',
  'Computer Vision',
  'NLP & LLMs',
  'Web & Tools'
];

export const projectsData = [
  {
    id: 'proj-leaf-vision-pipeline',
    title: '[Editable Project] Multi-Crop Leaf Disease Experiment Pipeline',
    category: 'Computer Vision',
    status: 'Template Placeholder · Update Repo Details',
    description:
      'Modular PyTorch training and evaluation workspace supporting comparative and unified classification experiments for tea, jute, and wheat leaf imagery. Replace this entry with your finalized repository summary.',
    details:
      'Structured around clean dataset loaders, augmentation pipelines, configurable backbone experiments, and reproducible evaluation logs. Update src/data/projects.js with exact repository URLs and verified implementation notes.',
    technologies: ['Python', 'PyTorch', 'OpenCV', 'scikit-learn'],
    thumbnail: '/assets/images/project-vision-pipeline.svg',
    thumbnailAlt: 'Architecture diagram of a modular computer vision training pipeline',
    githubUrl: 'https://github.com/abdullah-621',
    demoUrl: null
  },
  {
    id: 'proj-retinal-fusion-lab',
    title: '[Editable Project] Dual-Branch CNN Feature Fusion Prototype',
    category: 'Computer Vision',
    status: 'Template Placeholder · Update Repo Details',
    description:
      'Experimental notebook and model architecture prototype exploring multi-branch CNN feature fusion blocks for fundus image representation. Update with specific repository details when published.',
    details:
      'Demonstrates clean separation of feature extractors, channel-aligned fusion layers, and gradient-based visualization hooks. Edit src/data/projects.js to link the dedicated repository and demo.',
    technologies: ['Python', 'TensorFlow / Keras', 'NumPy', 'Matplotlib'],
    thumbnail: '/assets/images/project-fusion-lab.svg',
    thumbnailAlt: 'Diagram showing dual-branch convolutional feature fusion layers',
    githubUrl: 'https://github.com/abdullah-621',
    demoUrl: null
  },
  {
    id: 'proj-bangla-dialogue-studio',
    title: '[Editable Project] Bangla Dialogue Annotation & Summarization Toolkit',
    category: 'NLP & LLMs',
    status: 'Template Placeholder · Update Repo Details',
    description:
      'Schema validation and corpus formatting utilities for multi-speaker Bangla dialogue transcripts and paired abstractive summaries. Replace placeholder metadata with your live repo details.',
    details:
      'Includes UTF-8 Bangla normalization checks, speaker-turn validation scripts, and prompt formatting templates for sequence-to-sequence and LLM evaluation. Update src/data/projects.js when ready.',
    technologies: ['Python', 'Hugging Face', 'PyTorch', 'JSONL Schema'],
    thumbnail: '/assets/images/project-bangla-nlp.svg',
    thumbnailAlt: 'Schematic showing Bangla dialogue normalization and summarization token flow',
    githubUrl: 'https://github.com/abdullah-621',
    demoUrl: null
  },
  {
    id: 'proj-research-portfolio',
    title: 'Academic & AI Research Portfolio Web Application',
    category: 'Web & Tools',
    status: 'Completed Static Web Build',
    description:
      'Responsive, zero-backend React + Vite portfolio engineered with custom CSS design tokens, light/dark themes, interactive filtering, and accessible modal previews.',
    details:
      'Built purely with React JSX, custom CSS3 variables, Lucide icons, and Motion animations. Content is decoupled into clean local JavaScript data modules under src/data/ for effortless static deployment on Vercel.',
    technologies: ['React', 'JavaScript (JSX)', 'Vite', 'CSS3'],
    thumbnail: '/assets/images/project-portfolio-web.svg',
    thumbnailAlt: 'Wireframe illustration of responsive academic portfolio layout',
    githubUrl: 'https://github.com/abdullah-621',
    demoUrl: null
  }
];
