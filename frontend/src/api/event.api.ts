import { apiRequest } from "./client";

export interface ApiResponse<T> {
  data: T;
}

export async function getPublicEvent(
  slug: string
) {
  return apiRequest<ApiResponse<any>>(
    `/events/public/${encodeURIComponent(slug)}`
  );
}


export async function getMyEvents() {
  return apiRequest<ApiResponse<unknown[]>>(
    "/events/my"
  );
}


export async function createEvent(
  data: unknown
) {
  return apiRequest<ApiResponse<any>>(
    "/events",
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
}


export async function updateEvent(
  id: string,
  data: unknown
) {
  return apiRequest<ApiResponse<any>>(
    `/events/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    }
  );
}


export async function deleteEvent(
  id: string
) {
  return apiRequest(
    `/events/${id}`,
    {
      method: "DELETE",
    }
  );
}

export async function publishEvent(id: string) {
  return apiRequest<ApiResponse<unknown>>(`/events/${id}/publish`, {
    method: "PATCH",
  });
}