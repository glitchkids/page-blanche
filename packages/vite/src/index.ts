import { PgStaticImportsPluginVite } from "./static-imports-plugin/index.js";
import { PgCoreEventsPluginVite } from "./core-events-plugin/index.js";

export function PageBlancheSvelte() {
  return [PgCoreEventsPluginVite(), PgStaticImportsPluginVite()];
}
