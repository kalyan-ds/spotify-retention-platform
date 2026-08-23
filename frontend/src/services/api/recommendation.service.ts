import { apiClient } from './axios';
import { ENDPOINTS } from './endpoints';
import { RecommendationRecord } from '../../types/dashboard';

export class RecommendationService {
  public static async getRecommendationSummary(): Promise<Record<string, any>> {
    const res: any = await apiClient.get(ENDPOINTS.RECOMMENDATIONS.SUMMARY);
    return res?.data || res || {};
  }

  public static async getPriorityDistribution(): Promise<Array<{ label: string; value: number; color: string }>> {
    const res: any = await apiClient.get(ENDPOINTS.RECOMMENDATIONS.PRIORITY);
    return Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
  }

  public static async getCategoryBreakdown(): Promise<Array<{ label: string; value: number }>> {
    const res: any = await apiClient.get(ENDPOINTS.RECOMMENDATIONS.CATEGORIES);
    return Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
  }

  public static async getImpactMatrix(): Promise<any[]> {
    const res: any = await apiClient.get(ENDPOINTS.RECOMMENDATIONS.IMPACT_MATRIX);
    return res?.data || (Array.isArray(res) ? res : []);
  }

  public static async getTopRecommendations(): Promise<RecommendationRecord[]> {
    const res: any = await apiClient.get(ENDPOINTS.RECOMMENDATIONS.QUEUE);
    const rawList = res?.data || (Array.isArray(res) ? res : []);
    if (Array.isArray(rawList) && rawList.length > 0) {
      return rawList.map((item: any, idx: number) => ({
        id: item.id || `rec-${idx + 1}`,
        title: item.title || item.headline || 'Recommendation',
        priority: (item.priority || 'Medium') as any,
        confidence: typeof item.confidence === 'number' ? item.confidence : 0,
        impact: item.impact || 'N/A',
        segment: item.segment || 'All Users',
        status: (item.status || 'Ready') as any,
        created: item.created_at ? new Date(item.created_at).toLocaleDateString() : 'N/A'
      }));
    }
    return [];
  }
}
