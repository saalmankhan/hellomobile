import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,      // listen on all network interfaces
    port: 5173,      // optional, you can set your preferred port
    strictPort: false, // if the port is busy, pick another one
  },
});
