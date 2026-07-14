export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'AGENT' | 'ADMIN' | 'SUPERADMIN';
  status: 'ONLINE' | 'AWAY' | 'OFFLINE';
  permissions?: Record<string, 'read' | 'write'>;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  plan: 'FREE' | 'PREMIUM' | 'ENTERPRISE';
  status: 'ACTIVE' | 'SUSPENDED';
  location?: string;
  lastIp?: string;
}
