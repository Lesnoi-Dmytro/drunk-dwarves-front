import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import svgr from 'vite-plugin-svgr';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, 'VITE_');
  const diceLib = env.VITE_DICE_LIB_PATH
    ? path.resolve(import.meta.dirname, env.VITE_DICE_LIB_PATH)
    : undefined;

  return {
    plugins: [react(), svgr()],
    resolve: {
      tsconfigPaths: true,
      alias: {
        '@styles': path.resolve(import.meta.dirname, './src/styles'),
        ...(diceLib && { '@3d-dice/dice-box-typed': diceLib }),
      },
    },
    server: { fs: { allow: [import.meta.dirname, ...(diceLib ? [diceLib] : [])] } },
    optimizeDeps: { exclude: ['@3d-dice/dice-box-typed'] },
  };
});
