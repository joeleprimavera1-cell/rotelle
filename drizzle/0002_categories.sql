-- Create categories table
CREATE TABLE IF NOT EXISTS "categories" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL UNIQUE,
	"description" text,
	"icon" text,
	"parent_id" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS "categories_slug_idx" ON "categories" ("slug");

-- Create index on parent_id for hierarchy queries
CREATE INDEX IF NOT EXISTS "categories_parent_id_idx" ON "categories" ("parent_id");

-- Insert main skating disciplines
INSERT INTO "categories" ("id", "name", "slug", "description", "icon", "sort_order") VALUES
	('artistico', 'Artistico', 'pattini-artistici', 'Pattini per figure skating, pattinaggio artistico su ruote e danza', '🎭', 1),
	('corsa', 'Corsa', 'pattini-corsa', 'Pattini da corsa, speed skating e competizioni velocità', '⚡', 2),
	('hockey', 'Hockey', 'hockey-su-rotelle', 'Pattini da hockey su rotole e attrezzatura per hockey', '🏒', 3),
	('derby', 'Derby', 'roller-derby', 'Pattini da roller derby e attrezzatura per derby', '⛔', 4),
	('skateboard', 'Skateboard', 'skateboard', 'Skateboard, longboard e attrezzatura per skateboard', '🛹', 5),
	('freestyle', 'Freestyle', 'freestyle', 'Pattini per freestyle, slalom e tricks', '🌀', 6),
	('aggressive', 'Aggressive', 'aggressive', 'Pattini aggressive per grind, park e street skating', '🔥', 7),
	('fitness', 'Fitness', 'fitness', 'Pattini per fitness, allenamento e pattinaggio ricreativo', '💪', 8),
	('ghiaccio', 'Ghiaccio', 'pattini-ghiaccio', 'Pattini da ghiaccio per hockey, figura e ricreazione', '❄️', 9);

-- Insert subcategories for Artistico
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('artistico-pattini', 'Pattini completi', 'pattini-completi', 'artistico', 1),
	('artistico-telai', 'Telai', 'telai', 'artistico', 2),
	('artistico-ruote', 'Ruote', 'ruote', 'artistico', 3),
	('artistico-cuscinetti', 'Cuscinetti', 'cuscinetti', 'artistico', 4),
	('artistico-abbigliamento', 'Abbigliamento', 'abbigliamento', 'artistico', 5),
	('artistico-protezioni', 'Protezioni', 'protezioni', 'artistico', 6),
	('artistico-accessori', 'Accessori', 'accessori', 'artistico', 7);

-- Insert subcategories for Corsa
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('corsa-pattini', 'Pattini completi', 'pattini-completi', 'corsa', 1),
	('corsa-telai', 'Telai', 'telai', 'corsa', 2),
	('corsa-ruote', 'Ruote', 'ruote', 'corsa', 3),
	('corsa-cuscinetti', 'Cuscinetti', 'cuscinetti', 'corsa', 4),
	('corsa-abbigliamento', 'Abbigliamento', 'abbigliamento', 'corsa', 5),
	('corsa-protezioni', 'Protezioni', 'protezioni', 'corsa', 6),
	('corsa-accessori', 'Accessori', 'accessori', 'corsa', 7);

-- Insert subcategories for Hockey
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('hockey-pattini', 'Pattini completi', 'pattini-completi', 'hockey', 1),
	('hockey-telai', 'Telai', 'telai', 'hockey', 2),
	('hockey-ruote', 'Ruote', 'ruote', 'hockey', 3),
	('hockey-cuscinetti', 'Cuscinetti', 'cuscinetti', 'hockey', 4),
	('hockey-abbigliamento', 'Abbigliamento', 'abbigliamento', 'hockey', 5),
	('hockey-protezioni', 'Protezioni', 'protezioni', 'hockey', 6),
	('hockey-accessori', 'Accessori', 'accessori', 'hockey', 7);

