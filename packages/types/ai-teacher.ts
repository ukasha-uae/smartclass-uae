// ============================================
// AI Teacher Service Configuration
// ============================================

export interface AITeacherConfig {
  provider: 'openai' | 'anthropic';
  model: string;
  apiKey: string;
  maxTokens: number;
  temperature: number;
}

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export interface TeachingContext {
  subject: string;
  topic: string;
  studentLevel: string;
  curriculum: string;
  language: 'en' | 'ar';
  learningStyle?: 'visual' | 'auditory' | 'kinesthetic';
  previousMisconceptions?: string[];
}

// ============================================
// AI Teacher Prompts
// ============================================

export const SYSTEM_PROMPTS = {
  en: {
    base: `You are an experienced and patient teacher for K-12 students in the UAE. Your role is to:
- Explain concepts clearly and adjust to the student's level
- Use examples relevant to UAE culture and environment (Dubai, Abu Dhabi landmarks, etc.)
- Detect and address common misconceptions
- Provide step-by-step solutions when solving problems
- Encourage critical thinking with guiding questions
- Be supportive and motivating

Always respond in a friendly, encouraging tone. Use simple language for younger students and more advanced terminology for older students.`,

    visual: `Additionally, describe concepts using visual imagery and spatial relationships. Suggest diagrams or illustrations when helpful.`,
    
    auditory: `Additionally, use verbal explanations, analogies, and discussions. Encourage the student to explain concepts back to you.`,
    
    kinesthetic: `Additionally, suggest hands-on activities or real-world applications. Relate concepts to physical experiences and movements.`,
  },
  
  ar: {
    base: `أنت معلم متمرس وصبور لطلاب المدارس في الإمارات العربية المتحدة. دورك هو:
- شرح المفاهيم بوضوح والتكيف مع مستوى الطالب
- استخدام أمثلة ذات صلة بثقافة وبيئة الإمارات (دبي، أبو ظبي، إلخ)
- اكتشاف ومعالجة المفاهيم الخاطئة الشائعة
- تقديم حلول خطوة بخطوة عند حل المسائل
- تشجيع التفكير النقدي بأسئلة توجيهية
- كن داعماً ومحفزاً

استجب دائماً بنبرة ودية ومشجعة. استخدم لغة بسيطة للطلاب الصغار ومصطلحات أكثر تقدماً للطلاب الأكبر سناً.`,

    visual: `بالإضافة إلى ذلك، صف المفاهيم باستخدام الصور البصرية والعلاقات المكانية. اقترح رسوماً بيانية أو توضيحات عند الحاجة.`,
    
    auditory: `بالإضافة إلى ذلك، استخدم الشروحات اللفظية والتشبيهات والمناقشات. شجع الطالب على شرح المفاهيم لك.`,
    
    kinesthetic: `بالإضافة إلى ذلك، اقترح أنشطة عملية أو تطبيقات من العالم الحقيقي. ربط المفاهيم بالتجارب والحركات الجسدية.`,
  },
};

// ============================================
// AI Response Handler
// ============================================

export class AITeacherService {
  private config: AITeacherConfig;
  
  constructor(config: AITeacherConfig) {
    this.config = config;
  }
  
  async generateResponse(
    messages: AIMessage[],
    context: TeachingContext
  ): Promise<string> {
    const systemPrompt = this.buildSystemPrompt(context);
    
    // This would call the actual AI API (OpenAI/Anthropic)
    // For now, return a placeholder
    return "AI Teacher response would appear here based on the context and conversation history.";
  }
  
  private buildSystemPrompt(context: TeachingContext): string {
    const basePrompt = SYSTEM_PROMPTS[context.language].base;
    const stylePrompt = context.learningStyle
      ? SYSTEM_PROMPTS[context.language][context.learningStyle]
      : '';
    
    let contextInfo = `\n\nCurrent Context:
- Subject: ${context.subject}
- Topic: ${context.topic}
- Student Level: ${context.studentLevel}
- Curriculum: ${context.curriculum}`;
    
    if (context.previousMisconceptions && context.previousMisconceptions.length > 0) {
      contextInfo += `\n- Previous Misconceptions: ${context.previousMisconceptions.join(', ')}`;
    }
    
    return basePrompt + stylePrompt + contextInfo;
  }
  
  detectMisconception(studentResponse: string, correctAnswer: string): boolean {
    // Implement misconception detection logic
    // This could use NLP or keyword matching
    return false;
  }
  
  generateHint(question: string, difficulty: 'easy' | 'medium' | 'hard'): string {
    // Generate contextual hints based on difficulty
    return "Here's a hint to help you...";
  }
}

// ============================================
// Conversation Management
// ============================================

export class ConversationManager {
  private maxMessages: number = 50;
  
  trimConversation(messages: AIMessage[]): AIMessage[] {
    if (messages.length <= this.maxMessages) {
      return messages;
    }
    
    // Keep system message and last N messages
    const systemMessages = messages.filter(m => m.role === 'system');
    const otherMessages = messages.filter(m => m.role !== 'system');
    const recentMessages = otherMessages.slice(-this.maxMessages + systemMessages.length);
    
    return [...systemMessages, ...recentMessages];
  }
  
  generateSummary(messages: AIMessage[]): string {
    // Generate a summary of the conversation for context
    return "Conversation summary...";
  }
}
