// API Configuration - Ready for Node.js/Express backend connection
// Replace BASE_URL with your Express server URL when ready

// Use Vite proxy by default during development
const BASE_URL = import.meta.env.VITE_API_BASE || '/api';

interface RequestConfig extends RequestInit {
  params?: Record<string, string>;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, config: RequestConfig = {}): Promise<T> {
    const { params, ...init } = config;
    
    let url = `${this.baseUrl}${endpoint}`;
    
    if (params) {
      const searchParams = new URLSearchParams(params);
      url += `?${searchParams.toString()}`;
    }

    // Attach auth token from localStorage if available and set headers
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const headers: Record<string, string> = { ...(init.headers as Record<string, string> || {}) };
    if (!init.body || typeof init.body === 'string') {
      // default to json when body is not FormData
      headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    }
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(url, {
      ...init,
      headers,
    });

    // Safely handle non-JSON or empty responses
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok) {
      let bodyText = '';
      try {
        if (contentType.includes('application/json')) {
          const errBody = await response.json();
          bodyText = JSON.stringify(errBody);
        } else {
          bodyText = await response.text();
        }
      } catch (e) {
        bodyText = '';
      }
      throw new Error(`API Error: ${response.status} ${response.statusText} ${bodyText}`);
    }

    if (contentType.includes('application/json')) {
      return response.json();
    }

    // If not JSON, return text (or null if empty)
    const text = await response.text();
    return (text ? text : null) as any;
  }

  async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET', params });
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const apiClient = new ApiClient(BASE_URL);
export default apiClient;
