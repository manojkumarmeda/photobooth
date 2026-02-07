import { getDatabase } from './index';
import { v4 as uuidv4 } from 'uuid';

export interface Transaction {
  id: string;
  device_id: string;
  operator_id: string;
  timestamp: number;
  status: 'pending' | 'processing' | 'printed' | 'failed';
  photo_paths: string[];
  collage_path?: string;
  template_id?: string;
  sync_status: 'pending' | 'syncing' | 'synced' | 'failed';
  retry_count: number;
  created_at: number;
  updated_at: number;
  synced_at?: number;
  metadata?: any;
}

export interface SyncQueueItem {
  id?: number;
  entity_type: 'transaction' | 'printer_status' | 'analytics';
  entity_id: string;
  operation: 'create' | 'update' | 'delete';
  payload: string;
  retry_count: number;
  last_attempt?: number;
  created_at: number;
  priority: number;
  error_message?: string;
}

export interface PrinterStatusRecord {
  id?: number;
  printer_id: string;
  status: 'idle' | 'printing' | 'error' | 'offline' | 'low_ink';
  ink_levels?: {
    cyan: number;
    magenta: number;
    yellow: number;
    black: number;
  };
  paper_count?: number;
  last_error?: string;
  last_updated: number;
  created_at: number;
}

export interface CollageTemplate {
  id: string;
  name: string;
  photo_count: number;
  orientation: 'portrait' | 'landscape';
  width: number;
  height: number;
  config: any;
  thumbnail_url?: string;
  is_active: number;
  version: number;
  created_at: number;
  updated_at: number;
}

