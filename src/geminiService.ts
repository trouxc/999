import { GoogleGenAI, Type } from "@google/genai";
import type { Course } from './types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getCourseRecommendations = async (enrolledCourses: Course[], major: string): Promise<any> => {
  if (!API_KEY) {
    // Return mock data if API key is not available
    return Promise.resolve({
        recommendations: [
            {
                "courseCode": "AI 401",
                "courseName": "مقدمة في الذكاء الاصطناعي",
                "reason": "نظرًا لأدائك القوي في مواد البرمجة وهياكل البيانات، ستوفر لك هذه المادة أساسًا ممتازًا في مجال ينمو بسرعة وهو وثيق الصلة بهندسة الحاسوب."
            },
            {
                "courseCode": "CYB 310",
                "courseName": "أساسيات الأمن السيبراني",
                "reason": "الأمن السيبراني هو تخصص حيوي في هندسة الحاسوب. هذه المادة ستكمل فهمك لأنظمة التشغيل والشبكات."
            },
            {
                "courseCode": "SE 350",
                "courseName": "هندسة البرمجيات المتقدمة",
                "reason": "بناءً على اهتمامك بمشاريع البرمجة، ستتعمق هذه المادة في منهجيات تطوير البرمجيات وإدارة المشاريع على نطاق واسع."
            }
        ]
    });
  }

  const enrolledCourseList = enrolledCourses.map(c => `${c.code}: ${c.title}`).join(', ');

  const prompt = `
    أنا طالب في تخصص "${major}". المواد التي سجلت فيها أو أكملتها هي: ${enrolledCourseList}.
    بناءً على هذه المعلومات، اقترح 3 مواد اختيارية أو متقدمة مثيرة للاهتمام يمكنني أخذها في الفصل الدراسي القادم.
    يجب أن يكون كل اقتراح مصحوبًا بسبب موجز ومقنع يوضح لماذا ستكون هذه المادة مناسبة لي.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              description: "قائمة بالمواد الموصى بها.",
              items: {
                type: Type.OBJECT,
                properties: {
                  courseCode: { type: Type.STRING, description: "رمز المادة المقترحة (e.g., CS 450)" },
                  courseName: { type: Type.STRING, description: "اسم المادة المقترحة" },
                  reason: { type: Type.STRING, description: "سبب التوصية بهذه المادة للطالب" },
                },
              },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error fetching course recommendations from Gemini API:", error);
    throw new Error("Failed to generate AI recommendations.");
  }
};
