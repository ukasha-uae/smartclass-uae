import { Subject, CurriculumType, GradeLevel } from '@smartclass-uae/types';

export type QuestionType = 
  | 'multiple-choice' 
  | 'true-false' 
  | 'number-input' 
  | 'fill-blank'
  | 'multiple-select';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  question: string;
  questionAr?: string;
  explanation: string;
  explanationAr?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number; // seconds
  points: number;
  subject: Subject;
  curriculum: CurriculumType;
  grade: GradeLevel;
  topic: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  optionsAr?: string[];
  correctAnswer: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  correctAnswer: boolean;
}

export interface NumberInputQuestion extends BaseQuestion {
  type: 'number-input';
  correctAnswer: number;
  acceptableRange?: number; // Allow answers within +/- this range
  unit?: string; // e.g., "cm", "kg", "%"
  unitAr?: string;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-blank';
  correctAnswers: string[]; // Multiple acceptable answers
  caseSensitive?: boolean;
}

export interface MultipleSelectQuestion extends BaseQuestion {
  type: 'multiple-select';
  options: string[];
  optionsAr?: string[];
  correctAnswers: number[]; // Array of correct option indices
}

export type QuizQuestion = 
  | MultipleChoiceQuestion 
  | TrueFalseQuestion 
  | NumberInputQuestion 
  | FillBlankQuestion
  | MultipleSelectQuestion;

// Legacy support - convert old questions to new format
export function isLegacyQuestion(q: any): q is { correctAnswer: number } {
  return typeof q.correctAnswer === 'number' && !q.type;
}

export function convertLegacyQuestion(q: any): MultipleChoiceQuestion {
  return {
    ...q,
    type: 'multiple-choice' as const,
  };
}

// Type guard to check if question is multiple choice
export function isMultipleChoice(q: QuizQuestion): q is MultipleChoiceQuestion {
  return q.type === 'multiple-choice';
}

// Type guard to check if question has options
export function hasOptions(q: QuizQuestion): q is MultipleChoiceQuestion | MultipleSelectQuestion {
  return q.type === 'multiple-choice' || q.type === 'multiple-select';
}

