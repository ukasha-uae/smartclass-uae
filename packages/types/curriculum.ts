import { CurriculumType, GradeLevel, Subject, Language } from '@smartclass-uae/types';

// ============================================
// Curriculum Configuration
// ============================================

export interface CurriculumConfig {
  id: CurriculumType;
  name: Record<Language, string>;
  description: Record<Language, string>;
  grades: GradeLevel[];
  subjects: Subject[];
  icon: string;
  color: string;
}

export const CURRICULA: CurriculumConfig[] = [
  {
    id: CurriculumType.MOE,
    name: {
      [Language.ENGLISH]: 'Ministry of Education (MoE)',
      [Language.ARABIC]: 'وزارة التربية والتعليم',
    },
    description: {
      [Language.ENGLISH]: 'UAE National Curriculum - Arabic & English Tracks',
      [Language.ARABIC]: 'المنهج الوطني الإماراتي - المسار العربي والإنجليزي',
    },
    grades: [
      GradeLevel.MOE_1,
      GradeLevel.MOE_2,
      GradeLevel.MOE_3,
      GradeLevel.MOE_4,
      GradeLevel.MOE_5,
      GradeLevel.MOE_6,
      GradeLevel.MOE_7,
      GradeLevel.MOE_8,
      GradeLevel.MOE_9,
      GradeLevel.MOE_10,
      GradeLevel.MOE_11,
      GradeLevel.MOE_12,
    ],
    subjects: [
      Subject.MATHEMATICS,
      Subject.PHYSICS,
      Subject.CHEMISTRY,
      Subject.BIOLOGY,
      Subject.ENGLISH,
      Subject.ARABIC,
      Subject.ISLAMIC_STUDIES,
      Subject.SOCIAL_STUDIES,
    ],
    icon: '🇦🇪',
    color: '#00843D',
  },
  {
    id: CurriculumType.UK,
    name: {
      [Language.ENGLISH]: 'UK Curriculum',
      [Language.ARABIC]: 'المنهج البريطاني',
    },
    description: {
      [Language.ENGLISH]: 'Key Stages 1-4, GCSE, A-Level',
      [Language.ARABIC]: 'المراحل الأساسية 1-4، GCSE، المستوى المتقدم',
    },
    grades: [
      GradeLevel.UK_KS1_Y1,
      GradeLevel.UK_KS1_Y2,
      GradeLevel.UK_KS2_Y3,
      GradeLevel.UK_KS2_Y4,
      GradeLevel.UK_KS2_Y5,
      GradeLevel.UK_KS2_Y6,
      GradeLevel.UK_KS3_Y7,
      GradeLevel.UK_KS3_Y8,
      GradeLevel.UK_KS3_Y9,
      GradeLevel.UK_KS4_Y10,
      GradeLevel.UK_KS4_Y11,
    ],
    subjects: [
      Subject.MATHEMATICS,
      Subject.PHYSICS,
      Subject.CHEMISTRY,
      Subject.BIOLOGY,
      Subject.ENGLISH,
      Subject.COMPUTER_SCIENCE,
    ],
    icon: '🇬🇧',
    color: '#012169',
  },
  {
    id: CurriculumType.IB,
    name: {
      [Language.ENGLISH]: 'International Baccalaureate (IB)',
      [Language.ARABIC]: 'البكالوريا الدولية',
    },
    description: {
      [Language.ENGLISH]: 'PYP, MYP, and Diploma Programme',
      [Language.ARABIC]: 'برنامج السنوات الابتدائية والمتوسطة والدبلوما',
    },
    grades: [
      GradeLevel.IB_PYP_Y1,
      GradeLevel.IB_PYP_Y5,
      GradeLevel.IB_MYP_Y1,
      GradeLevel.IB_MYP_Y5,
      GradeLevel.IB_DP_Y1,
      GradeLevel.IB_DP_Y2,
    ],
    subjects: [
      Subject.MATHEMATICS,
      Subject.PHYSICS,
      Subject.CHEMISTRY,
      Subject.BIOLOGY,
      Subject.ENGLISH,
      Subject.COMPUTER_SCIENCE,
    ],
    icon: '🌍',
    color: '#B8282F',
  },
  {
    id: CurriculumType.AMERICAN,
    name: {
      [Language.ENGLISH]: 'American Curriculum',
      [Language.ARABIC]: 'المنهج الأمريكي',
    },
    description: {
      [Language.ENGLISH]: 'Common Core State Standards & AP',
      [Language.ARABIC]: 'المعايير الأساسية المشتركة والمستوى المتقدم',
    },
    grades: [
      GradeLevel.US_K,
      GradeLevel.US_1,
      GradeLevel.US_2,
      GradeLevel.US_3,
      GradeLevel.US_4,
      GradeLevel.US_5,
      GradeLevel.US_6,
      GradeLevel.US_7,
      GradeLevel.US_8,
      GradeLevel.US_9,
      GradeLevel.US_10,
      GradeLevel.US_11,
      GradeLevel.US_12,
    ],
    subjects: [
      Subject.MATHEMATICS,
      Subject.PHYSICS,
      Subject.CHEMISTRY,
      Subject.BIOLOGY,
      Subject.ENGLISH,
      Subject.COMPUTER_SCIENCE,
    ],
    icon: '🇺🇸',
    color: '#3C3B6E',
  },
];

