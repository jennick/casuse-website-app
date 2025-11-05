import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 20190,
    host: '0.0.0.0'
  },
  preview: {
    host: '0.0.0.0'
  }
});
