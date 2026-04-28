import { AuthorModel } from '../models/authorModel.js';

export const AuthorController = {
  async getAll(req, res) {
    try {
      const { name } = req.query;
      const authors = await AuthorModel.getAll(name);
      res.json(authors);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const author = await AuthorModel.create(req.body);
      res.status(201).json(author);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const author = await AuthorModel.update(id, req.body);
      if (!author) return res.status(404).json({ message: 'Author not found' });
      res.json(author);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      await AuthorModel.delete(id);
      res.json({ message: 'Author deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};