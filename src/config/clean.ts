import type { RemoveNullable } from './types';

export type CleanConfig<T> = {
  [K in keyof T]: RemoveNullable<T[K]>;
};

export type CleanReadonly<T> = {
  readonly [K in keyof T]: CleanConfig<T>;
};
