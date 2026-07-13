export const APP_CONFIG = {
  name: "GarudaVPN Agent Dashboard",
  description: "Enterprise VPN Agent Support & Live Chat",
  version: "1.0.0",
  urls: {
    marketing: "https://garudavpn.com",
    api: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api",
  },
  support: {
    email: "support@garudavpn.com",
  }
};
