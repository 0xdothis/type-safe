import type { CleanConfig, CleanReadonly } from './clean';

export function readConfig<T>(config: T): CleanReadonly<T> {
  const result: Partial<CleanConfig<T>> = {};

  for (const key in config) {
    const value = config[key as keyof T];

    if (value !== null && value !== undefined) {
      result[key as keyof T] = value as CleanConfig<T>[keyof T];
    }
  }

  return result as CleanReadonly<T>;
}
