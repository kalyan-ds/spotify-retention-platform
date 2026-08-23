/**
 * Enterprise Authentication REST API Service
 * Spotify Premium Retention Intelligence Platform - Version 2.0 Phase 1.3
 */

import { apiClient } from './axios';
import { LoginCredentials, AuthResponse, User, UserRole } from '../../types/auth';
import { TokenStorage } from '../../utils/tokenStorage';
import { logger } from '../../utils/logger';

export class AuthService {
  public static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response: any = await apiClient.post('/auth/login', {
      email: credentials.email,
      password: credentials.password
    });

    if (!response) {
      throw new Error('Authentication response empty from backend');
    }

    const accessToken = response.access_token || response.tokens?.accessToken || response.accessToken;
    const refreshToken = response.refresh_token || response.tokens?.refreshToken || response.refreshToken;

    if (!accessToken) {
      throw new Error('Authentication failed: No access token returned by backend');
    }

    if (!refreshToken) {
      throw new Error('Authentication failed: No refresh token returned by backend');
    }

    const tokens = {
      accessToken,
      refreshToken,
      expiresIn: response.expires_in || response.tokens?.expiresIn || 86400
    };
    TokenStorage.setTokens(tokens);

    // Fetch verified profile from /auth/me
    let user: User;
    try {
      user = await this.getCurrentUser();
    } catch {
      if (response.user) {
        const selectedRole: UserRole = (response.user.role as UserRole) || credentials.role || 'Admin';
        user = {
          id: response.user.id,
          name: response.user.first_name ? `${response.user.first_name} ${response.user.last_name || ''}`.trim() : (response.user.name || response.user.email),
          email: response.user.email,
          role: selectedRole
        };
      } else {
        throw new Error('Failed to retrieve verified user profile from /auth/me');
      }
    }

    return { user, tokens };
  }

  public static async logout(): Promise<void> {
    const refreshToken = TokenStorage.getRefreshToken();
    try {
      if (refreshToken) {
        await apiClient.post('/auth/logout', { refresh_token: refreshToken });
      }
    } catch (err) {
      logger.warn('Logout API endpoint call encountered error, clearing client storage.', { err });
    } finally {
      TokenStorage.clearTokens();
    }
  }

  public static async refreshToken(): Promise<AuthResponse> {
    const refreshToken = TokenStorage.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available in storage');
    }

    const response: any = await apiClient.post('/auth/refresh', { refresh_token: refreshToken });
    const accessToken = response?.access_token || response?.tokens?.accessToken;
    const newRefreshToken = response?.refresh_token || response?.tokens?.refreshToken;

    if (!accessToken || !newRefreshToken) {
      TokenStorage.clearTokens();
      throw new Error('Session refresh failed: Valid token pair not returned by backend');
    }

    const tokens = {
      accessToken,
      refreshToken: newRefreshToken,
      expiresIn: response.expires_in || 86400
    };
    TokenStorage.setTokens(tokens);

    const user = await this.getCurrentUser();
    return { user, tokens };
  }

  public static async getCurrentUser(): Promise<User> {
    const meResponse: any = await apiClient.get('/auth/me');
    if (!meResponse || !meResponse.email) {
      throw new Error('Failed to retrieve user profile from /auth/me');
    }

    const roleName = (meResponse.role || 'Admin') as string;
    const formattedRole: UserRole = (roleName.toLowerCase() === 'admin' ? 'Admin' : roleName.toLowerCase() === 'analyst' ? 'Analyst' : 'Viewer');

    return {
      id: meResponse.id,
      name: meResponse.first_name ? `${meResponse.first_name} ${meResponse.last_name || ''}`.trim() : meResponse.email,
      email: meResponse.email,
      role: formattedRole
    };
  }
}
