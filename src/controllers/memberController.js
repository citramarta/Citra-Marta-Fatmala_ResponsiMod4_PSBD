import { MemberModel } from '../models/memberModel.js';

export const MemberController = {
  async getAll(req, res) {
    try {
      const members = await MemberModel.getAll();
      res.json(members);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const member = await MemberModel.create(req.body);
      res.status(201).json({ message: 'Anggota berhasil didaftarkan!', data: member });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const member = await MemberModel.update(id, req.body);
      if (!member) return res.status(404).json({ message: 'Member not found' });
      res.json(member);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      await MemberModel.delete(id);
      res.json({ message: 'Member deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};