import 'dotenv/config';

import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    schema: [
        './src/modules/auth/infrastructure/database/schema.ts',
        './src/modules/tournaments/infrastructure/database/schema.ts',
        './src/modules/categories/infrastructure/database/schema.ts',
        './src/modules/teams/infrastructure/database/schema.ts',
        './src/modules/players/infrastructure/database/schema.ts',
        './src/modules/matches/infrastructure/database/schema.ts',
        './src/modules/match-events/infrastructure/database/schema.ts',
        './src/modules/standings/infrastructure/database/schema.ts',
        './src/modules/superadmins/infrastructure/database/schema.ts',
        './src/modules/branding/infrastructure/database/schema.ts',
        './src/modules/app-sponsors/infrastructure/database/schema.ts',
        './src/modules/tournament-sponsors/infrastructure/database/schema.ts',
        './src/modules/phases/infrastructure/database/schema.ts',
        './src/modules/brackets/infrastructure/database/schema.ts',
        './src/modules/category-closures/infrastructure/database/schema.ts',
        './src/modules/wiring-config/infrastructure/database/schema.ts',
    ],
    out: './drizzle',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
});