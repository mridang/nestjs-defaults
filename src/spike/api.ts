/**
 * @packageDocumentation Spike fixture that exercises every kind of public API change.
 */

/** Type parameter added. */
export interface GenAdd<T> {
  /** Value. */
  v: T;
}

/** Type parameter removed. */
export interface GenRemove<T, U> {
  /** Value. */
  v: T;
  /** Other. */
  u: U;
}

/** Constraint narrowed. */
export interface GenNarrow<T extends string> {
  /** Value. */
  v: T;
}

/** Constraint added. */
export interface GenConstraint<T> {
  /** Value. */
  v: T;
}

/** Default changed. */
export interface GenDefault<T = string> {
  /** Value. */
  v: T;
}

/** Union member removed. */
export type UnionRemove = "a" | "b" | "c";

/** Union member added. */
export type UnionAdd = "a" | "b";

/** Intersection member added. */
export type InterAdd = { a: string } & { b: string };

/** Intersection member removed. */
export type InterRemove = { a: string } & { b: string };

/** Object alias member type. */
export type ObjAlias = { a: string };

/** Alias target changed. */
export type AliasTarget = string;

/** Conditional alias. */
export type CondAlias<T> = T extends string ? "s" : "n";

/** Mapped alias. */
export type MappedAlias<T> = { [K in keyof T]: T[K] };

/** Const object value. */
export const MODES = { fast: "fast", slow: "slow" } as const;

/** Function generic constraint. */
export function genFn<T extends string>(x: T): T {
  return x;
}

/** Function generic param removed. */
export function genFnRemove<T, U>(x: T, y: U): T {
  void y;
  return x;
}

/** Base A. */
export class BaseA {
  /** A. */
  a = 1;
}

/** Base B. */
export class BaseB {
  /** B. */
  b = 1;
}

/** Parent changed. */
export class ParentChange extends BaseA {}

/** Marker. */
export interface MarkerI {
  /** M. */
  m: string;
}

/** Interface dropped. */
export class ImplDropped implements MarkerI {
  /** M. */
  m = "";
}

/** Parent iface. */
export interface ParentI {
  /** P. */
  p: string;
}

/** Child iface. */
export interface ChildI extends ParentI {
  /** C. */
  c: string;
}

/** Super. */
export class SuperC {
  /** S. */
  s = 1;
}

/** Extends removed. */
export class ExtendsRemoved extends SuperC {}

/** Enum value changed. */
export enum EnumValue {
  /** A. */
  A = 1,
  /** B. */
  B = 2,
}

/** Enum reordered. */
export enum EnumReorder {
  /** A. */
  A,
  /** B. */
  B,
}

/** Enum string value. */
export enum EnumString {
  /** A. */
  A = "a",
}

/** Const enum to enum. */
export const enum ConstToEnum {
  /** A. */
  A = 1,
}

/** Enum to const enum. */
export enum EnumToConst {
  /** A. */
  A = 1,
}

/** Enum member renamed. */
export enum EnumRename {
  /** Old. */
  OldName = 1,
}

/** Namespace member type. */
export namespace NsType {
  /** Value. */
  export const value: string = "";
}

/** Namespace function. */
export namespace NsFn {
  /** Fn. */
  export function run(a: string): void {
    void a;
  }
}

/** Property decorator. */
export function Prop(name: string): PropertyDecorator {
  void name;
  return () => undefined;
}

export { helper as reExportRenamed } from './other.js';

export { second as reExportSource } from './other.js';

/** Class made interface. */
export class ClassToInterface {
  /** A. */
  a = 1;
}

/** Moved symbol (top level). */
export function movedFn(): void {}

/** Visibility public to private. */
export class VisPrivate {
  /** Method. */
  run(): void {}
}

/** Visibility public to protected. */
export class VisProtected {
  /** Method. */
  run(): void {}
}

/** Property public to private. */
export class VisProp {
  /** Prop. */
  value = 1;
}

/** Static to instance. */
export class StaticToInstance {
  /** Method. */
  static run(): void {}
}

/** Instance to static. */
export class InstanceToStatic {
  /** Method. */
  run(): void {}
}

/** Readonly added. */
export class ReadonlyAdded {
  /** Prop. */
  value = 1;
}

/** Optional made required. */
export interface OptionalToRequired {
  /** Prop. */
  value?: string;
}

/** Property type changed. */
export interface PropType {
  /** Prop. */
  value: string;
}

/** Property type widened. */
export interface PropWiden {
  /** Prop. */
  value: string;
}

/** Concrete to abstract. */
export class ToAbstract {
  /** Prop. */
  value = 1;
}

/** Abstract member added. */
export abstract class AbstractAdded {
  /** Existing. */
  abstract one(): void;
}

/** Constant numeric value. */
export const NUM_VALUE = 1;

/** Constant string value. */
export const STR_VALUE = "a";

/** Required member added. */
export interface RequiredAdded {
  /** Existing. */
  a: string;
}

/** Constant type. */
export const CONST_TYPE: string = "x";

/** Static property type. */
export class StaticPropType {
  /** Prop. */
  static value: string = "";
}

