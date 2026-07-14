import { User } from '@/types/user';

class AuthService {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    // Mock login logic for now
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (
          email === 'superadmin@vpn.com' || email === 'admin@agent.com' || email === 'admin@agent.com-email'
        ) {
          if (password === 'Superadmin@1234' || password === 'Admin@1234') {
            resolve({
              user: {
                id: 'super-admin-1',
                name: 'System Admin',
                email: 'superadmin@vpn.com',
                role: 'SUPERADMIN',
                status: 'ONLINE',
              },
              token: 'mock-jwt-superadmin-token',
            });
          } else {
            reject(new Error('Invalid credentials'));
          }
        } else if (
          (email.includes('agent') && password) || 
          (email === 'balavardhan.thoat@gmail.com' && password === 'Balu@13644') ||
          (email === 'demo2121@gmail.com' && password === 'Me@1234')
        ) {
          resolve({
            user: {
              id: 'agent-1',
              name: email === 'balavardhan.thoat@gmail.com' ? 'Balavardhan Thota' : 'Agent Smith',
              email: email,
              role: 'AGENT',
              status: 'ONLINE',
            },
            token: 'mock-jwt-token-xyz',
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  }
}

export const authService = new AuthService();