// Grade 8 MoE Mathematics Questions
export const GRADE_8_MATH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'moe_g8_math_001',
    type: 'multiple-choice',
    question: 'What is the value of 3² + 4²?',
    questionAr: 'ما هي قيمة ٣² + ٤²؟',
    options: ['12', '25', '49', '16'],
    optionsAr: ['١٢', '٢٥', '٤٩', '١٦'],
    correctAnswer: 1,
    explanation: '3² = 9 and 4² = 16, so 9 + 16 = 25',
    explanationAr: '٣² = ٩ و ٤² = ١٦، إذن ٩ + ١٦ = ٢٥',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Powers and Roots',
  },
  {
    id: 'moe_g8_math_002',
    question: 'Solve for x: 2x + 5 = 15',
    questionAr: 'احسب قيمة س: ٢س + ٥ = ١٥',
    options: ['x = 5', 'x = 10', 'x = 7.5', 'x = 20'],
    optionsAr: ['س = ٥', 'س = ١٠', 'س = ٧.٥', 'س = ٢٠'],
    correctAnswer: 0,
    explanation: 'Subtract 5 from both sides: 2x = 10, then divide by 2: x = 5',
    explanationAr: 'اطرح ٥ من الطرفين: ٢س = ١٠، ثم اقسم على ٢: س = ٥',
    difficulty: 'easy',
    timeLimit: 20,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Linear Equations',
  },
  {
    id: 'moe_g8_math_003',
    question: 'What is 15% of 200?',
    questionAr: 'ما هي نسبة ١٥٪ من ٢٠٠؟',
    options: ['30', '25', '35', '20'],
    optionsAr: ['٣٠', '٢٥', '٣٥', '٢٠'],
    correctAnswer: 0,
    explanation: '15% × 200 = (15/100) × 200 = 30',
    explanationAr: '١٥٪ × ٢٠٠ = (١٥/١٠٠) × ٢٠٠ = ٣٠',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Percentages',
  },
  {
    id: 'moe_g8_math_004',
    question: 'The area of a square is 64 cm². What is the length of its side?',
    questionAr: 'مساحة مربع ٦٤ سم². ما طول ضلعه؟',
    options: ['8 cm', '16 cm', '32 cm', '4 cm'],
    optionsAr: ['٨ سم', '١٦ سم', '٣٢ سم', '٤ سم'],
    correctAnswer: 0,
    explanation: 'Side = √Area = √64 = 8 cm',
    explanationAr: 'الضلع = √المساحة = √٦٤ = ٨ سم',
    difficulty: 'medium',
    timeLimit: 20,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Geometry',
  },
  {
    id: 'moe_g8_math_005',
    question: 'Simplify: 3(x + 2) - 2(x - 1)',
    questionAr: 'بسّط: ٣(س + ٢) - ٢(س - ١)',
    options: ['x + 8', 'x + 4', '5x + 4', 'x + 6'],
    optionsAr: ['س + ٨', 'س + ٤', '٥س + ٤', 'س + ٦'],
    correctAnswer: 0,
    explanation: '3x + 6 - 2x + 2 = x + 8',
    explanationAr: '٣س + ٦ - ٢س + ٢ = س + ٨',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Algebraic Expressions',
  },
  {
    id: 'moe_g8_math_006',
    question: 'In Dubai, a car travels 120 km in 2 hours. What is its average speed?',
    questionAr: 'في دبي، تقطع سيارة ١٢٠ كم في ساعتين. ما متوسط سرعتها؟',
    options: ['60 km/h', '240 km/h', '120 km/h', '30 km/h'],
    optionsAr: ['٦٠ كم/س', '٢٤٠ كم/س', '١٢٠ كم/س', '٣٠ كم/س'],
    correctAnswer: 0,
    explanation: 'Speed = Distance ÷ Time = 120 ÷ 2 = 60 km/h',
    explanationAr: 'السرعة = المسافة ÷ الزمن = ١٢٠ ÷ ٢ = ٦٠ كم/س',
    difficulty: 'easy',
    timeLimit: 20,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Speed and Distance',
  },
  {
    id: 'moe_g8_math_007',
    question: 'What is the value of π (pi) approximately?',
    questionAr: 'ما هي القيمة التقريبية لـ π (باي)؟',
    options: ['3.14', '2.71', '1.41', '3.33'],
    optionsAr: ['٣.١٤', '٢.٧١', '١.٤١', '٣.٣٣'],
    correctAnswer: 0,
    explanation: 'π (pi) ≈ 3.14159..., commonly approximated as 3.14',
    explanationAr: 'π (باي) ≈ ٣.١٤١٥٩...، تقريباً ٣.١٤',
    difficulty: 'easy',
    timeLimit: 10,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Constants',
  },
  {
    id: 'moe_g8_math_008',
    question: 'The Burj Khalifa is 828 meters tall. Express this in kilometers.',
    questionAr: 'يبلغ ارتفاع برج خليفة ٨٢٨ متراً. عبّر عن ذلك بالكيلومترات.',
    options: ['0.828 km', '8.28 km', '82.8 km', '8280 km'],
    optionsAr: ['٠.٨٢٨ كم', '٨.٢٨ كم', '٨٢.٨ كم', '٨٢٨٠ كم'],
    correctAnswer: 0,
    explanation: '1 km = 1000 m, so 828 m = 828 ÷ 1000 = 0.828 km',
    explanationAr: '١ كم = ١٠٠٠ م، إذن ٨٢٨ م = ٨٢٨ ÷ ١٠٠٠ = ٠.٨٢٨ كم',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Unit Conversion',
  },
  {
    id: 'moe_g8_math_009',
    question: 'What is the next number in the sequence: 2, 6, 12, 20, ?',
    questionAr: 'ما هو العدد التالي في المتتالية: ٢، ٦، ١٢، ٢٠، ؟',
    options: ['30', '28', '24', '32'],
    optionsAr: ['٣٠', '٢٨', '٢٤', '٣٢'],
    correctAnswer: 0,
    explanation: 'Pattern: n(n+1) where n = 1,2,3,4,5... So 5(5+1) = 30',
    explanationAr: 'النمط: ن(ن+١) حيث ن = ١،٢،٣،٤،٥... إذن ٥(٥+١) = ٣٠',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Number Patterns',
  },
  {
    id: 'moe_g8_math_010',
    question: 'A circle has a radius of 7 cm. What is its circumference? (Use π ≈ 3.14)',
    questionAr: 'دائرة نصف قطرها ٧ سم. ما محيطها؟ (استخدم π ≈ ٣.١٤)',
    options: ['43.96 cm', '153.86 cm', '21.98 cm', '49 cm'],
    optionsAr: ['٤٣.٩٦ سم', '١٥٣.٨٦ سم', '٢١.٩٨ سم', '٤٩ سم'],
    correctAnswer: 0,
    explanation: 'Circumference = 2πr = 2 × 3.14 × 7 = 43.96 cm',
    explanationAr: 'المحيط = ٢πنق = ٢ × ٣.١٤ × ٧ = ٤٣.٩٦ سم',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Circle Geometry',
  },
  {
    id: 'moe_g8_math_011',
    question: 'If a = 3 and b = 4, what is a² + b² - 2ab?',
    questionAr: 'إذا كان أ = ٣ و ب = ٤، ما قيمة أ² + ب² - ٢أب؟',
    options: ['1', '7', '25', '-1'],
    optionsAr: ['١', '٧', '٢٥', '-١'],
    correctAnswer: 0,
    explanation: '3² + 4² - 2(3)(4) = 9 + 16 - 24 = 1. This is (a-b)² = (3-4)² = 1',
    explanationAr: '٣² + ٤² - ٢(٣)(٤) = ٩ + ١٦ - ٢٤ = ١. هذا (أ-ب)² = (٣-٤)² = ١',
    difficulty: 'hard',
    timeLimit: 30,
    points: 200,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Algebraic Identities',
  },
  {
    id: 'moe_g8_math_012',
    question: 'The temperature in Abu Dhabi is 42°C. What is it in Fahrenheit? (F = 9C/5 + 32)',
    questionAr: 'درجة الحرارة في أبو ظبي ٤٢°س. ما هي بالفهرنهايت؟ (ف = ٩س/٥ + ٣٢)',
    options: ['107.6°F', '75.6°F', '98.6°F', '112°F'],
    optionsAr: ['١٠٧.٦°ف', '٧٥.٦°ف', '٩٨.٦°ف', '١١٢°ف'],
    correctAnswer: 0,
    explanation: 'F = (9 × 42)/5 + 32 = 75.6 + 32 = 107.6°F',
    explanationAr: 'ف = (٩ × ٤٢)/٥ + ٣٢ = ٧٥.٦ + ٣٢ = ١٠٧.٦°ف',
    difficulty: 'hard',
    timeLimit: 30,
    points: 200,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Temperature Conversion',
  },
  {
    id: 'moe_g8_math_013',
    question: 'What is the probability of rolling a 6 on a fair dice?',
    questionAr: 'ما احتمال الحصول على ٦ عند رمي حجر نرد عادي؟',
    options: ['1/6', '1/2', '1/3', '1/12'],
    optionsAr: ['١/٦', '١/٢', '١/٣', '١/١٢'],
    correctAnswer: 0,
    explanation: 'There is 1 favorable outcome (rolling 6) out of 6 possible outcomes',
    explanationAr: 'هناك نتيجة واحدة مواتية (الحصول على ٦) من أصل ٦ نتائج محتملة',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Probability',
  },
  {
    id: 'moe_g8_math_014',
    question: 'Simplify: √144',
    questionAr: 'بسّط: √١٤٤',
    options: ['12', '72', '24', '6'],
    optionsAr: ['١٢', '٧٢', '٢٤', '٦'],
    correctAnswer: 0,
    explanation: '√144 = 12 because 12 × 12 = 144',
    explanationAr: '√١٤٤ = ١٢ لأن ١٢ × ١٢ = ١٤٤',
    difficulty: 'easy',
    timeLimit: 10,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Square Roots',
  },
  {
    id: 'moe_g8_math_015',
    question: 'In a class of 30 students, 18 are boys. What fraction are girls?',
    questionAr: 'في صف من ٣٠ طالباً، ١٨ منهم ذكور. ما هي نسبة الإناث؟',
    options: ['2/5', '3/5', '1/2', '1/3'],
    optionsAr: ['٢/٥', '٣/٥', '١/٢', '١/٣'],
    correctAnswer: 0,
    explanation: 'Girls = 30 - 18 = 12. Fraction = 12/30 = 2/5',
    explanationAr: 'الإناث = ٣٠ - ١٨ = ١٢. النسبة = ١٢/٣٠ = ٢/٥',
    difficulty: 'medium',
    timeLimit: 20,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Fractions',
  },
  {
    id: 'moe_g8_math_016',
    question: 'The sum of three consecutive numbers is 45. What is the middle number?',
    questionAr: 'مجموع ثلاثة أعداد متتالية هو ٤٥. ما هو العدد الأوسط؟',
    options: ['15', '14', '16', '13'],
    optionsAr: ['١٥', '١٤', '١٦', '١٣'],
    correctAnswer: 0,
    explanation: 'Let numbers be n-1, n, n+1. Sum = 3n = 45, so n = 15',
    explanationAr: 'لتكن الأعداد ن-١، ن، ن+١. المجموع = ٣ن = ٤٥، إذن ن = ١٥',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Number Problems',
  },
  {
    id: 'moe_g8_math_017',
    question: 'A shop in Dubai Mall offers 25% discount on 400 AED item. What is the sale price?',
    questionAr: 'متجر في دبي مول يقدم خصم ٢٥٪ على سلعة بـ ٤٠٠ درهم. ما السعر بعد الخصم؟',
    options: ['300 AED', '100 AED', '350 AED', '325 AED'],
    optionsAr: ['٣٠٠ درهم', '١٠٠ درهم', '٣٥٠ درهم', '٣٢٥ درهم'],
    correctAnswer: 0,
    explanation: 'Discount = 25% of 400 = 100 AED. Sale price = 400 - 100 = 300 AED',
    explanationAr: 'الخصم = ٢٥٪ من ٤٠٠ = ١٠٠ درهم. السعر = ٤٠٠ - ١٠٠ = ٣٠٠ درهم',
    difficulty: 'easy',
    timeLimit: 20,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Discount Problems',
  },
  {
    id: 'moe_g8_math_018',
    question: 'What is the LCM (Least Common Multiple) of 12 and 18?',
    questionAr: 'ما هو المضاعف المشترك الأصغر لـ ١٢ و ١٨؟',
    options: ['36', '6', '216', '72'],
    optionsAr: ['٣٦', '٦', '٢١٦', '٧٢'],
    correctAnswer: 0,
    explanation: 'Multiples of 12: 12, 24, 36... Multiples of 18: 18, 36... LCM = 36',
    explanationAr: 'مضاعفات ١٢: ١٢، ٢٤، ٣٦... مضاعفات ١٨: ١٨، ٣٦... المضاعف المشترك الأصغر = ٣٦',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'LCM and HCF',
  },
  {
    id: 'moe_g8_math_019',
    question: 'If 5x - 3 = 2x + 9, what is the value of x?',
    questionAr: 'إذا كان ٥س - ٣ = ٢س + ٩، ما قيمة س؟',
    options: ['4', '3', '6', '2'],
    optionsAr: ['٤', '٣', '٦', '٢'],
    correctAnswer: 0,
    explanation: '5x - 2x = 9 + 3, so 3x = 12, therefore x = 4',
    explanationAr: '٥س - ٢س = ٩ + ٣، إذن ٣س = ١٢، لذا س = ٤',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Linear Equations',
  },
  {
    id: 'moe_g8_math_020',
    question: 'What is 2³ × 2²?',
    questionAr: 'ما قيمة ٢³ × ٢²؟',
    options: ['32', '16', '64', '8'],
    optionsAr: ['٣٢', '١٦', '٦٤', '٨'],
    correctAnswer: 0,
    explanation: 'Using exponent rules: 2³ × 2² = 2⁵ = 32',
    explanationAr: 'باستخدام قوانين الأسس: ٢³ × ٢² = ٢⁵ = ٣٢',
    difficulty: 'hard',
    timeLimit: 20,
    points: 200,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Exponent Laws',
  },
];

