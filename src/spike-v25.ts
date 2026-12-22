/** Verification fixture. */

/**
 * A function.
 */
export function f25Record(a: { [key: string]: number }): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25RecordReal(a: Record<string, string>): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25New(): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25OptAdd(a: number, b?: number): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25ReqAdd(a: number, b: number): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Widen(a: number | undefined): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Narrow(a: number): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Ret(): string {
  return undefined as never;
}

/**
 * A function.
 * @deprecated use another
 */
export function f25Dep(): void {
  return undefined as never;
}

/**
 * A much longer description. It explains.
 */
export function f25Doc(): void {
  return undefined as never;
}

/** An interface. */
export interface I25 {
  /** A. */
  a: number;
  /** B. */
  b: number;
}

/** An interface with optional. */
export interface I25Opt {
  /** A. */
  a: number;
  /** B. */
  b?: number;
}

/** An interface with prop made required. */
export interface I25Req {
  /** A. */
  a: number;
}

/** An interface with prop made optional. */
export interface I25Optn {
  /** A. */
  a?: number;
}

/** An interface with readonly. */
export interface I25Ro {
  /** A. */
  readonly a: number;
}

/** An interface removed member. */
export interface I25Rm {
  /** A. */
  a: number;
}

/** An enum. */
export enum E25 {
  /** A. */
  A = 'a',
  /** B. */
  B = 'b',
}

/** An enum with removal. */
export enum E25Rm {
  /** A. */
  A = 'a',
}

/** A union. */
export type U25 = 'a' | 'b' | 'c';

/** A union shrunk. */
export type U25Rm = 'a';

/** A class. */
export class C25 {
  /** A method. */
  public m(): void {}
  /** B method. */
  private n(): void {}
}

/** A class with constructor. */
export class C25Ctor {
  /**
   * Creates it.
   * @param a - The a.
   * @param b - The b.
   */
  constructor(a: number, b: number) {}
}

/** A generic. */
export interface G25<T extends object> {
  /** V. */
  v: T;
}

/** A generic relaxed. */
export interface G25R<T> {
  /** V. */
  v: T;
}

/** A generic default. */
export interface G25D<T= string> {
  /** V. */
  v: T;
}

/** An abstract class. */
export abstract class A25 {}

/** A const. */
export const K25 = 2;

/** An async. */
export async function f25Async(): Promise<number> {
  return undefined as never;
}

/** A static. */
export class S25 {
  /** Does. */
  static go(): void {}
}

/** A type of any. */
export function f25Any(a: unknown): void {}

/** A tuple. */
export function f25Tuple(a: [number, number]): void {}

/** Array respelled. */
export function f25Arr(a: number[]): void {}

/** An extends. */
export interface X25Base {
  /** A. */
  a: number;
}
/** Extends. */
export interface X25 {
  /** B. */
  b: number;
}
