import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.finance.tracker',
  appName: 'Finance Tracker',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
