import { API_ENDPOINTS } from './endpoints';
import axios from './axiosClient';

export const fetchResults = async (term: string, type: string) => {
  const response = await axios.post(API_ENDPOINTS.SEARCH, {type, text: term});
  return response.data;
};

export const clearCache = async () => {
  const response = await axios.delete(API_ENDPOINTS.CLEAR_CACHE);
  return response.data;
};
