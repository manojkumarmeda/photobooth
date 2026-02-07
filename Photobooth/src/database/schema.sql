-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  device_id TEXT NOT NULL,
  operator_id TEXT NOT NULL,
  timestamp INTEGER NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('pending', 'processing', 'printed', 'failed')),
  photo_paths TEXT NOT NULL,
  collage_path TEXT,
  template_id TEXT,
  sync_status TEXT DEFAULT 'pending' CHECK(sync_status IN ('pending', 'syncing', 'synced', 'failed')),
  retry_count INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  synced_at INTEGER,
  metadata TEXT
);

CREATE INDEX IF NOT EXISTS idx_transactions_sync ON transactions(sync_status, created_at);
CREATE INDEX IF NOT EXISTS idx_transactions_device ON transactions(device_id, timestamp);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);

-- Sync Queue Table
CREATE TABLE IF NOT EXISTS sync_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_type TEXT NOT NULL CHECK(entity_type IN ('transaction', 'printer_status', 'analytics')),
  entity_id TEXT NOT NULL,
  operation TEXT NOT NULL CHECK(operation IN ('create', 'update', 'delete')),
  payload TEXT NOT NULL,
  retry_count INTEGER DEFAULT 0,
  last_attempt INTEGER,
  created_at INTEGER NOT NULL,
  priority INTEGER DEFAULT 0,
  error_message TEXT,
  UNIQUE(entity_type, entity_id, operation)
);

CREATE INDEX IF NOT EXISTS idx_sync_queue_pending ON sync_queue(retry_count, priority DESC, created_at);

-- Printer Status Table
CREATE TABLE IF NOT EXISTS printer_status (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  printer_id TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('idle', 'printing', 'error', 'offline', 'low_ink')),
  ink_levels TEXT,
  paper_count INTEGER,
  last_error TEXT,
  last_updated INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

-- Collage Templates Table
CREATE TABLE IF NOT EXISTS collage_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  photo_count INTEGER NOT NULL,
  orientation TEXT NOT NULL CHECK(orientation IN ('portrait', 'landscape')),
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  config TEXT NOT NULL,
  thumbnail_url TEXT,
  is_active INTEGER DEFAULT 1,
  version INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_templates_active ON collage_templates(is_active, photo_count);

-- Analytics Events Table
CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL,
  device_id TEXT NOT NULL,
  operator_id TEXT,
  timestamp INTEGER NOT NULL,
  properties TEXT,
  synced INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_analytics_synced ON analytics_events(synced, timestamp);
