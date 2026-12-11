export type Left<T> = {
  readonly type: "@blaahaj/gotcha/Either";
  readonly tag: "left";
  readonly left: T;
};

export type Right<T> = {
  readonly type: "@blaahaj/gotcha/Either";
  readonly tag: "right";
  readonly right: T;
};

export type Either<R, L> = Left<L> | Right<R>;

export const left = <T>(value: T): Left<T> => ({
  type: "@blaahaj/gotcha/Either",
  tag: "left",
  left: value,
});

export const right = <T>(value: T): Right<T> => ({
  type: "@blaahaj/gotcha/Either",
  tag: "right",
  right: value,
});

export const isLeft = <R, L>(either: Either<R, L>): either is Left<L> =>
  either.tag === "left";
export const isRight = <R, L>(either: Either<R, L>): either is Right<R> =>
  either.tag === "right";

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
