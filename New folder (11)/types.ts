
export interface HeartBeat {
  id: string;
  timestamp: number;
  message?: string;
  senderId: string;
}

export interface UserSession {
  userId: string;
  partnerId?: string;
  roomCode: string;
}

export enum AppState {
  LANDING = 'LANDING',
  PAIRING = 'PAIRING',
  COUNTDOWN = 'COUNTDOWN',
  ACTIVE = 'ACTIVE'
}
