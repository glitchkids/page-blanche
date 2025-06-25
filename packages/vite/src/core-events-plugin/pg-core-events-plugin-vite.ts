import type { Plugin, ViteDevServer } from "vite";
import {
  parse,
  print_ast,
  add_identifier,
} from "@glitch-kids/page-blanche-utility-core";

import {
  event_new_ast,
  event_receive_delete_node,
  event_receive_add_node,
} from "./events/index.js";

export function PgCoreEventsPluginVite(): Plugin<any> {
  let server_copy: ViteDevServer;

  const cache: { [key: string]: { code: string; ast: any } } = {};

  function is_svelte_file(id: string) {
    return (
      id.endsWith(".svelte") &&
      id.includes("src") &&
      !id.includes("node_modules") &&
      !id.includes("page-blanche-init")
    );
  }

  return {
    name: "SveltePageBlanche",
    enforce: "pre",
    apply: "serve",
    /**
     * Initialize websocket event
     */
    configureServer(server) {
      server_copy = server;

      server.ws.on("page_blanche:delete_node", async (data) => {
        await event_receive_delete_node(data, cache);
      });

      server.ws.on("page_blanche:add_node", async (data) => {
        await event_receive_add_node(data, cache);
      });
    },

    watchChange(id) {
      if (is_svelte_file(id)) {
        delete cache[id].ast;
      }
    },
    async transform(code, id) {
      if (is_svelte_file(id)) {
        // Send cache data if it exists
        if (cache[id]?.ast) return { code: cache[id].code };

        // Add identifiers to the AST for Page Blanche actions
        const ast = parse(code, { modern: true });
        const ast_transformed = {
          ...ast,
          fragment: add_identifier(ast.fragment, id),
        };

        cache[id] = {
          code: await print_ast(ast_transformed),
          ast: ast_transformed,
        };

        // console.dir(cache[id].ast.fragment, { depth: 7 });
        // console.log(cache[id].code);

        // event_new_ast(server_copy, {
        //   ast: cache[id].ast,
        //   id,
        // });

        return {
          code: cache[id].code,
        };
      }
    },
  };
}
