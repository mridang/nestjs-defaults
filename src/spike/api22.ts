/** Overload host. */
export class W22Overload {
  /** Run. */
  run(a: string): string;
  /** Run number. */
  run(a: number): string;
  /** Run. */
  run(a: string | number): string {
    return String(a);
  }
}

/** Static host. */
export class W22StaticHost {
  /** One. */
  static one(): number {
    return 1;
  }
  /** Two. */
  static two(): number {
    return 2;
  }
}

/** Hooks. */
export interface W22Hooks {
  /** Start. */
  onStart(): void;
  /** Done callback. */
  onDone?: (code: number) => void;
}

/** Widen a number parameter. */
export function w22Widen(a: number | bigint): number {
  return Number(a);
}

/** Options alias. */
export type W22Opts = { a: string; b?: number };

/** Box. */
export class W22Box<T, U = T> {
  /** Value. */
  v?: T;
  /** Second. */
  u?: U;
}

/** Arrow. */
export const w22Arrow = (): number => 1;

/**
 * Doc host with more words.
 *
 * @since 2.0.0
 * @example
 * w22Doc();
 */
export function w22Doc(): void {}

/** Mode. */
export function w22Mode(m: 'a' | 'b' | 'c'): void {
  void m;
}

/** Loosen. */
export function w22Loosen<T extends string>(x: T): T {
  return x;
}

/** Original. */
export class W22Orig {
  /** Id. */
  id = 1;
}

/** Alias of the original. */
export { W22Orig as W22Alias };

/** Config. */
export interface W22Config {
  /** Name. */
  name: string;
  /** Nested. */
  nested: { x: number; y?: number };
}

/** Hash host. */
export class W22Hash {
  /** Value. */
  a = 1;
  #secret = 2;
  /** Reads the secret. */
  peek(): number {
    return this.#secret;
  }
}

/** Tuple param. */
export function w22Tuple(t: [string, number?]): void {
  void t;
}

/** Colors. */
export enum W22Colors {
  /** Red. */
  Red,
  Green,
}

/** Parent. */
export interface W22Parent {
  /** Id. */
  id: string;
  /** Tag. */
  tag?: string;
}

/** Kid. */
export interface W22Kid extends W22Parent {
  /** Name. */
  name: string;
}

/** Gone. */
export function w22Gone(): void {}

/** Methods. */
export class W22Methods {
  /** Alpha. */
  alpha(): void {}
  /** Beta. */
  beta(): void {}
}

/** Needs arg. */
export function w22NeedsArg(a: string): void {
  void a;
}

/** Ret. */
export function w22Ret(): number {
  return 1;
}

/** Prop. */
export interface W22Prop {
  /** Count. */
  count: number;
}

/** Optional. */
export interface W22Optional {
  /** Value. */
  value?: string;
}

/** Level. */
export enum W22Level {
  Low,
  Mid,
  High,
}

/** Ctor. */
export class W22Ctor {
  /** Creates. */
  constructor(a: string) {
    void a;
  }
}

/** Narrow. */
export function w22Narrow(a: string | number): void {
  void a;
}

/** Hidden. */
export class W22Hidden {
  /** Id. */
  id = 1;
}

/** Abstract. */
export abstract class W22Abstract {
  /** Base. */
  abstract base(): void;
}

/** Tuple alias. */
export type W22Tuple2 = [string, number];

/** Service. */
export interface W22Svc {
  /** Call. */
  call(a: string, b: number): void;
}

/** Static maker. */
export class W22Static {
  /** Make. */
  static make(): void {}
  /** Keep. */
  static keep(): void {}
}

/** Two generics. */
export class W22Two<A, B> {
  /** A. */
  a?: A;
  /** B. */
  b?: B;
}

/** Limit. */
export const W22_LIMIT = 10;

/** Dict. */
export interface W22Dict {
  [k: string]: string | number;
}

/** Overloads. */
export function w22Over(a: string): string;
export function w22Over(a: number): number;
export function w22Over(a: string | number): string | number {
  return a;
}

/** Shape. */
export type W22Shape = { a: string; b: number };

/** Brand new function. */
export function w22NewFn(): void {}

/** Brand new class. */
export class W22NewClass {
  /** Id. */
  id = 1;
}

/** Brand new interface. */
export interface W22NewInterface {
  /** Id. */
  id: string;
}

/** Brand new type. */
export type W22NewType = string | number;

/** Brand new constant. */
export const W22_NEW = 'n';

/** Brand new enum. */
export enum W22NewEnum {
  One,
  Two,
}