export class TransactionRepository {
  async create(
    transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Transaction> {
    const db = getDatabase();
    const id = uuidv4();
    const now = Date.now();

    const result = {
      id,
      ...transaction,
      created_at: now,
      updated_at: now,
    };

    await db.execute(
      `INSERT INTO transactions (
        id, device_id, operator_id, timestamp, status, photo_paths,
        collage_path, template_id, sync_status, retry_count, created_at,
        updated_at, metadata
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        transaction.device_id,
        transaction.operator_id,
        transaction.timestamp,
        transaction.status,
        JSON.stringify(transaction.photo_paths),
        transaction.collage_path || null,
        transaction.template_id || null,
        transaction.sync_status,
        transaction.retry_count,
        now,
        now,
        transaction.metadata ? JSON.stringify(transaction.metadata) : null,
      ],
    );

    return result as Transaction;
  }

  async getById(id: string): Promise<Transaction | null> {
    const db = getDatabase();
    const result = await db.execute('SELECT * FROM transactions WHERE id = ?', [
      id,
    ]);
    return result[0] ? this.parseTransaction(result[0]) : null;
  }

  async getUnsyncedTransactions(limit: number = 50): Promise<Transaction[]> {
    const db = getDatabase();
    const result = await db.execute(
      `SELECT * FROM transactions 
       WHERE sync_status IN ('pending', 'failed') 
       ORDER BY created_at ASC 
       LIMIT ?`,
      [limit],
    );
    return result.map((row: any) => this.parseTransaction(row));
  }

  async getAllTransactions(deviceId?: string): Promise<Transaction[]> {
    const db = getDatabase();
    let query = 'SELECT * FROM transactions';
    const params: any[] = [];

    if (deviceId) {
      query += ' WHERE device_id = ?';
      params.push(deviceId);
    }

    query += ' ORDER BY created_at DESC LIMIT 1000';

    const result = await db.execute(query, params);
    return result.map((row: any) => this.parseTransaction(row));
  }

  async updateSyncStatus(
    id: string,
    status: 'pending' | 'syncing' | 'synced' | 'failed',
    retryCount?: number,
  ): Promise<void> {
    const db = getDatabase();
    const now = Date.now();

    let query = `UPDATE transactions SET sync_status = ?, updated_at = ?`;
    const params: any[] = [status, now];

    if (retryCount !== undefined) {
      query += `, retry_count = ?`;
      params.push(retryCount);
    }

    if (status === 'synced') {
      query += `, synced_at = ?`;
      params.push(now);
    }

    query += ` WHERE id = ?`;
    params.push(id);

    await db.execute(query, params);
  }

  async updateTransactionStatus(
    id: string,
    status: Transaction['status'],
  ): Promise<void> {
    const db = getDatabase();
    await db.execute(
      'UPDATE transactions SET status = ?, updated_at = ? WHERE id = ?',
      [status, Date.now(), id],
    );
  }

  async clearPhotoFiles(id: string): Promise<void> {
    const db = getDatabase();
    await db.execute(
      'UPDATE transactions SET photo_paths = ?, collage_path = ?, updated_at = ? WHERE id = ?',
      [JSON.stringify([]), null, Date.now(), id],
    );
  }

  private parseTransaction(row: any): Transaction {
    return {
      ...row,
      photo_paths: JSON.parse(row.photo_paths || '[]'),
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
    };
  }
}

export class SyncQueueRepository {
  async add(item: Omit<SyncQueueItem, 'id' | 'created_at'>): Promise<number> {
    const db = getDatabase();
    const result = await db.execute(
      `INSERT INTO sync_queue (
        entity_type, entity_id, operation, payload, retry_count,
        created_at, priority
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        item.entity_type,
        item.entity_id,
        item.operation,
        item.payload,
        item.retry_count,
        Date.now(),
        item.priority,
      ],
    );
    return result.lastInsertRowId || 0;
  }

  async getPending(limit: number = 50): Promise<SyncQueueItem[]> {
    const db = getDatabase();
    const result = await db.execute(
      `SELECT * FROM sync_queue 
       WHERE retry_count < 10
       ORDER BY priority DESC, created_at ASC 
       LIMIT ?`,
      [limit],
    );
    return result;
  }

  async updateRetry(id: number, errorMessage?: string): Promise<void> {
    const db = getDatabase();
    await db.execute(
      `UPDATE sync_queue 
       SET retry_count = retry_count + 1, last_attempt = ?, error_message = ?
       WHERE id = ?`,
      [Date.now(), errorMessage || null, id],
    );
  }

  async remove(id: number): Promise<void> {
    const db = getDatabase();
    await db.execute('DELETE FROM sync_queue WHERE id = ?', [id]);
  }

  async removeByEntityId(entityId: string): Promise<void> {
    const db = getDatabase();
    await db.execute('DELETE FROM sync_queue WHERE entity_id = ?', [entityId]);
  }
}

export class PrinterStatusRepository {
  async upsert(
    record: Omit<PrinterStatusRecord, 'id' | 'created_at'>,
  ): Promise<void> {
    const db = getDatabase();
    const existing = await db.execute(
      'SELECT id FROM printer_status WHERE printer_id = ?',
      [record.printer_id],
    );

    if (existing.length > 0) {
      await db.execute(
        `UPDATE printer_status 
         SET status = ?, ink_levels = ?, paper_count = ?, 
             last_error = ?, last_updated = ?
         WHERE printer_id = ?`,
        [
          record.status,
          record.ink_levels ? JSON.stringify(record.ink_levels) : null,
          record.paper_count || null,
          record.last_error || null,
          record.last_updated,
          record.printer_id,
        ],
      );
    } else {
      await db.execute(
        `INSERT INTO printer_status (
          printer_id, status, ink_levels, paper_count,
          last_error, last_updated, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          record.printer_id,
          record.status,
          record.ink_levels ? JSON.stringify(record.ink_levels) : null,
          record.paper_count || null,
          record.last_error || null,
          record.last_updated,
          Date.now(),
        ],
      );
    }
  }

  async getByPrinterId(printerId: string): Promise<PrinterStatusRecord | null> {
    const db = getDatabase();
    const result = await db.execute(
      'SELECT * FROM printer_status WHERE printer_id = ?',
      [printerId],
    );
    if (result.length === 0) return null;
    return this.parseRecord(result[0]);
  }

  async getAll(): Promise<PrinterStatusRecord[]> {
    const db = getDatabase();
    const result = await db.execute('SELECT * FROM printer_status');
    return result.map((row: any) => this.parseRecord(row));
  }

  private parseRecord(row: any): PrinterStatusRecord {
    return {
      ...row,
      ink_levels: row.ink_levels ? JSON.parse(row.ink_levels) : undefined,
    };
  }
}

export class CollageTemplateRepository {
  async getAll(): Promise<CollageTemplate[]> {
    const db = getDatabase();
    const result = await db.execute(
      'SELECT * FROM collage_templates WHERE is_active = 1 ORDER BY name ASC',
    );
    return result.map((row: any) => this.parseTemplate(row));
  }

  async getById(id: string): Promise<CollageTemplate | null> {
    const db = getDatabase();
    const result = await db.execute(
      'SELECT * FROM collage_templates WHERE id = ?',
      [id],
    );
    return result[0] ? this.parseTemplate(result[0]) : null;
  }

  async create(
    template: Omit<CollageTemplate, 'created_at' | 'updated_at'>,
  ): Promise<void> {
    const db = getDatabase();
    const now = Date.now();
    await db.execute(
      `INSERT INTO collage_templates (
        id, name, photo_count, orientation, width, height,
        config, thumbnail_url, is_active, version, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        template.id,
        template.name,
        template.photo_count,
        template.orientation,
        template.width,
        template.height,
        typeof template.config === 'string'
          ? template.config
          : JSON.stringify(template.config),
        template.thumbnail_url || null,
        template.is_active,
        template.version,
        now,
        now,
      ],
    );
  }

  private parseTemplate(row: any): CollageTemplate {
    return {
      ...row,
      config:
        typeof row.config === 'string' ? JSON.parse(row.config) : row.config,
    };
  }
}

export class AnalyticsEventRepository {
  async add(
    eventType: string,
    deviceId: string,
    operatorId: string | null,
    properties?: any,
  ): Promise<void> {
    const db = getDatabase();
    await db.execute(
      `INSERT INTO analytics_events (
        event_type, device_id, operator_id, timestamp, properties, synced
      ) VALUES (?, ?, ?, ?, ?, ?)`,
      [
        eventType,
        deviceId,
        operatorId || null,
        Date.now(),
        properties ? JSON.stringify(properties) : null,
        0,
      ],
    );
  }

  async getUnsynced(limit: number = 100): Promise<any[]> {
    const db = getDatabase();
    const result = await db.execute(
      `SELECT * FROM analytics_events 
       WHERE synced = 0 
       ORDER BY timestamp ASC 
       LIMIT ?`,
      [limit],
    );
    return result.map((row: any) => ({
      ...row,
      properties: row.properties ? JSON.parse(row.properties) : undefined,
    }));
  }

  async markSynced(ids: number[]): Promise<void> {
    if (ids.length === 0) return;
    const db = getDatabase();
    const placeholders = ids.map(() => '?').join(',');
    await db.execute(
      `UPDATE analytics_events SET synced = 1 WHERE id IN (${placeholders})`,
      ids,
    );
  }
}