-- Insert subcategories for Derby
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('derby-pattini', 'Pattini completi', 'pattini-completi', 'derby', 1),
	('derby-telai', 'Telai', 'telai', 'derby', 2),
	('derby-ruote', 'Ruote', 'ruote', 'derby', 3),
	('derby-cuscinetti', 'Cuscinetti', 'cuscinetti', 'derby', 4),
	('derby-abbigliamento', 'Abbigliamento', 'abbigliamento', 'derby', 5),
	('derby-protezioni', 'Protezioni', 'protezioni', 'derby', 6),
	('derby-accessori', 'Accessori', 'accessori', 'derby', 7);

-- Insert subcategories for Skateboard
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('skateboard-board', 'Skateboard completi', 'skateboard-completi', 'skateboard', 1),
	('skateboard-table', 'Tavole', 'tavole', 'skateboard', 2),
	('skateboard-trucks', 'Trucks', 'trucks', 'skateboard', 3),
	('skateboard-ruote', 'Ruote', 'ruote', 'skateboard', 4),
	('skateboard-cuscinetti', 'Cuscinetti', 'cuscinetti', 'skateboard', 5),
	('skateboard-abbigliamento', 'Abbigliamento', 'abbigliamento', 'skateboard', 6),
	('skateboard-accessori', 'Accessori', 'accessori', 'skateboard', 7);

-- Insert subcategories for Freestyle
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('freestyle-pattini', 'Pattini completi', 'pattini-completi', 'freestyle', 1),
	('freestyle-telai', 'Telai', 'telai', 'freestyle', 2),
	('freestyle-ruote', 'Ruote', 'ruote', 'freestyle', 3),
	('freestyle-cuscinetti', 'Cuscinetti', 'cuscinetti', 'freestyle', 4),
	('freestyle-abbigliamento', 'Abbigliamento', 'abbigliamento', 'freestyle', 5),
	('freestyle-protezioni', 'Protezioni', 'protezioni', 'freestyle', 6),
	('freestyle-accessori', 'Accessori', 'accessori', 'freestyle', 7);

-- Insert subcategories for Aggressive
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('aggressive-pattini', 'Pattini completi', 'pattini-completi', 'aggressive', 1),
	('aggressive-telai', 'Telai', 'telai', 'aggressive', 2),
	('aggressive-ruote', 'Ruote', 'ruote', 'aggressive', 3),
	('aggressive-cuscinetti', 'Cuscinetti', 'cuscinetti', 'aggressive', 4),
	('aggressive-abbigliamento', 'Abbigliamento', 'abbigliamento', 'aggressive', 5),
	('aggressive-protezioni', 'Protezioni', 'protezioni', 'aggressive', 6),
	('aggressive-accessori', 'Accessori', 'accessori', 'aggressive', 7);

-- Insert subcategories for Fitness
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('fitness-pattini', 'Pattini completi', 'pattini-completi', 'fitness', 1),
	('fitness-telai', 'Telai', 'telai', 'fitness', 2),
	('fitness-ruote', 'Ruote', 'ruote', 'fitness', 3),
	('fitness-cuscinetti', 'Cuscinetti', 'cuscinetti', 'fitness', 4),
	('fitness-abbigliamento', 'Abbigliamento', 'abbigliamento', 'fitness', 5),
	('fitness-protezioni', 'Protezioni', 'protezioni', 'fitness', 6),
	('fitness-accessori', 'Accessori', 'accessori', 'fitness', 7);

-- Insert subcategories for Ghiaccio
INSERT INTO "categories" ("id", "name", "slug", "parent_id", "sort_order") VALUES
	('ghiaccio-pattini', 'Pattini completi', 'pattini-completi', 'ghiaccio', 1),
	('ghiaccio-lamine', 'Lamine', 'lamine', 'ghiaccio', 2),
	('ghiaccio-abbigliamento', 'Abbigliamento', 'abbigliamento', 'ghiaccio', 3),
	('ghiaccio-protezioni', 'Protezioni', 'protezioni', 'ghiaccio', 4),
	('ghiaccio-accessori', 'Accessori', 'accessori', 'ghiaccio', 5);
