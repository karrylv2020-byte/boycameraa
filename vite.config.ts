import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Vercel and Next.js typically use process.env.NEXT_PUBLIC_...
      // This allows the code to access it as requested
      'process.env.NEXT_PUBLIC_GEMINI_API_KEY': JSON.stringify(env.NEXT_PUBLIC_GEMINI_API_KEY),
      // Fallback/Standard handling
      'process.env.API_KEY': JSON.stringify(env.NEXT_PUBLIC_GEMINI_API_KEY || env.API_KEY),
    }
  };
});