// NEW DIVERSE QUESTION TYPES - True/False, Number Input, Fill Blank, Multiple Select
export const DIVERSE_MATH_QUESTIONS: QuizQuestion[] = [
  // True/False Questions
  {
    id: 'moe_g8_math_tf_001',
    type: 'true-false',
    question: 'A prime number has exactly two factors.',
    questionAr: 'العدد الأولي له عاملان بالضبط.',
    correctAnswer: true,
    explanation: 'True. A prime number is divisible only by 1 and itself.',
    explanationAr: 'صحيح. العدد الأولي يقبل القسمة على ١ ونفسه فقط.',
    difficulty: 'easy',
    timeLimit: 10,
    points: 80,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Number Theory',
  },
  {
    id: 'moe_g8_math_tf_002',
    type: 'true-false',
    question: 'The sum of angles in any triangle is always 360 degrees.',
    questionAr: 'مجموع زوايا المثلث دائماً ٣٦٠ درجة.',
    correctAnswer: false,
    explanation: 'False. The sum of angles in a triangle is always 180 degrees.',
    explanationAr: 'خطأ. مجموع زوايا المثلث دائماً ١٨٠ درجة.',
    difficulty: 'easy',
    timeLimit: 10,
    points: 80,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Geometry',
  },
  {
    id: 'moe_g8_math_tf_003',
    type: 'true-false',
    question: 'Zero is neither positive nor negative.',
    questionAr: 'الصفر ليس موجباً ولا سالباً.',
    correctAnswer: true,
    explanation: 'True. Zero is neutral and belongs to neither category.',
    explanationAr: 'صحيح. الصفر محايد ولا ينتمي لأي فئة.',
    difficulty: 'easy',
    timeLimit: 10,
    points: 80,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Number Theory',
  },

  // Number Input Questions
  {
    id: 'moe_g8_math_num_001',
    type: 'number-input',
    question: 'Calculate: 7 × 8 + 12',
    questionAr: 'احسب: ٧ × ٨ + ١٢',
    correctAnswer: 68,
    explanation: '7 × 8 = 56, then 56 + 12 = 68',
    explanationAr: '٧ × ٨ = ٥٦، ثم ٥٦ + ١٢ = ٦٨',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Arithmetic',
  },
  {
    id: 'moe_g8_math_num_002',
    type: 'number-input',
    question: 'If a rectangle has length 12 cm and width 5 cm, what is its area in cm²?',
    questionAr: 'إذا كان طول مستطيل ١٢ سم وعرضه ٥ سم، فما مساحته بالسم²؟',
    correctAnswer: 60,
    unit: 'cm²',
    unitAr: 'سم²',
    explanation: 'Area = length × width = 12 × 5 = 60 cm²',
    explanationAr: 'المساحة = الطول × العرض = ١٢ × ٥ = ٦٠ سم²',
    difficulty: 'easy',
    timeLimit: 20,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Geometry',
  },
  {
    id: 'moe_g8_math_num_003',
    type: 'number-input',
    question: 'Solve: 3x = 21. What is x?',
    questionAr: 'احل: ٣س = ٢١. ما قيمة س؟',
    correctAnswer: 7,
    explanation: 'Divide both sides by 3: x = 21 ÷ 3 = 7',
    explanationAr: 'اقسم الطرفين على ٣: س = ٢١ ÷ ٣ = ٧',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Linear Equations',
  },
  {
    id: 'moe_g8_math_num_004',
    type: 'number-input',
    question: 'What is 25% of 80?',
    questionAr: 'ما هي ٢٥٪ من ٨٠؟',
    correctAnswer: 20,
    explanation: '25% of 80 = (25/100) × 80 = 0.25 × 80 = 20',
    explanationAr: '٢٥٪ من ٨٠ = (٢٥/١٠٠) × ٨٠ = ٠.٢٥ × ٨٠ = ٢٠',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Percentages',
  },

  // Fill in the Blank Questions
  {
    id: 'moe_g8_math_fill_001',
    type: 'fill-blank',
    question: 'A quadrilateral with all sides equal and all angles 90° is called a _____.',
    questionAr: 'الشكل الرباعي الذي له جميع أضلاعه متساوية وجميع زواياه ٩٠° يسمى _____.',
    correctAnswers: ['square', 'Square', 'SQUARE'],
    caseSensitive: false,
    explanation: 'A square has all sides equal and all angles are right angles (90°).',
    explanationAr: 'المربع له جميع أضلاعه متساوية وجميع زواياه قائمة (٩٠°).',
    difficulty: 'easy',
    timeLimit: 15,
    points: 100,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Geometry',
  },
  {
    id: 'moe_g8_math_fill_002',
    type: 'fill-blank',
    question: 'The result of division is called the _____.',
    questionAr: 'نتيجة القسمة تسمى _____.',
    correctAnswers: ['quotient', 'Quotient', 'QUOTIENT'],
    caseSensitive: false,
    explanation: 'In division, the answer is called the quotient.',
    explanationAr: 'في القسمة، الإجابة تسمى الحاصل.',
    difficulty: 'easy',
    timeLimit: 12,
    points: 80,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Arithmetic',
  },

  // Multiple Select Questions
  {
    id: 'moe_g8_math_ms_001',
    type: 'multiple-select',
    question: 'Which of the following numbers are prime? (Select all that apply)',
    questionAr: 'أي من الأعداد التالية أولية؟ (اختر جميع ما ينطبق)',
    options: ['2', '4', '7', '9', '11'],
    optionsAr: ['٢', '٤', '٧', '٩', '١١'],
    correctAnswers: [0, 2, 4], // 2, 7, 11
    explanation: 'Prime numbers: 2, 7, and 11. (4 = 2×2, 9 = 3×3)',
    explanationAr: 'الأعداد الأولية: ٢، ٧، ١١. (٤ = ٢×٢، ٩ = ٣×٣)',
    difficulty: 'medium',
    timeLimit: 25,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Number Theory',
  },
  {
    id: 'moe_g8_math_ms_002',
    type: 'multiple-select',
    question: 'Which of these are properties of a rectangle? (Select all that apply)',
    questionAr: 'أي من هذه خصائص المستطيل؟ (اختر جميع ما ينطبق)',
    options: [
      'Opposite sides are equal',
      'All sides are equal',
      'All angles are 90°',
      'Diagonals are equal',
    ],
    optionsAr: [
      'الأضلاع المتقابلة متساوية',
      'جميع الأضلاع متساوية',
      'جميع الزوايا ٩٠°',
      'الأقطار متساوية',
    ],
    correctAnswers: [0, 2, 3], // Opposite sides equal, all angles 90°, diagonals equal
    explanation: 'Rectangles have opposite sides equal, all 90° angles, and equal diagonals. All sides equal only in squares.',
    explanationAr: 'المستطيلات لها أضلاع متقابلة متساوية، جميع الزوايا ٩٠°، وأقطار متساوية. جميع الأضلاع متساوية في المربع فقط.',
    difficulty: 'medium',
    timeLimit: 30,
    points: 150,
    subject: Subject.MATHEMATICS,
    curriculum: CurriculumType.MOE,
    grade: GradeLevel.MOE_8,
    topic: 'Geometry',
  },
];

