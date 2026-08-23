import { apiClient } from './axios';
import { ENDPOINTS } from './endpoints';
import { ExecutiveKPI } from '../../types/dashboard';

export class DashboardService {
  public static async getExecutiveKPIs(): Promise<ExecutiveKPI[]> {
    const res: any = await apiClient.get(ENDPOINTS.DASHBOARD.KPIS);
    const cardList = res?.data?.cards || res?.cards || (Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []));
    if (Array.isArray(cardList) && cardList.length > 0) {
      return cardList.map((c: any) => ({
        id: c.id || `kpi-${Math.random().toString(36).substring(7)}`,
        title: c.title || 'Metric',
        value: c.value ?? 'No data',
        trend: c.trend || 'N/A',
        status: (c.trend_direction === 'up' ? 'Healthy' : c.trend_direction === 'down' ? 'Stable' : 'Stable') as any,
        sparklineData: Array.isArray(c.sparkline) ? c.sparkline : [],
        accentColor: '#1DB954'
      }));
    }
    return [];
  }

  public static async getExecutiveOverview(): Promise<Record<string, any>> {
    const res: any = await apiClient.get(ENDPOINTS.DASHBOARD.EXECUTIVE_OVERVIEW);
    return res?.data || res || {};
  }
}
