import axios from "axios";
import { API_URL } from "../config";

interface FetchJsonOptions {
  method?: "GET" | "POST";
  headers?: Record<string, string>;
  body?: unknown;
}

// Semua pemanggilan jaringan lewat fungsi ini.
// Pemanggilan lama fetchJson<T>(path) tetap jalan (default GET).
export default async function fetchJson<T>(
  path: string,
  options: FetchJsonOptions = {}
): Promise<T> {
  const { method = "GET", headers, body } = options;

  const response = await axios.request<T>({
    url: `${API_URL}${path}`,
    method,
    headers,
    data: body,
  });

  return response.data;
}