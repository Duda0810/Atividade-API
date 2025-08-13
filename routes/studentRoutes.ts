import { Router } from 'express';
import { StudentController } from '../controllers/studentController';

const router = Router();

router.get('/', StudentController.index);
router.get('/:id', StudentController.show);
router.post('/', StudentController.store);
router.put('/:id', StudentController.update);
router.delete('/:id', StudentController.destroy);

export default router;