
import React, { useState, useEffect, useCallback } from 'react';
import type { Course } from '../../types';
import { getCourseRecommendations } from '../../services/geminiService';
import { Card, CardContent } from '../ui/Card';
import { Spinner } from '../ui/Spinner';
import { SparklesIcon } from '../../constants';

interface AiRecommenderProps {
  enrolledCourses: Course[];
  major: string;
}

export const AiRecommender: React.FC<AiRecommenderProps> = ({ enrolledCourses, major }) => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getCourseRecommendations(enrolledCourses, major);
      setRecommendations(result.recommendations || []);
    } catch (err) {
      setError('حدث خطأ أثناء جلب التوصيات. يرجى المحاولة مرة أخرى.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [enrolledCourses, major]);

  useEffect(() => {
    fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card>
      <CardContent>
        <div className="text-center mb-6">
            <SparklesIcon className="w-16 h-16 mx-auto text-brand-accent" />
          <h2 className="text-3xl font-bold text-brand-dark mt-4">المستشار الأكاديمي الذكي</h2>
          <p className="text-brand-text-light mt-2 max-w-2xl mx-auto">
            بناءً على مسيرتك الأكاديمية واهتماماتك، يقوم الذكاء الاصطناعي باقتراح مواد دراسية قد تثير فضولك وتدعم مسارك المهني.
          </p>
        </div>

        {loading && <Spinner />}
        {error && <p className="text-center text-red-600 bg-red-100 p-3 rounded-lg">{error}</p>}
        
        {!loading && !error && (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-brand-secondary transition-colors">
                <h3 className="text-xl font-bold text-brand-primary">{rec.courseCode} - {rec.courseName}</h3>
                <p className="mt-2 text-brand-text">{rec.reason}</p>
              </div>
            ))}
             <div className="text-center mt-6">
                <button 
                    onClick={fetchRecommendations} 
                    disabled={loading}
                    className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors disabled:bg-gray-400"
                >
                    {loading ? 'جاري التحديث...' : 'تحديث الاقتراحات'}
                </button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};