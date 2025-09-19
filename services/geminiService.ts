
import { GoogleGenAI, Type } from "@google/genai";
import type { Course, MCQ } from '../types';

// Per guidelines, assume API_KEY is present and initialize directly.
// The runtime environment is responsible for providing the API key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCourseRecommendations = async (enrolledCourses: Course[], major: string): Promise<any> => {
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

export const generateMcqsFromPdf = async (pdfBase64: string, numQuestions: number): Promise<MCQ[]> => {
    const safeNumQuestions = Math.max(1, Math.min(20, numQuestions));

    const prompt = `
أنت مدرس خبير ومصمم أسئلة. بناءً على محتوى مستند PDF المرفق، يرجى إنشاء ${safeNumQuestions} أسئلة اختيار من متعدد (MCQs) لاختبار فهم الطالب للمادة.

يجب أن تكون جميع الأسئلة والإجابات مستمدة **حصريًا** من المعلومات الموجودة في مستند PDF.

لكل سؤال:
1.  صياغة سؤال واضح وموجز يعتمد على المفاهيم الأساسية في المستند.
2.  توفير أربعة خيارات متميزة كإجابات محتملة.
3.  التأكد من أن خيارًا واحدًا فقط هو الإجابة الصحيحة.
4.  يجب أن تكون الخيارات الأخرى معقولة وذات صلة بالسؤال ولكنها غير صحيحة بشكل واضح بناءً على المستند.
5.  يجب أن تكون الإجابة الصحيحة واحدة من الخيارات الأربعة المقدمة.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: 'application/pdf',
                            data: pdfBase64,
                        },
                    },
                    { text: prompt },
                ],
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        mcqs: {
                            type: Type.ARRAY,
                            description: `List of ${safeNumQuestions} Multiple Choice Questions.`,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    questionText: { type: Type.STRING, description: "The text of the question." },
                                    options: {
                                        type: Type.ARRAY,
                                        description: "An array of 4 possible string answers.",
                                        items: { type: Type.STRING }
                                    },
                                    correctAnswer: { type: Type.STRING, description: "The text of the correct answer from the options array." }
                                },
                                required: ["questionText", "options", "correctAnswer"],
                            }
                        }
                    }
                },
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.mcqs || [];

    } catch (error) {
        console.error("Error generating MCQs from Gemini API:", error);
        throw new Error("فشل إنشاء الأسئلة من ملف PDF.");
    }
};
