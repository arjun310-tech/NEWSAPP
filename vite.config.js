import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
// export default {
//   server: {
//     proxy: {
//       "/newsapi": {
//         target: "https://newsapi.org",
//         changeOrigin: true,
//         rewrite: (path) => path.replace(/^\/newsapi/, "")
//       }
//     }
//   }
// };

