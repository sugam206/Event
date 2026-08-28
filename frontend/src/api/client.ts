const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {

  const response =
    await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: "include",

      headers: {
        "Content-Type": "application/json",

        ...options.headers,
      },
    });


  const data: unknown = response.status === 204
    ? null
    : await response.json();


  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null &&
      "message" in data && typeof data.message === "string"
        ? data.message
        : typeof data === "object" && data !== null &&
          "error" in data && typeof data.error === "string"
          ? data.error
          : "Something went wrong";

    throw new Error(message);
  }


  return data as T;
}