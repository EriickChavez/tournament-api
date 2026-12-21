import { requireSuperAuth } from '../superadmins/superadmins.module.js';
import {
    createAdminWiringConfigRouter,
    createPublicWiringConfigRouter,
} from './presentation/wiring-config.routes.js';

export const publicWiringConfigRouter = createPublicWiringConfigRouter();
export const adminWiringConfigRouter = createAdminWiringConfigRouter(requireSuperAuth);
