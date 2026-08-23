import { apiClient } from './axios';
import { ENDPOINTS } from './endpoints';
import { PredictionSummary, PredictionRecord } from '../../types/dashboard';

export class PredictionService {
  public static async getPredictionSummary(): Promise<PredictionSummary> {
    const res: any = await apiClient.get(ENDPOINTS.PREDICTIONS.SUMMARY);
    return {
      totalPredictions: res?.total_scored_24h ?? 0,
      highConfidenceRate: res?.low_risk_pct !== undefined ? Math.round(res.low_risk_pct + (res.medium_risk_pct || 0)) : 0,
      avgProcessingTimeMs: res?.avg_latency_ms ?? 0,
      successRate: res?.success_rate_percentage ?? 0
    };
  }

  public static async getPredictionTrends(): Promise<Array<{ label: string; value: number }>> {
    const res: any = await apiClient.get(ENDPOINTS.PREDICTIONS.TRENDS);
    return Array.isArray(res) ? res : [];
  }

  public static async getConfidenceDistribution(): Promise<Array<{ label: string; value: number }>> {
    const res: any = await apiClient.get(ENDPOINTS.PREDICTIONS.DISTRIBUTION);
    if (res && res.low_risk_pct !== undefined) {
      return [
        { label: 'Low Risk (0-30%)', value: Math.round(res.low_risk_pct) },
        { label: 'Medium Risk (30-70%)', value: Math.round(res.medium_risk_pct || 0) },
        { label: 'High Risk (70-90%)', value: Math.round(res.high_risk_pct || 0) },
        { label: 'Critical Risk (>90%)', value: Math.round(res.critical_risk_pct || 0) }
      ];
    }
    return [];
  }

  public static async getRecentPredictions(): Promise<PredictionRecord[]> {
    const res: any = await apiClient.get(ENDPOINTS.PREDICTIONS.LOG);
    return Array.isArray(res) ? res : [];
  }
}
