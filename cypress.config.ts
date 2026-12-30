import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    supportFile: false,
    video: false,
    defaultCommandTimeout: 12000,
    setupNodeEvents(on) {
      // The map needs WebGL; without a graphics card (CI), Chrome 159 draws it only when asked to.
      on("before:browser:launch", (browser, options) => {
        if (browser.family === "chromium") options.args.push("--enable-unsafe-swiftshader");
        return options;
      });
    },
  },
});
