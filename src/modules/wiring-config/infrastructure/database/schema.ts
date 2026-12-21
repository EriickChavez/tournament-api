import { integer, jsonb, pgTable, timestamp, uuid } from 'drizzle-orm/pg-core';
import { superAdmins } from '../../../superadmins/infrastructure/database/schema.js';

export type WiringConfigData = {
    version: 1;
    flags: Record<string, boolean>;
    copy: Record<string, string>;
    errors: Record<string, string>;
};

// Una sola fila (id = 1): el config vigente de la app.
export const wiringConfigs = pgTable('wiring_configs', {
    id: integer('id').primaryKey().default(1),
    config: jsonb('config').$type<WiringConfigData>().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    updatedByAdminId: uuid('updated_by_admin_id').references(() => superAdmins.id),
});
