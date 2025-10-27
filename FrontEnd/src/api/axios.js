import axios from 'axios';
import useAuth from '../hooks/useAuth';

const BASE_URL = 'https://localhost:7194/api';

const axiosInstance = axios.create({
  baseURL: BASE_URL
});

export const axiosPrivate = (accessToken) => {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    }
  });
};

export default axiosInstance;