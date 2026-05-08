export type UserRole = 'admin' | 'client';
export type BookingStatus = 'pending' | 'confirmed' | 'unpaid' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded';
export type PaymentMethod = 'stripe' | 'cash' | 'bank_transfer' | 'other';
export type FileType = 'contract' | 'image' | 'invoice' | 'other';
export type NotificationType = 'booking' | 'payment' | 'status' | 'file' | 'general';
export type ServiceCategory = 'booth' | 'addon' | 'general';

export interface User {
  id: string;
  role: UserRole;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  user_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: ServiceCategory;
  is_active: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  client_id: string;
  user_id: string | null;
  event_type: string;
  event_date: string;
  event_time: string | null;
  venue: string | null;
  hours: number;
  status: BookingStatus;
  notes: string | null;
  admin_notes: string | null;
  attendant_name: string | null;
  contract_signed: boolean;
  stripe_session_id: string | null;
  short_id: string | null;
  created_at: string;
  updated_at: string;
  // Joined fields
  client?: Client;
  booking_services?: BookingService[];
  payments?: Payment[];
  files?: BookingFile[];
}

export interface BookingService {
  id: string;
  booking_id: string;
  service_id: string;
  quantity: number;
  unit_price: number;
  service?: Service;
}

export interface Payment {
  id: string;
  booking_id: string;
  amount: number;
  paid: number;
  remaining: number;
  method: PaymentMethod;
  status: PaymentStatus;
  stripe_payment_intent_id: string | null;
  notes: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BookingFile {
  id: string;
  booking_id: string;
  uploaded_by: string | null;
  file_url: string;
  file_name: string;
  file_size: number | null;
  file_type: string | null;
  storage_path: string;
  type: FileType;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: NotificationType;
  related_id: string | null;
  read: boolean;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

// Dashboard stats
export interface DashboardStats {
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  totalRevenue: number;
  pendingPayments: number;
  newClients: number;
}
