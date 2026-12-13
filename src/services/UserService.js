import {BASE_URL} from '../config/api';

export const getUsers = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch users. Status: ${response.status}`);
  }

  const data = await response.json();
  return data;
};
