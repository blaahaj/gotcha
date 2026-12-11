export type Some<T> = {
  readonly type: "@blaahaj/gotcha/Option";
  readonly tag: "some";
  readonly value: T;
};

export type None = {
  readonly type: "@blaahaj/gotcha/Option";
  readonly tag: "none";
};

export type Option<T> = None | Some<T>;

export const NONE: None = {
  type: "@blaahaj/gotcha/Option",
  tag: "none",
};

export const none = () => NONE;

export const some = <T>(value: T): Some<T> => ({
  type: "@blaahaj/gotcha/Option",
  tag: "some",
  value,
});

export const isNone = (thing: Option<unknown>): thing is None =>
  thing.tag === "none";

export const isSome = <T>(thing: Option<T>): thing is Some<T> =>
  thing.tag === "some";
