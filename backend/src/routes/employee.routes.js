import { Router } from 'express';
import { body } from 'express-validator';
import { authorize, protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validate } from '../middleware/errorHandler.js';
import * as controller from '../controllers/employee.controller.js';
import {
  createEmployeeRules,
  employeeIdRule,
  employeeListRules,
  updateEmployeeRules
} from '../validators/employee.validator.js';

const router = Router();

router.use(protect);

router.get('/stats', controller.stats);
router.get('/export', controller.exportCsv);
router.get('/', validate(employeeListRules), controller.list);
router.post('/', authorize('admin'), upload.single('profileImage'), validate(createEmployeeRules), controller.create);
router.delete('/bulk', authorize('admin'), validate([body('ids').isArray({ min: 1 }), body('ids.*').isMongoId()]), controller.bulkRemove);
router.get('/:id', validate(employeeIdRule), controller.getOne);
router.patch('/:id', authorize('admin'), upload.single('profileImage'), validate([...employeeIdRule, ...updateEmployeeRules]), controller.update);
router.delete('/:id', authorize('admin'), validate(employeeIdRule), controller.remove);

export default router;