/** Method made optional-property. */
export interface MethodToProp {
  /** Run. */
  run(): void;
}

/** Optional param to add. */
export function nbOptionalParam(a: string): void {
  void a;
}

/** Default param to add. */
export function nbDefaultParam(a: string): void {
  void a;
}

/** Old doc. */
export function nbDocOnly(): void {}

/** Param renamed. */
export function nbParamRename(oldName: string): void {
  void oldName;
}

/** Overload to add. */
export function nbOverloadAdd(a: string): string;
export function nbOverloadAdd(a: string): string {
  return a;
}

/** Optional member to add. */
export interface NbOptionalMember {
  /** Existing. */
  a: string;
}

/** Enum member to add. */
export enum NbEnumAdd {
  /** A. */
  A = 1,
}

/** To deprecate. */
export function nbDeprecate(): void {}

/** Readonly removed. */
export class NbReadonlyRemoved {
  /** Prop. */
  readonly value = 1;
}

/** Required param to optional. */
export function nbRequiredToOptional(a: string, b: number): void {
  void a;
  void b;
}

/** Abstract to concrete. */
export abstract class NbAbstractToConcrete {
  /** Method. */
  abstract run(): void;
}

/** Param widened. */
export function nbParamWiden(a: string): void {
  void a;
}

/** Method to add. */
export class NbMethodAdd {
  /** Existing. */
  a(): void {}
}

/** Generic default to add. */
export interface NbGenericDefault<T> {
  /** V. */
  v: T;
}

/** Optional property made optional-readonly. */
export interface NbOptionalProp {
  /** Existing. */
  a?: string;
}

/** Class with new optional ctor param. */
export class NbCtorOptional {
  /** Creates. */
  constructor(a: string) {
    void a;
  }
}

/** Return narrowed to subtype. */
export function nbReturnNarrow(): string | undefined {
  return "";
}

/** Removed function. */
export function removedFn(): void {}

/** Removed class. */
export class RemovedClass {
  /** A field. */
  public x = 1;
}

/** Removed interface. */
export interface RemovedInterface {
  /** A member. */
  a: string;
}

/** Removed type alias. */
export type RemovedType = string | number;

/** Removed enum. */
export enum RemovedEnum {
  /** One. */
  One,
  /** Two. */
  Two,
}

/** Removed const enum. */
export const enum RemovedConstEnum {
  /** One. */
  One = 1,
  /** Two. */
  Two = 2,
}

/** Removed namespace. */
export namespace RemovedNs {
  /** A member. */
  export const member = 1;
}

/** Removed constant. */
export const REMOVED_CONST = 1;

/** Host of a removed method. */
export class RemoveMethodHost {
  /** Stays. */
  keep(): void {}

  /** Removed method. */
  removedMethod(): void {}
}

/** Host of a removed property. */
export class RemovePropHost {
  /** Stays. */
  keep = 1;

  /** Removed property. */
  removedProp = 2;
}

/** Host of a removed static method. */
export class RemoveStaticHost {
  /** Stays. */
  static keep(): void {}

  /** Removed static method. */
  static removedStatic(): void {}
}

/** Host of a removed interface member. */
export interface RemoveMemberHost {
  /** Stays. */
  keep: string;
  /** Removed member. */
  removedMember: string;
}

/** Host of a removed enum member. */
export enum RemoveEnumMember {
  /** Stays. */
  Keep = 1,
  /** Removed. */
  Gone = 2,
}

export { helper as removedReExport } from './other.js';

/** Host namespace of a removed member. */
export namespace RemoveNsMember {
  /** Stays. */
  export const keep = 1;
  /** Removed. */
  export const gone = 2;
}

/** Host of a removed accessor. */
export class RemoveAccessorHost {
  /** Stays. */
  keep = 1;

  /** Removed accessor. */
  get removedAccessor(): number {
    return 1;
  }
}

/** Removed decorator. */
export function RemovedDecorator(): ClassDecorator {
  return () => undefined;
}

/** Host of a removed static property. */
export class RemoveStaticPropHost {
  /** Stays. */
  static keep = 1;

  /** Removed static property. */
  static gone = 2;
}

/** Host of a removed protected member. */
export class RemoveProtectedHost {
  /** Stays. */
  protected keep(): void {}

  /** Removed protected method. */
  protected gone(): void {}
}

/** Removed abstract class. */
export abstract class RemovedAbstract {
  /** Abstract member. */
  abstract run(): void;
}

/** Removed generic function. */
export function removedGeneric<T>(x: T): T {
  return x;
}

/** Removed class with a constructor. */
export class RemovedCtor {
  /** Creates it. */
  constructor(public readonly id: string) {}
}

/** Renamed function (old name). */
export function oldFnName(): void {}

/** Renamed class (old name). */
export class OldClassName {
  /** A field. */
  x = 1;
}

/** Param type changed. */
export function fnParamType(a: string): void {
  void a;
}

/** Required param added. */
export function fnAddParam(a: string): void {
  void a;
}

/** Param removed. */
export function fnRemoveParam(a: string, b: number): void {
  void a;
  void b;
}

