/// <reference types="node" />

declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV?: 'development' | 'production' | 'test';
    PORT?: string;
    LOG_LEVEL?: 'debug' | 'info' | 'error';
    DATABASE_URL?: string;
    [key: string]: string | undefined;
  }
}