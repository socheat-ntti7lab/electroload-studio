CREATE TABLE IF NOT EXISTS public_visit_counter (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  total_visits INTEGER NOT NULL DEFAULT 0 CHECK (total_visits >= 0)
);

INSERT OR IGNORE INTO public_visit_counter (id, total_visits) VALUES (1, 0);
