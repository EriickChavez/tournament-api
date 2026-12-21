CREATE TABLE "wiring_configs" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"config" jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by_admin_id" uuid
);
--> statement-breakpoint
ALTER TABLE "wiring_configs" ADD CONSTRAINT "wiring_configs_updated_by_admin_id_super_admins_id_fk" FOREIGN KEY ("updated_by_admin_id") REFERENCES "public"."super_admins"("id") ON DELETE no action ON UPDATE no action;