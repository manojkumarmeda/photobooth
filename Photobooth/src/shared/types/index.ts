export type UserRole = 'operator' | 'admin';
export type TransactionStatus = 'pending' | 'processing' | 'printed' | 'failed';
export type SyncStatus = 'pending' | 'syncing' | 'synced' | 'failed';
export type PrinterStatus =
  | 'idle'
  | 'printing'
  | 'error'
  | 'offline'
  | 'low_ink';
export type TemplateOrientation = 'portrait' | 'landscape';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Transaction {
  id: string;
  device_id: string;
  operator_id: string;
  timestamp: number;
  status: TransactionStatus;
  photo_paths: string[];
  collage_path?: string;
  template_id?: string;
  sync_status: SyncStatus;
  retry_count: number;
  created_at: number;
  updated_at: number;
  synced_at?: number;
  metadata?: any;
}

export interface PrinterInfo {
  id: string;
  name: string;
  model: string;
  ip_address?: string;
  mac_address?: string;
  connection_type: 'bluetooth' | 'network' | 'usb';
}

export interface PrinterStatusInfo {
  printer_id: string;
  status: PrinterStatus;
  ink_levels?: InkLevels;
  paper_count?: number;
  last_error?: string;
  last_updated: number;
}

export interface InkLevels {
  cyan: number;
  magenta: number;
  yellow: number;
  black: number;
}

export interface CollageTemplate {
  id: string;
  name: string;
  photo_count: number;
  orientation: TemplateOrientation;
  width: number;
  height: number;
  config: TemplateConfig;
  thumbnail_url?: string;
  is_active: number;
  version: number;
  created_at: number;
  updated_at: number;
}

export interface TemplateConfig {
  canvas: {
    width: number;
    height: number;
    dpi: number;
    color_mode: string;
  };
  background: {
    type: 'solid' | 'gradient' | 'image';
    color?: string;
    image_url?: string;
  };
  photo_slots: PhotoSlot[];
  overlays?: Overlay[];
}

export interface PhotoSlot {
  id: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  border?: {
    width: number;
    color: string;
    style: string;
    radius: number;
  };
  shadow?: {
    enabled: boolean;
    offset_x: number;
    offset_y: number;
    blur: number;
    color: string;
  };
  effects?: {
    rotation: number;
    filter: string;
    opacity: number;
  };
  fit_mode: 'cover' | 'contain' | 'fill';
}

export interface Overlay {
  type: 'text' | 'logo' | 'image';
  content?: string;
  image_url?: string;
  position: { x: number; y: number };
  size?: { width: number; height: number };
  style?: {
    font_family?: string;
    font_size?: number;
    color?: string;
    align?: string;
    bold?: boolean;
  };
}

export interface Analytics {
  total_transactions: number;
  successful_prints: number;
  failed_prints: number;
  total_photos: number;
  by_device: DeviceAnalytics[];
  by_operator: OperatorAnalytics[];
  by_date: DateAnalytics[];
  by_template: TemplateAnalytics[];
}

export interface DeviceAnalytics {
  device_id: string;
  count: number;
  success_count: number;
  failure_count: number;
}

export interface OperatorAnalytics {
  operator_id: string;
  operator_name?: string;
  count: number;
  success_count: number;
  failure_count: number;
}

export interface DateAnalytics {
  date: string;
  count: number;
  success_count: number;
  failure_count: number;
}

export interface TemplateAnalytics {
  template_id: string;
  template_name?: string;
  count: number;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  refresh_token: string;
  expires_at: number;
  operator: User;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  has_more: boolean;
}
