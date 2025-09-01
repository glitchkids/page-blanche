import type { Plugin, ViteDevServer } from 'vite';
import {
  type IPageBlancheCoreDeps,
  createCore,
  loadEvents,
} from '@page-blanche/core';

export function PageBlancheCoreVitePlugin(
  deps: IPageBlancheCoreDeps,
): Plugin<any> {
  function is_svelte_file(id: string) {
    return (
      id.endsWith('.svelte') &&
      id.includes('src') &&
      !id.includes('node_modules') &&
      !id.includes('page-blanche-init')
    );
  }

  const core = createCore(deps);

  return {
    name: 'SveltePageBlanche',
    enforce: 'pre',
    apply: 'serve',

    // Init websocket events
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        // console.log(req.url);
        next();
      });

      server.ws.on('page_blanche:getAppUrl', () => {
        console.log('Oui !');
        server.ws.send('page_blanche:sendAppUrl', { url: '' });
      });

      server.ws.on('connection', (data) => {
        console.log(data);
      });
      // loadEvents(server, core);
    },

    // Listen file changes to delete cache
    watchChange(id) {
      if (is_svelte_file(id)) {
        // Delete cache
      }
    },

    // Perform file manipulation
    async transform(code, id) {
      if (is_svelte_file(id)) {
        // Send cache data if it exists

        // Add identifiers to the AST for Page Blanche actions

        return code;
      }
    },
  };
}
