/** Marker with no members. */
export interface N23Empty {}

/** Base with only optional members. */
export interface N23OptBase {
  /** Optional. */
  extra?: number;
}

/** Interface with an inherited member. */
export interface B23Parent {
  /** Inherited. */
  inherited: string;
}


/** Class that gains a default for its type parameter. */
export class N23Defaulted<T = string> {
  /** Value. */
  v?: T;
}


/** Class whose type parameter constraint is loosened. */
export class N23Loose<T> {
  /** Value. */
  v?: T;
}


/** Interface whose method gains an optional parameter. */
export interface N23Method {
  /** Runs. */
  run(a: string, b?: number): void;
}


/** Interface whose property loses readonly. */
export interface N23Readonly {
  /** Id. */
  id: string;
}


/** Enum that gains a member. */
export enum N23Color {
  /** Red. */
  Red = 'red',
  /** Green. */
  Green = 'green',
}


/** Function that gains an overload. */
export function n23Overload(a: string): string;
/** Function that gains an overload. */
export function n23Overload(a: number): number;
export function n23Overload(a: string | number): string | number {
  return a;
}


export { n23Moved } from './api23-impl.js';


/** Interface that gains a base with only optional members. */
export interface N23GainsBase extends N23OptBase {
  /** Own. */
  own: string;
}


/**
 * Documented function, described at more length.
 *
 * @remarks Now with remarks.
 * @param a - The input.
 * @returns The input.
 * @example
 * ```ts
 * n23Doc('x');
 * ```
 */
export function n23Doc(a: string): string {
  return a;
}


/** Guard that becomes a type guard. */
export function n23Guard(x: unknown): x is string {
  return typeof x === 'string';
}


/** Function whose type parameter gains a default. */
export function n23Default<T>(x: T): T {
  return x;
}


/** Function whose object parameter gains an optional member. */
export function n23Widen(o: { a: number }): number {
  return o.a;
}


/** Class whose getter gains a setter. */
export class N23Accessor {
  private inner = 0;

  /** Value. */
  get value(): number {
    return this.inner;
  }
}


/** Class that gains a static method. */
export class N23Static {
  /** Stays. */
  stays(): number {
    return 1;
  }
}


/** Class whose constructor gains an optional parameter. */
export class N23Ctor {
  /**
   * Builds it.
   *
   * @param a - First.
   */
  constructor(public a: string) {}
}


/** Class whose private member is renamed. */
export class N23Private {
  private hidden = 1;

  /** Stays. */
  stays(): number {
    return this.hidden;
  }
}


/** Interface whose members are reordered. */
export interface N23Order {
  /** First. */
  first: string;
  /** Second. */
  second: number;
}

/** Class whose members are reordered. */
export class N23OrderClass {
  /** First. */
  first = 1;
  /** Second. */
  second = 2;
}


/** Class that gains an empty interface. */
export class N23Implements {
  /** Stays. */
  stays = 1;
}


/** Class that gains a protected member. */
export class N23Protected {
  /** Stays. */
  stays = 1;
}


/** Abstract class that gains a concrete method. */
export abstract class N23Abstract {
  /** Stays. */
  abstract stays(): number;
}


/** Function whose parameter gains a default value. */
export function n23DefaultValue(a: number): number {
  return a;
}


/** Class whose type parameter constraint is tightened. */
export class B23Tight<T> {
  /** Value. */
  v?: T;
}


/** Class that gains a required type parameter. */
export class B23GainsParam<A> {
  /** Value. */
  a?: A;
}


/** Interface whose property becomes readonly. */
export interface B23Readonly {
  /** Id. */
  id: string;
}


/** Enum whose member value changes. */
export enum B23Color {
  /** Red. */
  Red = 'red',
}


/** Interface that stops extending another. */
export interface B23Child extends B23Parent {
  /** Own. */
  own: number;
}


/** Class whose setter is removed. */
export class B23Setter {
  private inner = 0;

  /** Value. */
  get value(): number {
    return this.inner;
  }

  set value(v: number) {
    this.inner = v;
  }
}


/** Function whose object parameter gains a required member. */
export function b23Required(o: { a: number }): number {
  return o.a;
}


/** Function whose return type gains undefined. */
export function b23Return(): string {
  return 'x';
}


export { b23Dropped } from './api23-impl.js';


/** Function that loses an overload. */
export function b23Overload(a: string): string;
/** Function that loses an overload. */
export function b23Overload(a: number): number;
export function b23Overload(a: string | number): string | number {
  return a;
}


/** Function whose parameter union narrows. */
export function b23Union(a: 'x' | 'y' | 'z'): void {
  void a;
}


/** Abstract class that gains an abstract method. */
export abstract class B23Abstract {
  /** Stays. */
  abstract stays(): number;
}


/** Class whose static method becomes an instance method. */
export class B23StaticToInstance {
  /** Makes one. */
  static make(): number {
    return 1;
  }
}


/** Class whose type parameters swap places. */
export class B23Swap<A, B> {
  /** First. */
  a?: A;
  /** Second. */
  b?: B;
}


/** Guard that stops being a type guard. */
export function b23Guard(x: unknown): x is string {
  return typeof x === 'string';
}


/** Namespace that is new. */
export namespace N23Space {
  /** Member. */
  export function inside(): number {
    return 1;
  }
}
