import type { Plugin, ViteDevServer } from 'vite';
import {
  type IPageBlancheCoreDeps,
  createCore,
  loadEvents,
} from '@page-blanche/core';
import { readFileSync } from 'node:fs';
import sirv from 'sirv';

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

  const uiHTMLIndexFile = 'index.html';
  const uiFolderLocation =
    import.meta
      .resolve('@page-blanche/ui/' + uiHTMLIndexFile)
      .replace(uiHTMLIndexFile, '')
      .replace('file:///', '') + '/dist/';

  console.log(uiFolderLocation);

  return {
    name: 'SveltePageBlanche',
    enforce: 'pre',
    apply: 'serve',

    // Init websocket events
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (
          req.url?.endsWith('/__page-blanche') ||
          req.url?.endsWith('/__page-blanche/')
        ) {
          const content = readFileSync(uiFolderLocation + uiHTMLIndexFile, {
            encoding: 'utf-8',
          });
          const contentUpdate = content.replaceAll(
            '{pg_url}',
            'localhost:' + server._currentServerPort,
          );
          res.setHeader('Content-Type', 'text/html');
          return res.end(contentUpdate);
        }
        next();
      });
      server.middlewares.use('/__page-blanche', sirv(uiFolderLocation));
      server.ws.on('page_blanche:getAppUrl', () => {
        console.log('Oui !');
        server.ws.send('page_blanche:sendAppUrl', { url: '' });
      });

      server.ws.on('connection', (data) => {
        console.log('Oui !');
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
