import {BASE_URL} from '../config/api';

const jsonHeaders = {
  'Content-Type': 'application/json',
};

const parseJsonIfPresent = async response => {
  const text = await response.text();

  if (!text) {
    return null;
  }

  return JSON.parse(text);
};

export const getUsers = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch users. Status: ${response.status}`);
  }

  return await response.json();
};

export const getUserById = async id => {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch user. Status: ${response.status}`);
  }

  const data = await response.json();

  if (!data || !data.id) {
    throw new Error('User not found');
  }

  return data;
};

export const createUser = async userData => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error(`Failed to create user. Status: ${response.status}`);
  }

  return await response.json();
};

export const updateUser = async (id, userData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error(`Failed to update user. Status: ${response.status}`);
  }

  return await response.json();
};

export const patchUser = async (id, updatedFields) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: jsonHeaders,
    body: JSON.stringify(updatedFields),
  });

  if (!response.ok) {
    throw new Error(`Failed to patch user. Status: ${response.status}`);
  }

  return await response.json();
};

export const deleteUser = async id => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete user. Status: ${response.status}`);
  }

  await parseJsonIfPresent(response);
  return true;
};
