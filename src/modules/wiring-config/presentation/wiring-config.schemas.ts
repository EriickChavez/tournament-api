import { z } from 'zod';

const keySchema = z.string().trim().min(1).max(200);

export const wiringConfigSchema = z.object({
    version: z.literal(1),
    flags: z.record(keySchema, z.boolean()),
    copy: z.record(keySchema, z.string().max(2000)),
    errors: z.record(keySchema, z.string().max(2000)),
});
