import { Router } from 'express';
import { CourseController } from '../controllers/courseController';

const router = Router();

router.get('/', CourseController.index);
router.get('/:id', CourseController.show);
router.post('/', CourseController.store);
router.put('/:id', CourseController.update);
router.delete('/:id', CourseController.destroy);

export default router;