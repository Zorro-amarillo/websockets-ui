import { MsgData } from '../core/types.js';

const createWsResponse = (messageData: MsgData, messageType: string) => {
  return JSON.stringify({
    type: messageType,
    data: JSON.stringify(messageData),
    id: 0,
  });
};

export default createWsResponse;
