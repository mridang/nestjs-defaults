/** Verification fixture. */

/**
 * A function.
 */
export function f25Record(a: Record<string, number>): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25RecordReal(a: Record<string, number>): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Old(): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25OptAdd(a: number): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25ReqAdd(a: number): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Widen(a: number): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Narrow(a: number | undefined): void {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Ret(): number {
  return undefined as never;
}

/**
 * A function.
 */
export function f25Dep(): void {
  return undefined as never;
}

/**
 * Original.
 */
export function f25Doc(): void {
  return undefined as never;
}

/** An interface. */
export interface I25 {
  /** A. */
  a: number;
}

/** An interface with optional. */
export interface I25Opt {
  /** A. */
  a: number;
}

/** An interface with prop made required. */
export interface I25Req {
  /** A. */
  a?: number;
}

/** An interface with prop made optional. */
export interface I25Optn {
  /** A. */
  a: number;
}

/** An interface with readonly. */
export interface I25Ro {
  /** A. */
  a: number;
}

/** An interface removed member. */
export interface I25Rm {
  /** A. */
  a: number;
  /** B. */
  b: number;
}

/** An enum. */
export enum E25 {
  /** A. */
  A = 'a',
}

/** An enum with removal. */
export enum E25Rm {
  /** A. */
  A = 'a',
  /** B. */
  B = 'b',
}

/** A union. */
export type U25 = 'a' | 'b';

/** A union shrunk. */
export type U25Rm = 'a' | 'b';

/** A class. */
export class C25 {
  /** A method. */
  private m(): void {}
  /** B method. */
  public n(): void {}
}

/** A class with constructor. */
export class C25Ctor {
  /**
   * Creates it.
   * @param a - The a.
   */
  constructor(a: number) {}
}

/** A generic. */
export interface G25<T> {
  /** V. */
  v: T;
}

/** A generic relaxed. */
export interface G25R<T extends object> {
  /** V. */
  v: T;
}

/** A generic default. */
export interface G25D<T> {
  /** V. */
  v: T;
}

/** An abstract class. */
export class A25 {}

/** A const. */
export const K25 = 1;

/** An async. */
export function f25Async(): number {
  return undefined as never;
}

/** A static. */
export class S25 {
  /** Does. */
  go(): void {}
}

/** A type of any. */
export function f25Any(a: any): void {}

/** A tuple. */
export function f25Tuple(a: [number]): void {}

/** Array respelled. */
export function f25Arr(a: Array<number>): void {}

/** An extends. */
export interface X25Base {
  /** A. */
  a: number;
}
/** Extends. */
export interface X25 extends X25Base {
  /** B. */
  b: number;
}
