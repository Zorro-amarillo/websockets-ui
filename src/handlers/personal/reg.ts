import type { WebSocket } from 'ws';
import { users } from '../../data/users.js';
import createWsResponse from '../../ws_server/create-ws-response.js';
import { UserData } from '../../core/types.js';

const reg = (ws: WebSocket, messageData: UserData) => {
  const { name, password } = messageData;

  const isUser = users.has(name);
  let userIndex;

  if (!isUser) {
    userIndex = `${Date.now()}${Math.random().toString(36).slice(2, 5)}`;
    users.set(name, { password, index: userIndex });
  } else {
    userIndex = users.get(name).index;
  }

  const wsResponse = createWsResponse(
    {
      name,
      index: userIndex,
      error: isUser,
      errorText: isUser ? 'Player with this name already exists' : '',
    },
    'reg'
  );

  console.log('-> Result:\n', JSON.parse(wsResponse), '\n');
  ws.send(wsResponse);
};

export default reg;
