const API_URL = import.meta.env.VITE_API_URL;

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status?: number;
  message?: string;
  success?: boolean;
}

export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    const json = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        error: json?.message || `Erreur ${response.status}`,
        status: response.status,
        success: false,
      };
    }

    return {
      data: json,
      status: response.status,
      success: json?.success ?? true, 
      message: json?.message,
    };
  } catch (err: any) {
    console.log('=======================ERROR=======================',err);
    return {
      error: err.message || "Erreur réseau",
      status: 0,
      success: false,
    };
  }
}

export default apiFetch;