// ============================================
// Grade Level Utilities
// ============================================

export const getGradeDisplayName = (grade: GradeLevel, language: Language): string => {
  const gradeNames: Record<GradeLevel, Record<Language, string>> = {
    // MoE
    [GradeLevel.MOE_1]: { en: 'Grade 1', ar: 'الصف الأول' },
    [GradeLevel.MOE_2]: { en: 'Grade 2', ar: 'الصف الثاني' },
    [GradeLevel.MOE_3]: { en: 'Grade 3', ar: 'الصف الثالث' },
    [GradeLevel.MOE_4]: { en: 'Grade 4', ar: 'الصف الرابع' },
    [GradeLevel.MOE_5]: { en: 'Grade 5', ar: 'الصف الخامس' },
    [GradeLevel.MOE_6]: { en: 'Grade 6', ar: 'الصف السادس' },
    [GradeLevel.MOE_7]: { en: 'Grade 7', ar: 'الصف السابع' },
    [GradeLevel.MOE_8]: { en: 'Grade 8', ar: 'الصف الثامن' },
    [GradeLevel.MOE_9]: { en: 'Grade 9', ar: 'الصف التاسع' },
    [GradeLevel.MOE_10]: { en: 'Grade 10', ar: 'الصف العاشر' },
    [GradeLevel.MOE_11]: { en: 'Grade 11', ar: 'الصف الحادي عشر' },
    [GradeLevel.MOE_12]: { en: 'Grade 12', ar: 'الصف الثاني عشر' },
    
    // UK
    [GradeLevel.UK_KS1_Y1]: { en: 'Year 1 (KS1)', ar: 'السنة 1 (المرحلة الأساسية 1)' },
    [GradeLevel.UK_KS1_Y2]: { en: 'Year 2 (KS1)', ar: 'السنة 2 (المرحلة الأساسية 1)' },
    [GradeLevel.UK_KS2_Y3]: { en: 'Year 3 (KS2)', ar: 'السنة 3 (المرحلة الأساسية 2)' },
    [GradeLevel.UK_KS2_Y4]: { en: 'Year 4 (KS2)', ar: 'السنة 4 (المرحلة الأساسية 2)' },
    [GradeLevel.UK_KS2_Y5]: { en: 'Year 5 (KS2)', ar: 'السنة 5 (المرحلة الأساسية 2)' },
    [GradeLevel.UK_KS2_Y6]: { en: 'Year 6 (KS2)', ar: 'السنة 6 (المرحلة الأساسية 2)' },
    [GradeLevel.UK_KS3_Y7]: { en: 'Year 7 (KS3)', ar: 'السنة 7 (المرحلة الأساسية 3)' },
    [GradeLevel.UK_KS3_Y8]: { en: 'Year 8 (KS3)', ar: 'السنة 8 (المرحلة الأساسية 3)' },
    [GradeLevel.UK_KS3_Y9]: { en: 'Year 9 (KS3)', ar: 'السنة 9 (المرحلة الأساسية 3)' },
    [GradeLevel.UK_KS4_Y10]: { en: 'Year 10 (KS4/GCSE)', ar: 'السنة 10 (GCSE)' },
    [GradeLevel.UK_KS4_Y11]: { en: 'Year 11 (KS4/GCSE)', ar: 'السنة 11 (GCSE)' },
    
    // IB
    [GradeLevel.IB_PYP_Y1]: { en: 'PYP Year 1', ar: 'السنوات الابتدائية 1' },
    [GradeLevel.IB_PYP_Y5]: { en: 'PYP Year 5', ar: 'السنوات الابتدائية 5' },
    [GradeLevel.IB_MYP_Y1]: { en: 'MYP Year 1', ar: 'السنوات المتوسطة 1' },
    [GradeLevel.IB_MYP_Y5]: { en: 'MYP Year 5', ar: 'السنوات المتوسطة 5' },
    [GradeLevel.IB_DP_Y1]: { en: 'DP Year 1', ar: 'الدبلوما 1' },
    [GradeLevel.IB_DP_Y2]: { en: 'DP Year 2', ar: 'الدبلوما 2' },
    
    // American
    [GradeLevel.US_K]: { en: 'Kindergarten', ar: 'روضة الأطفال' },
    [GradeLevel.US_1]: { en: '1st Grade', ar: 'الصف الأول' },
    [GradeLevel.US_2]: { en: '2nd Grade', ar: 'الصف الثاني' },
    [GradeLevel.US_3]: { en: '3rd Grade', ar: 'الصف الثالث' },
    [GradeLevel.US_4]: { en: '4th Grade', ar: 'الصف الرابع' },
    [GradeLevel.US_5]: { en: '5th Grade', ar: 'الصف الخامس' },
    [GradeLevel.US_6]: { en: '6th Grade', ar: 'الصف السادس' },
    [GradeLevel.US_7]: { en: '7th Grade', ar: 'الصف السابع' },
    [GradeLevel.US_8]: { en: '8th Grade', ar: 'الصف الثامن' },
    [GradeLevel.US_9]: { en: '9th Grade', ar: 'الصف التاسع' },
    [GradeLevel.US_10]: { en: '10th Grade', ar: 'الصف العاشر' },
    [GradeLevel.US_11]: { en: '11th Grade', ar: 'الصف الحادي عشر' },
    [GradeLevel.US_12]: { en: '12th Grade', ar: 'الصف الثاني عشر' },
  };

  return gradeNames[grade][language];
};

