import { toError } from "./throw.js";
import type { TypeGuard } from "./typeGuard.js";

export type ErrorResult<E extends Error = Error> = {
  readonly error: E;
};

export type OKResult<T> = {
  readonly value: T;
};

export type Result<T, E extends Error = Error> = ErrorResult<E> | OKResult<T>;

export const error = <E extends Error = Error>(value: E): ErrorResult<E> =>
  ({
    type: "result",
    tag: "error",
    error: value,
  }) as ErrorResult<E>;

export const ok = <T>(value: T): OKResult<T> =>
  ({
    type: "result",
    tag: "value",
    value,
  }) as OKResult<T>;

const impl = <T, E extends Error>(x: Result<T, E>) =>
  x as Result<T, E> & {
    readonly type: "result";
    readonly tag: "value" | "error";
  };

export const isError = <T, E extends Error = Error>(
  result: Result<T, E>,
): result is ErrorResult<E> => impl(result).tag === "error";
export const isOK = <T, E extends Error = Error>(
  result: Result<T, E>,
): result is OKResult<T> => impl(result).tag === "value";

export const isErrorWhich =
  <E extends Error = Error, N extends E = E>(typeGuard: TypeGuard<E, N>) =>
  <T>(result: Result<T, E>): result is ErrorResult<N> =>
    isError(result) && typeGuard(result.error);

export const tryToResult = <T>(fn: () => T): Result<T, Error> => {
  try {
    return ok(fn());
  } catch (err) {
    return error(toError(err));
  }
};

// promise.then(...thenToResult)
export const thenToResult = [
  ok,
  (err: unknown) => error(toError(err)),
] as const;
