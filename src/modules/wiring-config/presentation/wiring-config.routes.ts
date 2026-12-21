import { Router } from 'express';
import { wiringConfigController } from './wiring-config.controller.js';
import { createRequireSuperAuth } from '../../superadmins/presentation/middleware/require-super-auth.middleware.js';
import { publicReadRateLimiter } from '../../../shared/middlewares/rate-limiter.js';

// GET /wiring-config — público, lo consume la app al arrancar
export function createPublicWiringConfigRouter(): Router {
    const router = Router();
    router.get('/', publicReadRateLimiter, wiringConfigController.getPublic);
    return router;
}

// /superadmin/wiring-config — leer y guardar, solo superadmin
export function createAdminWiringConfigRouter(
    requireSuperAuth: ReturnType<typeof createRequireSuperAuth>,
): Router {
    const router = Router();
    router.get('/', requireSuperAuth, wiringConfigController.getAdmin);
    router.put('/', requireSuperAuth, wiringConfigController.updateAdmin);
    return router;
}
