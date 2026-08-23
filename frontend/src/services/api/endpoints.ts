/**
 * Centralized API Endpoint Constants
 * Spotify Premium Retention Intelligence Platform - Phase 7F.2.8.1
 */

export const ENDPOINTS = {
  DASHBOARD: {
    KPIS: '/dashboard/summary',
    EXECUTIVE_OVERVIEW: '/analytics/overview'
  },
  HEALTH: {
    SYSTEM_HEALTH: '/ai/health',
    MICROSERVICES: '/ai/health',
    DRIFT: '/ai/drift'
  },
  PREDICTIONS: {
    SUMMARY: '/ai/predictions',
    TRENDS: '/analytics/engagement/trends',
    DISTRIBUTION: '/ai/predictions',
    LOG: '/ai/predictions'
  },
  RECOMMENDATIONS: {
    SUMMARY: '/retention/insights',
    PRIORITY: '/ai/next-best-action',
    CATEGORIES: '/retention/insights',
    IMPACT_MATRIX: '/retention/insights',
    QUEUE: '/retention/insights'
  },
  MONITORING: {
    SUMMARY: '/ai/metrics',
    TIMELINE: '/ai/latency',
    ALERTS: '/ai/errors'
  },
  MODELS: {
    REGISTRY: '/ai/models',
    PERFORMANCE: '/ai/models/metadata',
    PIPELINE: '/ai/models/versions'
  }
} as const;
