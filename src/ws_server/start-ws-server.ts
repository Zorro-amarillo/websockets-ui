import { WebSocketServer } from 'ws';
import reg from '../handlers/personal/reg.js';

const startWsServer = (WS_PORT: number) => {
  const wsServer = new WebSocketServer({ port: WS_PORT });

  wsServer.on('connection', ws => {
    console.log(`Start WebSocket server on the ${WS_PORT} port!`);

    ws.on('message', data => {
      const message = JSON.parse(data.toString());
      const messageData =
        typeof message.data === 'string'
          ? JSON.parse(message.data)
          : message.data;

      console.log('<- Command:\n', message, '\n');

      if (message.type === 'reg') {
        reg(ws, messageData);
      }
    });
  });
};

export default startWsServer;
