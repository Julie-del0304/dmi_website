import { defineConfig } from "vite"
import react from "@vitejs/plugin-react-swc"
import { resolve } from "node:path"
import AutoImport from "unplugin-auto-import/vite"

// Environment variables
const basePath = process.env.BASE_PATH || "/"
const isPreviewMode = Boolean(process.env.IS_PREVIEW)

export default defineConfig({

  base: basePath,

  define: {
    __BASE_PATH__: JSON.stringify(basePath),
    __IS_PREVIEW__: JSON.stringify(isPreviewMode)
  },

  plugins: [

    // React support
    react(),

    // Automatically import React hooks
    AutoImport({
      imports: [
        "react",
        "react-router-dom"
      ]
    })

  ],

  resolve: {
    alias: {
      "@": resolve(__dirname, "src")
    }
  }

})