import { httpServer } from './http_server/index.js';
import { HTTP_PORT, WS_PORT } from './core/constants.js';
import startWsServer from './ws_server/start-ws-server.js';

console.log(`Start static http server on the ${HTTP_PORT} port!`);
httpServer.listen(HTTP_PORT);

startWsServer(WS_PORT);
