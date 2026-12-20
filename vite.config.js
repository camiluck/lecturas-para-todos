import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import istanbul from 'vite-plugin-istanbul';

// Si CYPRESS_COVERAGE=true se instrumenta el código para medir la cobertura E2E
const withCoverage = process.env.CYPRESS_COVERAGE === 'true';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    withCoverage &&
      istanbul({
        include: 'src/*',
        exclude: ['node_modules', 'cypress', 'src/__tests__'],
        extension: ['.js', '.jsx'],
        requireEnv: false,
        forceBuildInstrument: true,
      }),
  ].filter(Boolean),
});