// Combined question pool with all types
export const ALL_MATH_QUESTIONS = [...GRADE_8_MATH_QUESTIONS.map(q => 
  isLegacyQuestion(q) ? convertLegacyQuestion(q) : q
), ...DIVERSE_MATH_QUESTIONS];

// Helper function to get random questions
export const getRandomQuestions = (count: number = 10): QuizQuestion[] => {
  const shuffled = [...ALL_MATH_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Helper function to get questions by difficulty
export const getQuestionsByDifficulty = (
  difficulty: 'easy' | 'medium' | 'hard',
  count: number = 5
): QuizQuestion[] => {
  const filtered = GRADE_8_MATH_QUESTIONS.filter((q) => q.difficulty === difficulty);
  return filtered.slice(0, count);
};

// Helper function to get mixed difficulty questions
export const getMixedQuestions = (easy: number = 4, medium: number = 4, hard: number = 2): QuizQuestion[] => {
  const easyQuestions = getQuestionsByDifficulty('easy', easy);
  const mediumQuestions = getQuestionsByDifficulty('medium', medium);
  const hardQuestions = getQuestionsByDifficulty('hard', hard);
  
  return [...easyQuestions, ...mediumQuestions, ...hardQuestions].sort(() => Math.random() - 0.5);
};

// Helper function to check if answer is correct
export const checkAnswer = (question: QuizQuestion, userAnswer: any): boolean => {
  switch (question.type) {
    case 'multiple-choice':
      return userAnswer === question.correctAnswer;
    
    case 'true-false':
      return userAnswer === question.correctAnswer;
    
    case 'number-input':
      if (question.acceptableRange) {
        const diff = Math.abs(userAnswer - question.correctAnswer);
        return diff <= question.acceptableRange;
      }
      return userAnswer === question.correctAnswer;
    
    case 'fill-blank':
      if (!question.caseSensitive) {
        return question.correctAnswers.some(
          answer => answer.toLowerCase() === String(userAnswer).toLowerCase()
        );
      }
      return question.correctAnswers.includes(String(userAnswer));
    
    case 'multiple-select':
      if (!Array.isArray(userAnswer)) return false;
      if (userAnswer.length !== question.correctAnswers.length) return false;
      const sortedUser = [...userAnswer].sort();
      const sortedCorrect = [...question.correctAnswers].sort();
      return sortedUser.every((val, idx) => val === sortedCorrect[idx]);
    
    default:
      // Legacy support
      if (isLegacyQuestion(question)) {
        return userAnswer === question.correctAnswer;
      }
      return false;
  }
};
