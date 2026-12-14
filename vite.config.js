import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // The site lives at the root of https://ghozialvin.github.io, so the base is "/".
  // Set VITE_BASE_PATH (e.g. "/my-folder/") only if it is ever served from a subfolder.
  const base = `/${(env.VITE_BASE_PATH || "/").replace(/^\/+|\/+$/g, "")}/`.replace(/\/+/g, "/");

  return {
    base,
    plugins: [react(), tailwindcss()],
    server: {
      open: true,
      allowedHosts: [".trycloudflare.com"],
    },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
      },
    },
  };
});
