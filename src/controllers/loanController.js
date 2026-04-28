import { LoanModel } from '../models/loanModel.js';

export const LoanController = {
  async createLoan(req, res) {
    const { book_id, member_id, due_date } = req.body;
    try {
      const loan = await LoanModel.createLoan(book_id, member_id, due_date);
      res.status(201).json({ message: 'Peminjaman berhasil dicatat!', data: loan });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getLoans(req, res) {
    try {
      const loans = await LoanModel.getAllLoans();
      res.json(loans);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async deleteLoan(req, res) {
    try {
      const { id } = req.params;
      await LoanModel.delete(id);
      res.json({ message: 'Loan deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async returnBook(req, res) {
    try {
      const { id } = req.params;
      const result = await LoanModel.returnBook(id);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getTopBorrowers(req, res) {
    try {
      const result = await LoanModel.getTopBorrowers();
      res.json({ message: 'Top 3 Peminjam', data: result });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};