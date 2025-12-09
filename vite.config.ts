import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  plugins: [react(),
  tailwindcss(),
   svgr({
      svgrOptions: {
        icon: true,
      },
    })
  ],
  server :{
     host: true, // pour que Docker y accède
    port: 5173,
     proxy: {
      "/api": {
        target: "http://127.0.0.1:8000", //  L'adresse de ton backend où tournent tes API
        changeOrigin: true, //  Il permet de modifie l'en-tête Origin pour correspondre au backend (utile pour CORS)
        secure: false, //  Si ton backend n'utilise pas HTTPS, on met false pour accepter HTTP
         rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  }
})
