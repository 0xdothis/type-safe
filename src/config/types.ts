export type AppConfig = {
  id: string;
  host?: string | null;
  username: string;
  password?: string;
};

export type RemoveNullable<T> = T extends null | undefined ? never : T;
