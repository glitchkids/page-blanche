import type { Plugin } from "vite";
import { readFileSync } from "node:fs";
import path from "node:path";

export function PgStaticImportsPluginVite(): Plugin<any> {
  /**
   * Static modules referenecs
   */
  const static_modules = [
    {
      id: "virtual:page-blanche.css",
      content: readFileSync(
        path.join(__dirname, "./static/style.css"),
        "utf-8"
      ),
      resolved_id: "\0virtual:page-blanche.css",
    },
    {
      id: "virtual:page-blanche",
      content: readFileSync(
        path.join(__dirname, "./static/injected-logic.js"),
        "utf-8"
      ),
      resolved_id: "\0virtual:page-blanche",
    },
    {
      id: "/__page-blanche/app-logic.js",
      content: readFileSync(
        path.join(__dirname, "./static/app-logic.js"),
        "utf-8"
      ),
      resolved_id: "\0/__page-blanche/app-logic.js",
    },
  ];
  const html_ui = readFileSync(
    path.join(__dirname, "./static/ui.html"),
    "utf-8"
  );

  return {
    name: "PgModuleImportsPluginVite",
    enforce: "pre",
    apply: "serve",
    /**
     * Intercept vite server requests
     * And return the UI at path /__page-blanche
     */
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const is_page_blanche_ui_request =
          req.url?.includes("__page-blanche") && !req.url.includes(".js");
        if (is_page_blanche_ui_request) {
          res.setHeader("Content-Type", "text/html");
          return res.end(html_ui);
        }
        next();
      });
    },
    /**
     * Resolve modules path
     * See https://vite.dev/guide/api-plugin.html#virtual-modules-convention
     */
    resolveId(id) {
      const module = static_modules.find((module) => id === module.id);
      if (module) return module.resolved_id;
    },
    load(resolved_id) {
      const module = static_modules.find(
        (module) => resolved_id === module.resolved_id
      );
      if (module) return module.content;
    },
  };
}
