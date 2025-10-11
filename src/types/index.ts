export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface EmailSubscription {
  email: string;
  message: string;
  isSuccess: boolean;
}