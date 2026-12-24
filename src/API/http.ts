// src/API/http.ts
import axios from 'axios';
import { API_URL } from '../config';

export default async function fetchJson<T>(path: string): Promise<T> {
  const response = await axios.get<T>(`${API_URL}${path}`);
  return response.data;

import axios, { type AxiosRequestConfig } from 'axios'
import { API_URL } from '../config'

// Membuat konfigurasi Axios
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Fungsi request untuk GET, POST, PUT, dan DELETE
export default async function request<T>(
  config: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.request<T>(config)

  return response.data
}
