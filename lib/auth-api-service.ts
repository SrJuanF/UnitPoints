/**
 * Authentication API Service
 * Handles all backend API calls for authentication system
 * Base URL: http://localhost:3001
 */

// API Types
export interface SignupEmailRequest {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

export interface LoginEmailRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  newPassword: string;
}

export interface RefreshTokenRequest {
  token: string;
}

export interface GetPrivateKeyRequest {
  password: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  role: "user" | "company";
  isVerified: boolean;
  walletAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

/**
 * Authentication API Service Class
 */
export class AuthApiService {
  private baseUrl: string;
  private accessToken: string | null = null;

  constructor(baseUrl: string = "http://localhost:3001") {
    this.baseUrl = baseUrl;
    // Load token from localStorage if available
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("auth_token");
    }
  }

  /**
   * Set authentication token
   */
  setToken(token: string) {
    this.accessToken = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token);
    }
  }

  /**
   * Clear authentication token
   */
  clearToken() {
    this.accessToken = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("refresh_token");
    }
  }

  /**
   * Make authenticated API request
   */
  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...((options.headers as Record<string, string>) || {}),
    };

    // Add auth header if token exists
    if (this.accessToken) {
      headers["Authorization"] = `Bearer ${this.accessToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data: ApiResponse<T> = await response.json();

      // Handle token expiration
      if (response.status === 401 && this.accessToken) {
        // Try to refresh token
        const refreshed = await this.refreshToken();
        if (refreshed.success) {
          // Retry original request
          headers["Authorization"] = `Bearer ${this.accessToken}`;
          const retryResponse = await fetch(url, {
            ...options,
            headers,
          });
          return await retryResponse.json();
        } else {
          // Clear invalid token
          this.clearToken();
        }
      }

      return data;
    } catch (error) {
      console.error("API Request failed:", error);
      return {
        success: false,
        message: "Network error occurred",
        errors: [error instanceof Error ? error.message : "Unknown error"],
      };
    }
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<ApiResponse> {
    return this.makeRequest("/health", {
      method: "GET",
    });
  }

  /**
   * Sign up with email
   */
  async signupWithEmail(
    data: SignupEmailRequest
  ): Promise<ApiResponse<{ user: UserProfile; needsVerification: boolean }>> {
    return this.makeRequest("/api/auth/signup-email", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  /**
   * Verify email with code
   */
  async verifyEmail(
    data: VerifyEmailRequest
  ): Promise<ApiResponse<AuthTokens>> {
    const response = await this.makeRequest<AuthTokens>(
      "/api/auth/verify-email",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );

    // Set tokens if verification successful
    if (response.success && response.data) {
      this.setToken(response.data.accessToken);
      if (typeof window !== "undefined") {
        localStorage.setItem("refresh_token", response.data.refreshToken);
      }
    }

    return response;
  }

  /**
   * Login with email and password
   */
  async loginWithEmail(
    data: LoginEmailRequest
  ): Promise<ApiResponse<{ user: UserProfile; tokens: AuthTokens }>> {
    const response = await this.makeRequest<{
      user: UserProfile;
      tokens: AuthTokens;
    }>("/api/auth/login-email", {
      method: "POST",
      body: JSON.stringify(data),
    });

    // Set tokens if login successful
    if (response.success && response.data) {
      this.setToken(response.data.tokens.accessToken);
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "refresh_token",
          response.data.tokens.refreshToken
        );
      }
    }

    return response;
  }

  /**
   * Get user profile
   */
  async getProfile(): Promise<ApiResponse<UserProfile>> {
    return this.makeRequest("/api/auth/profile", {
      method: "GET",
    });
  }

  /**
   * Resend verification email
   */
  async resendVerification(email: string): Promise<ApiResponse> {
    return this.makeRequest("/api/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  }

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordRequest): Promise<ApiResponse> {
    return this.makeRequest("/api/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  /**
   * Reset password with code
   */
  async resetPassword(data: ResetPasswordRequest): Promise<ApiResponse> {
    return this.makeRequest("/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  /**
   * Refresh JWT token
   */
  async refreshToken(): Promise<ApiResponse<AuthTokens>> {
    const refreshToken =
      typeof window !== "undefined"
        ? localStorage.getItem("refresh_token")
        : null;

    if (!refreshToken) {
      return {
        success: false,
        message: "No refresh token available",
      };
    }

    const response = await this.makeRequest<AuthTokens>(
      "/api/auth/refresh-token",
      {
        method: "POST",
        body: JSON.stringify({ token: refreshToken }),
      }
    );

    // Update tokens if refresh successful
    if (response.success && response.data) {
      this.setToken(response.data.accessToken);
      if (typeof window !== "undefined") {
        localStorage.setItem("refresh_token", response.data.refreshToken);
      }
    }

    return response;
  }

  /**
   * Get encrypted private key
   */
  async getPrivateKey(
    password: string
  ): Promise<ApiResponse<{ privateKey: string }>> {
    return this.makeRequest("/api/auth/get-private-key", {
      method: "POST",
      body: JSON.stringify({ password }),
    });
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  /**
   * Logout user
   */
  logout() {
    this.clearToken();
  }
}

// Export singleton instance
export const authApiService = new AuthApiService();
