import { pool } from '../config/db.js';

export const AuthorModel = {
  async getAll(name) {
    let query = 'SELECT * FROM authors';
    let values = [];

    if (name) {
      query += ' WHERE LOWER(name) LIKE LOWER($1)';
      values.push(`%${name}%`);
    }

    query += ' ORDER BY name ASC';
    const result = await pool.query(query, values);
    return result.rows;
  },

  async create(data) {
    const { name, nationality } = data;
    const result = await pool.query(
      'INSERT INTO authors (name, nationality) VALUES ($1, $2) RETURNING *',
      [name, nationality]
    );
    return result.rows[0];
  },

  async update(id, data) {
    const { name, nationality } = data;
    const result = await pool.query(
      'UPDATE authors SET name = $1, nationality = $2 WHERE id = $3 RETURNING *',
      [name, nationality, id]
    );
    return result.rows[0];
  },

  async delete(id) {
    await pool.query('DELETE FROM authors WHERE id = $1', [id]);
  }
};