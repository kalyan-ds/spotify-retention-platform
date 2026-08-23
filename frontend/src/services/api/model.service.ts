import { apiClient } from './axios';
import { ENDPOINTS } from './endpoints';
import { ModelRecord } from '../../types/dashboard';

export class ModelService {
  public static async getModelRegistry(): Promise<ModelRecord[]> {
    const res: any = await apiClient.get(ENDPOINTS.MODELS.REGISTRY);
    if (Array.isArray(res)) {
      return res.map((m: any) => ({
        id: m.model_id || m.id || 'unknown',
        name: m.model_name || m.name || 'AI Model',
        version: m.version || 'v1.0.0',
        status: (m.stage || m.status || 'Production') as any,
        accuracy: m.metrics?.accuracy !== undefined
          ? `${(m.metrics.accuracy * 100).toFixed(1)}%`
          : m.metrics?.r2_score !== undefined
          ? `${(m.metrics.r2_score * 100).toFixed(1)}% R²`
          : 'N/A',
        latency: m.metrics?.latency_ms !== undefined ? `${m.metrics.latency_ms}ms` : 'N/A',
        deployed: m.promoted_at
          ? new Date(m.promoted_at).toLocaleDateString()
          : m.created_at
          ? new Date(m.created_at).toLocaleDateString()
          : 'N/A',
        environment: m.stage || 'Production'
      }));
    }
    return [];
  }

  public static async getModelPerformance(): Promise<Array<{ label: string; value: number }>> {
    const res: any = await apiClient.get(ENDPOINTS.MODELS.PERFORMANCE);
    if (Array.isArray(res)) {
      return res.map((m: any) => ({
        label: m.model_name || m.algorithm || 'Model',
        value: m.metrics?.accuracy !== undefined
          ? Math.round(m.metrics.accuracy * 100)
          : m.metrics?.r2_score !== undefined
          ? Math.round(m.metrics.r2_score * 100)
          : 0
      }));
    }
    return [];
  }

  public static async getDeploymentPipeline(): Promise<any[]> {
    const res: any = await apiClient.get(ENDPOINTS.MODELS.PIPELINE);
    return Array.isArray(res) ? res : [];
  }
}