// ============================================
// Subject Utilities
// ============================================

export const getSubjectDisplayName = (subject: Subject, language: Language): string => {
  const subjectNames: Record<Subject, Record<Language, string>> = {
    [Subject.MATHEMATICS]: { en: 'Mathematics', ar: 'الرياضيات' },
    [Subject.PHYSICS]: { en: 'Physics', ar: 'الفيزياء' },
    [Subject.CHEMISTRY]: { en: 'Chemistry', ar: 'الكيمياء' },
    [Subject.BIOLOGY]: { en: 'Biology', ar: 'الأحياء' },
    [Subject.ENGLISH]: { en: 'English', ar: 'اللغة الإنجليزية' },
    [Subject.ARABIC]: { en: 'Arabic', ar: 'اللغة العربية' },
    [Subject.ISLAMIC_STUDIES]: { en: 'Islamic Studies', ar: 'التربية الإسلامية' },
    [Subject.SOCIAL_STUDIES]: { en: 'Social Studies', ar: 'الدراسات الاجتماعية' },
    [Subject.COMPUTER_SCIENCE]: { en: 'Computer Science', ar: 'علوم الحاسوب' },
  };

  return subjectNames[subject][language];
};

export const getSubjectIcon = (subject: Subject): string => {
  const icons: Record<Subject, string> = {
    [Subject.MATHEMATICS]: '🔢',
    [Subject.PHYSICS]: '⚛️',
    [Subject.CHEMISTRY]: '🧪',
    [Subject.BIOLOGY]: '🧬',
    [Subject.ENGLISH]: '📖',
    [Subject.ARABIC]: '📚',
    [Subject.ISLAMIC_STUDIES]: '🕌',
    [Subject.SOCIAL_STUDIES]: '🌍',
    [Subject.COMPUTER_SCIENCE]: '💻',
  };

  return icons[subject];
};

// ============================================
// Curriculum Utilities
// ============================================

export const getCurriculumById = (id: CurriculumType): CurriculumConfig | undefined => {
  return CURRICULA.find((c) => c.id === id);
};

export const getGradesForCurriculum = (curriculumId: CurriculumType): GradeLevel[] => {
  const curriculum = getCurriculumById(curriculumId);
  return curriculum?.grades || [];
};

export const getSubjectsForCurriculum = (curriculumId: CurriculumType): Subject[] => {
  const curriculum = getCurriculumById(curriculumId);
  return curriculum?.subjects || [];
};
