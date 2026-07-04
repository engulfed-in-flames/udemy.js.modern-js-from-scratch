import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // "/" if deploying to a custom domain.
  // "/repo-name/" if deploying to GitHub Pages.
  // base: "/udemy.js.modern-js-from-scratch/",
  base: "/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        project1: resolve(__dirname, "project1/index.html"),
        project2: resolve(__dirname, "project2/index.html"),
        project3: resolve(__dirname, "project3/index.html"),
        project4: resolve(__dirname, "project4/index.html"),
        project5: resolve(__dirname, "project5/index.html"),
        project6: resolve(__dirname, "project6/index.html"),
        project7: resolve(__dirname, "project7/index.html"),
      },
    },
  },
});
