import { ViteDevServer } from "vite";

interface EventSendNewAstArgs {
  ast: any;
  id: string;
}

export function event_new_ast(
  server: ViteDevServer,
  data: EventSendNewAstArgs
) {
  server.ws.send("page_blanche:new_ast", data);
}
