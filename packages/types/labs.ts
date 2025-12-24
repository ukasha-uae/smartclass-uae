import { LabCategory } from '@smartclass-uae/types';

// ============================================
// Virtual Lab Configuration
// ============================================

export interface LabExperiment {
  id: string;
  title: string;
  category: LabCategory;
  description: string;
  icon: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // minutes
  isPremium: boolean;
}

// ============================================
// Science Labs
// ============================================

export const PHYSICS_LABS: LabExperiment[] = [
  {
    id: 'physics_pendulum',
    title: 'Simple Pendulum',
    category: LabCategory.PHYSICS,
    description: 'Study the relationship between length and period of oscillation',
    icon: '⚖️',
    difficulty: 'beginner',
    estimatedTime: 15,
    isPremium: false,
  },
  {
    id: 'physics_circuits',
    title: 'Electric Circuits',
    category: LabCategory.PHYSICS,
    description: 'Build circuits and measure voltage, current, and resistance',
    icon: '⚡',
    difficulty: 'intermediate',
    estimatedTime: 20,
    isPremium: false,
  },
  {
    id: 'physics_optics',
    title: 'Ray Optics',
    category: LabCategory.PHYSICS,
    description: 'Explore reflection, refraction, and lens behavior',
    icon: '🔍',
    difficulty: 'intermediate',
    estimatedTime: 25,
    isPremium: true,
  },
  {
    id: 'physics_mechanics',
    title: 'Projectile Motion',
    category: LabCategory.PHYSICS,
    description: 'Analyze trajectories under gravity and air resistance',
    icon: '🎯',
    difficulty: 'advanced',
    estimatedTime: 30,
    isPremium: true,
  },
];

export const CHEMISTRY_LABS: LabExperiment[] = [
  {
    id: 'chemistry_periodic_table',
    title: 'Periodic Table Explorer',
    category: LabCategory.CHEMISTRY,
    description: 'Interactive exploration of elements and their properties',
    icon: '🧪',
    difficulty: 'beginner',
    estimatedTime: 15,
    isPremium: false,
  },
  {
    id: 'chemistry_reactions',
    title: 'Chemical Reactions',
    category: LabCategory.CHEMISTRY,
    description: 'Simulate common reactions and observe products',
    icon: '💥',
    difficulty: 'intermediate',
    estimatedTime: 20,
    isPremium: false,
  },
  {
    id: 'chemistry_titration',
    title: 'Acid-Base Titration',
    category: LabCategory.CHEMISTRY,
    description: 'Determine unknown concentrations through titration',
    icon: '⚗️',
    difficulty: 'advanced',
    estimatedTime: 25,
    isPremium: true,
  },
];

export const BIOLOGY_LABS: LabExperiment[] = [
  {
    id: 'biology_cell',
    title: 'Cell Structure',
    category: LabCategory.BIOLOGY,
    description: '3D exploration of plant and animal cells',
    icon: '🔬',
    difficulty: 'beginner',
    estimatedTime: 15,
    isPremium: false,
  },
  {
    id: 'biology_dissection',
    title: 'Virtual Dissection',
    category: LabCategory.BIOLOGY,
    description: 'Dissect and study anatomy without real specimens',
    icon: '🐸',
    difficulty: 'intermediate',
    estimatedTime: 30,
    isPremium: true,
  },
  {
    id: 'biology_ecosystem',
    title: 'Ecosystem Modeling',
    category: LabCategory.BIOLOGY,
    description: 'Simulate predator-prey relationships and population dynamics',
    icon: '🌿',
    difficulty: 'advanced',
    estimatedTime: 25,
    isPremium: true,
  },
];

// ============================================
// Mathematics Labs
// ============================================

export const MATHEMATICS_LABS: LabExperiment[] = [
  {
    id: 'math_graphing',
    title: 'Function Graphing',
    category: LabCategory.MATHEMATICS,
    description: 'Plot functions, derivatives, and integrals',
    icon: '📊',
    difficulty: 'beginner',
    estimatedTime: 20,
    isPremium: false,
  },
  {
    id: 'math_geometry',
    title: 'Geometry Workshop',
    category: LabCategory.MATHEMATICS,
    description: 'Construct shapes and explore transformations',
    icon: '📐',
    difficulty: 'beginner',
    estimatedTime: 15,
    isPremium: false,
  },
  {
    id: 'math_statistics',
    title: 'Statistics Visualizer',
    category: LabCategory.MATHEMATICS,
    description: 'Analyze data distributions and probability',
    icon: '📈',
    difficulty: 'intermediate',
    estimatedTime: 20,
    isPremium: true,
  },
  {
    id: 'math_algebra',
    title: 'Algebra Solver',
    category: LabCategory.MATHEMATICS,
    description: 'Solve equations with step-by-step explanations',
    icon: '🔢',
    difficulty: 'intermediate',
    estimatedTime: 25,
    isPremium: true,
  },
];

export const ALL_LABS = [
  ...PHYSICS_LABS,
  ...CHEMISTRY_LABS,
  ...BIOLOGY_LABS,
  ...MATHEMATICS_LABS,
];

// ============================================
// Lab Utilities
// ============================================

export const getLabsByCategory = (category: LabCategory): LabExperiment[] => {
  return ALL_LABS.filter((lab) => lab.category === category);
};

export const getFreeLabs = (): LabExperiment[] => {
  return ALL_LABS.filter((lab) => !lab.isPremium);
};

export const getPremiumLabs = (): LabExperiment[] => {
  return ALL_LABS.filter((lab) => lab.isPremium);
};

export const getLabById = (id: string): LabExperiment | undefined => {
  return ALL_LABS.find((lab) => lab.id === id);
};
