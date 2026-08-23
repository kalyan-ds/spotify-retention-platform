import { apiClient } from './axios';
import { ENDPOINTS } from './endpoints';
import { AIHealthSummary, OperationsEvent, AlertRecord } from '../../types/dashboard';

export class MonitoringService {
  public static async getSystemHealth(): Promise<AIHealthSummary> {
    const res: any = await apiClient.get(ENDPOINTS.HEALTH.SYSTEM_HEALTH);
    const isHealthy = res?.status === 'HEALTHY';
    return {
      overallScore: res?.success_rate_percentage !== undefined ? Math.round(res.success_rate_percentage) : 0,
      status: isHealthy ? 'Healthy' : ((res?.status || 'Offline') as any),
      lastCheck: res?.timestamp || 'Unavailable',
      environment: res?.environment || 'Production',
      healthyModelsCount: isHealthy ? 1 : 0,
      degradedModelsCount: 0,
      offlineModelsCount: isHealthy ? 0 : 1,
      warningsCount: res?.failed_predictions || 0,
      services: Array.isArray(res?.services) ? res.services : []
    };
  }

  public static async getDriftMetrics(): Promise<any[]> {
    const res: any = await apiClient.get(ENDPOINTS.HEALTH.DRIFT);
    if (res && Array.isArray(res.features)) {
      return res.features;
    }
    return Array.isArray(res) ? res : [];
  }

  public static async getTimelineEvents(): Promise<OperationsEvent[]> {
    const res: any = await apiClient.get(ENDPOINTS.MONITORING.TIMELINE);
    return Array.isArray(res) ? res : [];
  }

  public static async getActiveAlerts(): Promise<AlertRecord[]> {
    const res: any = await apiClient.get(ENDPOINTS.MONITORING.ALERTS);
    return Array.isArray(res) ? res : [];
  }
}
