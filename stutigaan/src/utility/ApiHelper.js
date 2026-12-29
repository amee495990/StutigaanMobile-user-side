import axios from 'axios';

// API functions
export const getApi = async (url) => {
  return await axios.get(url);
};

export const postApi = async (url, data, config) => {
  return await axios.post(url, data, config);
};

export const deleteApi = async (url) => {
  return await axios.delete(url);
};