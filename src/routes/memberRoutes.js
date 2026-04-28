import express from 'express';
import { MemberController } from '../controllers/memberController.js';

const router = express.Router();

router.get('/', MemberController.getAll);
router.post('/', MemberController.create);
router.put('/:id', MemberController.update);
router.delete('/:id', MemberController.delete);

export default router;