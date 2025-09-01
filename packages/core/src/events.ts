export function loadEvents(webSocketServer: any, core) {
  const events = {
    'page_blanche:addChildren': async (data) => {
      console.log('page_blanche:addChildren');
    },
    'page_blanche:removeChildren': async (data) => {
      console.log('page_blanche:removeChildren');
    },
    'page_blanche:setAttribut': async (data) => {
      console.log('page_blanche:setAttribut');
    },
    'page_blanche:removeAttribut': async (data) => {
      console.log('page_blanche:removeAttribut');
    },
  };

  Object.entries(events).forEach(([eventName, fn]) =>
    webSocketServer.on(eventName, fn),
  );
}
