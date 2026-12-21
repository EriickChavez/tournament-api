import type { NextFunction, Request, Response } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../../../config/database.js';
import { wiringConfigs } from '../infrastructure/database/schema.js';
import type { WiringConfigData } from '../infrastructure/database/schema.js';
import { wiringConfigSchema } from './wiring-config.schemas.js';
import { AppError } from '../../../shared/errors/app-error.js';

const DEFAULT_CONFIG: WiringConfigData = { version: 1, flags: {}, copy: {}, errors: {} };

async function readConfig(): Promise<WiringConfigData> {
    const rows = await db
        .select({ config: wiringConfigs.config })
        .from(wiringConfigs)
        .where(eq(wiringConfigs.id, 1))
        .limit(1);
    return rows[0]?.config ?? DEFAULT_CONFIG;
}

export const wiringConfigController = {
    async getPublic(_req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            res.status(200).json({ config: await readConfig() });
        } catch (error) {
            next(error);
        }
    },

    async getAdmin(_req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            res.status(200).json({ config: await readConfig() });
        } catch (error) {
            next(error);
        }
    },

    async updateAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const parsed = wiringConfigSchema.safeParse(req.body);
            if (!parsed.success) {
                throw new AppError(400, 'INVALID_WIRING_CONFIG', 'Invalid wiring config.');
            }
            const config: WiringConfigData = parsed.data;
            await db
                .insert(wiringConfigs)
                .values({ id: 1, config, updatedAt: new Date() })
                .onConflictDoUpdate({
                    target: wiringConfigs.id,
                    set: { config, updatedAt: new Date() },
                });
            res.status(200).json({ config });
        } catch (error) {
            next(error);
        }
    },
};
