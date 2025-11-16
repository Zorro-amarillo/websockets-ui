export interface MsgData {
  name: string;
  index: number | string;
  error: boolean;
  errorText: string;
}

export interface UserData {
  name: string;
  password: string;
}
