import { User } from '@/types/user';

class AuthService {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    // Mock login logic for now
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // 1. Check custom agents in localStorage first
        try {
          const customAgentsStr = localStorage.getItem('custom_agents');
          if (customAgentsStr) {
            const customAgents = JSON.parse(customAgentsStr);
            const foundAgent = customAgents.find((a: any) => a.email === email && a.password === password);
            if (foundAgent) {
              return resolve({
                user: {
                  id: foundAgent.id,
                  name: foundAgent.name,
                  email: foundAgent.email,
                  role: foundAgent.role as any,
                  status: 'ONLINE',
                  permissions: foundAgent.permissions,
                },
                token: 'mock-jwt-custom-token',
              });
            }
          }
        } catch (e) {
          // ignore localStorage parsing errors
        }

        // 2. Fallback to hardcoded mock logins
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
