import pool from './dbfile/db';
import { createUsersTable } from './dbfile/dbsetup';
export interface User {
  id: number;
  name: string;
  email: string;
}


createUsersTable();

export const getUsers = async (): Promise<User[]> => {
  const response = await pool.query('SELECT * FROM users');
  return response.rows;
};

export const getUserById = async (id: number): Promise<User | null> => {
  const response = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
  return response.rows[0] || null;
};

export const createUser = async (name: string, email: string): Promise<User> => {
  const response = await pool.query(
    'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
    [name, email]
  );
  return response.rows[0];
};

export const updateUser = async (id: number, name: string, email: string): Promise<User | null> => {
  const response = await pool.query(
    'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *',
    [name, email, id]
  );
  return response.rows[0] || null;
};

export const deleteUser = async (id: number): Promise<User | null> => {
  const response = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
  return response.rows[0] || null;
};
