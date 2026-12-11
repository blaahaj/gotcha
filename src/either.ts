export type Left<T> = {
  readonly left: T;
};

export type Right<T> = {
  readonly right: T;
};

export type Either<R, L> = Left<L> | Right<R>;

export const left = <T>(value: T): Left<T> =>
  ({
    type: "either",
    tag: "left",
    left: value,
  }) as Left<T>;

export const right = <T>(value: T): Right<T> =>
  ({
    type: "either",
    tag: "right",
    right: value,
  }) as Right<T>;

const impl = <A, B>(x: Either<A, B>) =>
  x as Either<A, B> & {
    readonly type: "either";
    readonly tag: "left" | "right";
  };

export const isLeft = <R, L>(either: Either<R, L>): either is Left<L> =>
  impl(either).tag === "left";
export const isRight = <R, L>(either: Either<R, L>): either is Right<R> =>
  impl(either).tag === "right";

export const tryToEither = <T>(fn: () => T): Either<T, unknown> => {
  try {
    return right(fn());
  } catch (err) {
    return left(err);
  }
};

// promise.then(right, left)
// promise.then(...thenToEither)
export const thenToEither = [right, left<unknown>] as const;