/** Param order swapped. */
export function fnSwapParams(a: string, b: number): void {
  void a;
  void b;
}

/** Optional made required. */
export function fnOptionalToRequired(a: string, b?: number): void {
  void a;
  void b;
}

/** Default removed. */
export function fnDefaultRemoved(a: string, b = 1): void {
  void a;
  void b;
}

/** Rest parameter replaced. */
export function fnRest(...xs: number[]): void {
  void xs;
}

/** Return type changed. */
export function fnReturn(): string {
  return "";
}

/** Return type widened. */
export function fnReturnWiden(): string {
  return "";
}

/** Made async. */
export function fnAsync(): string {
  return "";
}

/** Made nullable. */
export function fnNullable(): string {
  return "";
}

/** Overload removed. */
export function fnOverload(a: string): string;
export function fnOverload(a: number): number;
export function fnOverload(a: string | number): string | number {
  return a;
}

/** Generator replaced by array. */
export function fnGenerator(): Generator<number> {
  return (function* () {
    yield 1;
  })();
}

/** Return type narrowed. */
export function fnReturnNarrow(): string | number {
  return 1;
}

/** Callback param type changed. */
export function fnCallback(cb: (a: string) => void): void {
  cb("");
}

/** Method param type. */
export class MethodParam {
  /** Takes a. */
  run(a: string): void {
    void a;
  }
}

/** Method param added. */
export class MethodAddParam {
  /** Takes a. */
  run(a: string): void {
    void a;
  }
}

/** Method return. */
export class MethodReturn {
  /** Returns. */
  run(): string {
    return "";
  }
}

/** Method async. */
export class MethodAsync {
  /** Runs. */
  run(): string {
    return "";
  }
}

/** Constructor param added. */
export class CtorAdd {
  /** Creates. */
  constructor(a: string) {
    void a;
  }
}

/** Constructor param type. */
export class CtorType {
  /** Creates. */
  constructor(a: string) {
    void a;
  }
}

/** Static method param. */
export class StaticParam {
  /** Takes a. */
  static run(a: string): void {
    void a;
  }
}

/** Interface method param. */
export interface IfaceParam {
  /** Takes a. */
  run(a: string): void;
}

/** Interface method return. */
export interface IfaceReturn {
  /** Returns. */
  run(): string;
}

/** Method renamed. */
export class MethodRename {
  /** Old name. */
  oldName(): void {}
}

/** Abstract method signature. */
export abstract class AbstractSig {
  /** Abstract. */
  abstract run(a: string): void;
}

/** Function type alias. */
export type HandlerFn = (a: string) => void;

/** Constructor overload removed. */
export class CtorOverload {
  /** Creates from string. */
  constructor(a: string);
  /** Creates from number. */
  constructor(a: number);
  constructor(a: string | number) {
    void a;
  }
}

/** Accessor type. */
export class AccessorType {
  /** Value. */
  get value(): string {
    return "";
  }
}

/** Decorator signature. */
export function Tagged(name: string): ClassDecorator {
  void name;
  return () => undefined;
}

/** Method generic param. */
export class MethodGeneric {
  /** Identity. */
  id<T>(x: T): T {
    return x;
  }
}

/** Index signature removed. */
export interface IdxRemove {
  /** Named. */
  a: number;
}

/** Index signature type. */
export interface IdxType {
  /** Index. */
  [key: string]: string;
}

/** Tuple alias. */
export type TupleAlias = [number, string];

/** Template literal alias. */
export type TemplateAlias = `${string}-b`;

/** Call signature. */
export interface CallSig {
  /** Call. */
  (a: number): void;
}

/** Construct signature. */
export interface CtorSig {
  /** Construct. */
  new (a: number): object;
}

/** Generic default removed. */
export interface GenDefaultRemoved<T> {
  /** V. */
  v: T;
}

/** Accessor to method. */
export class AccessorToMethod {
  /** Value. */
  value(): number {
    return 1;
  }
}

/** Default value changed. */
export function fnDefaultValue(a: string, b = 2): void {
  void a;
  void b;
}

/** Options object gains required property. */
export function fnOptions(opts: { a: string; b: number }): void {
  void opts;
}

/** Return made readonly array. */
export function fnReadonlyReturn(): readonly string[] {
  return [];
}

/** Property to getter-only. */
export class PropToGetter {
  /** Value. */
  get value(): number {
    return 1;
  }
}

/** Const type string to symbol. */
export const SYM_CONST: symbol = Symbol("s");

/** Interface to type alias. */
export type IfaceToAlias = {
  /** A. */
  a: string;
};

/** Constructor made private. */
export class CtorPrivate {
  /** Creates. */
  private constructor() {}
}

/** Function to const arrow. */
export function fnToConst(): void {}

/** Method to property arrow. */
export class MethodToArrow {
  /** Run. */
  run(): void {}
}

/** Required property becomes optional. */
export interface ReqToOpt {
  /** V. */
  v: string;
}

/** Nullable property made non-null. */
export interface NullToNonNull {
  /** V. */
  v: string | null;
}

/** Param nullable removed. */
export function fnParamNullable(a: string | null): void {
  void a;
}
