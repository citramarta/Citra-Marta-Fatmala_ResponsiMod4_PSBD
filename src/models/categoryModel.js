import { pool } from '../config/db.js';

export const CategoryModel = {
  async getAll(name) {
    let query = 'SELECT * FROM categories';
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
    const { name } = data;
    const result = await pool.query(
      'INSERT INTO categories (name) VALUES ($1) RETURNING *',
      [name]
    );
    return result.rows[0];
  },

  async update(id, data) {
    const { name } = data;
    const result = await pool.query(
      'UPDATE categories SET name = $1 WHERE id = $2 RETURNING *',
      [name, id]
    );
    return result.rows[0];
  },

  async delete(id) {
    await pool.query('DELETE FROM categories WHERE id = $1', [id]);
  }
};