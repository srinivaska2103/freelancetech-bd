import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { PerformanceService } from './performance.service.js';

const router = Router();

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const { month, year, departmentId, search } = req.query;
    const data = await PerformanceService.getAnalytics({
      user: req.user,
      month,
      year,
      departmentId,
      search
    });
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

export default router;
