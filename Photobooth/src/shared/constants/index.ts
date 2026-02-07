export const APP_NAME = 'Photobooth';

export const API_CONFIG = {
  BASE_URL: __DEV__
    ? 'http://localhost:3000/api/v1'
    : 'https://api.photobooth.com/api/v1',
  TIMEOUT: 30000,
  MAX_RETRIES: 3,
  RETRY_DELAY: 2000,
};

export const SYNC_CONFIG = {
  INTERVAL: 5 * 60 * 1000, // 5 minutes
  MAX_RETRY_COUNT: 10,
  BATCH_SIZE: 50,
};

export const STORAGE_KEYS = {
  AUTH: 'auth-storage',
  DEVICE_ID: 'device-id',
  PRINTER_CONFIG: 'printer-config',
  APP_SETTINGS: 'app-settings',
};

export const KEYCHAIN_SERVICES = {
  AUTH: 'photobooth.auth',
  AUTH_REFRESH: 'photobooth.auth.refresh',
};

export const FILE_PATHS = {
  PHOTOS: 'photos',
  COLLAGES: 'collages',
  TEMP: 'temp',
};

export const CAMERA_CONFIG = {
  PHOTO_QUALITY: 0.9,
  MAX_RESOLUTION: { width: 4000, height: 3000 },
  FORMATS: ['jpeg', 'jpg'],
};

export const COLLAGE_CONFIG = {
  DEFAULT_DPI: 300,
  OUTPUT_FORMAT: 'jpeg',
  OUTPUT_QUALITY: 0.95,
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
};

export const PRINT_CONFIG = {
  DEFAULT_PAPER_SIZE: '4x6',
  DEFAULT_QUALITY: 'high',
  AUTO_RETRY_COUNT: 3,
  RETRY_DELAY: 2000,
};

export const RESPONSIVE_BREAKPOINTS = {
  PHONE_MAX: 767,
  TABLET_MIN: 768,
  LARGE_TABLET_MIN: 1024,
};

export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  error: '#FF3B30',
  warning: '#FF9500',
  info: '#5AC8FA',
  background: '#F2F2F7',
  surface: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#C7C7CC',
};

export const PERMISSIONS = {
  ADMIN: [
    'view_analytics',
    'manage_printers',
    'manage_ink_levels',
    'manage_templates',
    'view_all_transactions',
    'manage_users',
  ],
  OPERATOR: [
    'take_photos',
    'create_collage',
    'print_collage',
    'view_own_transactions',
  ],
};

export const ANALYTICS_EVENTS = {
  PHOTO_CAPTURED: 'photo_captured',
  COLLAGE_CREATED: 'collage_created',
  PRINT_STARTED: 'print_started',
  PRINT_SUCCESS: 'print_success',
  PRINT_FAILED: 'print_failed',
  TEMPLATE_SELECTED: 'template_selected',
  INK_LEVEL_UPDATED: 'ink_level_updated',
  SYNC_SUCCESS: 'sync_success',
  SYNC_FAILED: 'sync_failed',
};

export const ERROR_MESSAGES = {
  CAMERA_PERMISSION: 'Camera permission is required to take photos',
  STORAGE_PERMISSION: 'Storage permission is required to save photos',
  NETWORK_ERROR: 'Network connection error. Please check your connection.',
  PRINT_ERROR: 'Failed to print. Please check printer status.',
  SYNC_ERROR: 'Failed to sync data. Will retry automatically.',
  AUTH_ERROR: 'Authentication failed. Please login again.',
  INVALID_TEMPLATE: 'Invalid template selected',
  FILE_TOO_LARGE: 'File size exceeds maximum limit',
};
