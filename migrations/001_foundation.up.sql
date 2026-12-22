CREATE TABLE foundation_sessions (
  token_hash text PRIMARY KEY CHECK (length(token_hash) = 64),
  actor_id text NOT NULL,
  role text NOT NULL,
  expires_at timestamptz NOT NULL,
  revoked boolean NOT NULL DEFAULT false
);
CREATE TABLE foundation_resources (
  id text PRIMARY KEY,
  owner_id text NOT NULL,
  available integer NOT NULL CHECK (available >= 0)
);
CREATE TABLE foundation_commands (
  actor_id text NOT NULL,
  action text NOT NULL,
  key text NOT NULL,
  fingerprint text NOT NULL,
  result jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (actor_id, action, key)
);
CREATE TABLE foundation_audit (
  id uuid PRIMARY KEY,
  actor_id text NOT NULL,
  action text NOT NULL,
  object_id text NOT NULL,
  outcome text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE foundation_outbox (
  id uuid PRIMARY KEY,
  command_id uuid NOT NULL UNIQUE REFERENCES foundation_audit(id),
  state text NOT NULL CHECK (state IN ('pending','processing','delivered','review')),
  attempts integer NOT NULL DEFAULT 0,
  available_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX foundation_outbox_pending ON foundation_outbox (available_at) WHERE state = 'pending';
CREATE TABLE foundation_deliveries (
  event_id uuid PRIMARY KEY REFERENCES foundation_outbox(id),
  delivered_at timestamptz NOT NULL DEFAULT now()
);
