-- One row per reviewer per item. `kind` is 'question' (a Leadership to confirm item, keyed by its
-- id in researcher-questions.yaml) or 'page' (general feedback on a site page, keyed by path).
-- `reviewer` comes from the Cf-Access-Authenticated-User-Email header, never from the form.
CREATE TABLE responses (
	reviewer TEXT NOT NULL,
	kind TEXT NOT NULL CHECK (kind IN ('question', 'page')),
	item TEXT NOT NULL,
	-- Page feedback only: which design it is about.
	version TEXT CHECK (version IN ('A', 'B', 'both')),
	body TEXT NOT NULL,
	created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
	updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
	PRIMARY KEY (reviewer, kind, item)
);
