// TODO: Add @op-engineering/op-sqlite once camera and other features are implemented
// For now, using a mock database to allow compilation

interface Database {
  execute: (query: string, params?: any[]) => Promise<any>;
  executeBatch: (queries: string[]) => Promise<void>;
  close: () => Promise<void>;
}

let dbInstance: Database | null = null;

export const initializeDatabase = async (): Promise<Database> => {
  if (dbInstance) {
    return dbInstance;
  }

  try {
    // Mock database implementation
    dbInstance = {
      execute: async (query: string, params?: any[]) => {
        console.log('Mock DB execute:', query, params);
        return { rows: { _array: [] } };
      },
      executeBatch: async (queries: string[]) => {
        console.log('Mock DB batch:', queries.length, 'queries');
      },
      close: async () => {
        console.log('Mock DB closed');
      },
    };

    console.log('Database initialized (mock mode)');
    return dbInstance;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
};

export const getDatabase = (): Database => {
  if (!dbInstance) {
    throw new Error('Database not initialized. Call initializeDatabase first.');
  }
  return dbInstance;
};

export const closeDatabase = async (): Promise<void> => {
  if (dbInstance) {
    await dbInstance.close();
    dbInstance = null;
  }
};
