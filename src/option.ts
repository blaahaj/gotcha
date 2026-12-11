export type Some<T> = {
  readonly value: T;
};

export type None = Record<string | number, never>;

export type Option<T> = None | Some<T>;

export const NONE = {
  type: "option",
  tag: "none",
} as never as None;

export const none = () => NONE;

export const some = <T>(value: T) =>
  ({
    type: "option",
    tag: "some",
    value,
  }) as Some<T>;

const impl = <T>(x: Option<T>) =>
  x as Option<T> & {
    readonly type: "option";
    readonly tag: "some" | "none";
  };

export const isNone = (thing: Option<unknown>): thing is None =>
  impl(thing).tag === "none";

export const isSome = <T>(thing: Option<T>): thing is Some<T> =>
  impl(thing).tag === "some";
