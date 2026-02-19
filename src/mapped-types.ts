interface User {
  name: string;
  age: number;
  isAdmin: boolean;
}

type MyReadOnly<T> = {
  readonly [K in keyof T]: T[K];
};

type Test = Array<Readonly<Partial<User>>>;

type ReadonlyAndPartialByKeys<T, K extends keyof T> = Readonly<Pick<T, K>> &
  Partial<Omit<T, K>>;

type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends Record<"string", any>
    ? DeepReadonly<T[K]>
    : T[K];
};

type DeepObjectPartial<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? T[K] extends Function
      ? T[K]
      : DeepObjectPartial<Partial<T[K]>>
    : T[K];
};

function task(val: unknown): val is string {
  return typeof val === "string";
}

