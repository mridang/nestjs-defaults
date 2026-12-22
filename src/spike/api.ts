/**
 * @packageDocumentation Spike fixture that exercises every kind of public API change.
 */

/** Param union narrowed. */
export function paramUnionNarrow(a: string | number): void {
  void a;
}

/** Static readonly. */
export class StaticReadonlyAdd {
  /** Value. */
  static value = 1;
}

/** Generic base. */
export class GenBase<T> {
  /** V. */
  v?: T;
}

/** Extends with argument. */
export class ExtendsArg extends GenBase<string> {}

/** Pair. */
export interface Pair<A, B> {
  /** A. */
  a: A;
  /** B. */
  b: B;
}

/** Predicate. */
export function isText(a: unknown): a is string {
  return typeof a === "string";
}

/** Assertion. */
export function assertText(a: unknown): asserts a is string {
  if (typeof a !== "string") throw new Error("x");
}

/** Never returns. */
export function neverToVoid(): never {
  throw new Error("x");
}

/** Ctor param property. */
export class CtorParamProp {
  /** Creates. */
  constructor(public a: string) {}
}

/** Method constraint. */
export class MethodGenConstraint {
  /** Id. */
  id<T extends string | number>(a: T): T {
    return a;
  }
}

/** Method to property. */
export interface MethodToArrowProp {
  /** Run. */
  run(a: string): void;
}

/** Tuple return. */
export function readonlyTupleReturn(): [string, number] {
  return ["", 1];
}

/** Rest type. */
export function restType(...a: string[]): void {
  void a;
}

/** Inline options. */
export function inlineOptions(o: { mode: string }): void {
  void o;
}

/** Iterable. */
export class SymbolIter {
  /** Iterates. */
  *[Symbol.iterator](): Iterator<number> {
    yield 1;
  }
}

/** Ctor protected. */
export class CtorProtected {
  /** Creates. */
  constructor() {}
}

/** Source shape. */
export interface KeyShape {
  /** A. */
  a: string;
  /** B. */
  b: string;
}

/** Keys. */
export type KeyofAlias = keyof KeyShape;

/** Static async. */
export class StaticMethodAsync {
  /** Run. */
  static run(): string {
    return "";
  }
}

/** Const enum value. */
export const enum ConstEnumValue {
  /** A. */
  A = 1,
}

/** Setter removed. */
export class SetterRemoved {
  private v = 1;
  /** Value. */
  get value(): number {
    return this.v;
  }
  set value(n: number) {
    this.v = n;
  }
}

/** Arrow const. */
export const arrowConstType = (a: string): void => {
  void a;
};

/** Nested namespace. */
export namespace NsDeepType {
  /** Inner. */
  export namespace Inner {
    /** V. */
    export const v: string = "";
  }
}

/** Optional param type. */
export function optionalParamType(a?: string): void {
  void a;
}

/** Class default. */
export class ClassGenDefault<T = string> {
  /** V. */
  v?: T;
}

/** Abstract grows. */
export abstract class AbstractMethodAdd {
  /** One. */
  abstract one(): void;
}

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

/** Removed. */
export function qBrkRemoved(): void {}

/** Brk method. */
export class QBrkMethod {
  /** Keep. */
  keep(): void {}
  /** Gone. */
  gone(): void {}
}

/** Req param. */
export function qBrkReqParam(a: string): void {
  void a;
}

/** Param gone. */
export function qBrkParamGone(a: string, b: number): void {
  void a;
  void b;
}

/** Brk return. */
export function qBrkReturn(): string {
  return "";
}

/** Opt req. */
export interface QBrkOptReq {
  /** V. */
  v?: string;
}

/** Prop type. */
export interface QBrkPropType {
  /** V. */
  v: string;
}

/** Brk abstract. */
export class QBrkAbstract {
  /** Run. */
  run(): void {}
}

/** Brk enum. */
export enum QBrkEnum {
  /** One. */
  One = 1,
  /** Two. */
  Two = 2,
}

/** Iface req. */
export interface QBrkIfaceReq {
  /** A. */
  a: string;
}

/** Brk private. */
export class QBrkPriv {
  /** V. */
  v = 1;
}

/** Brk static. */
export class QBrkStatic {
  /** Keep. */
  static keep(): void {}
  /** Gone. */
  static gone(): void {}
}

/** Brk union. */
export type QBrkUnion = "a" | "b" | "c";

/** Brk constraint. */
export function qBrkConstraint<T>(a: T): T {
  return a;
}

/** Base. */
export class QBrkBase {
  /** Inherited. */
  inherited(): void {}
}

/** Child. */
export class QBrkParent extends QBrkBase {}

/** Opt to req. */
export function qBrkOptToReq(a?: string): void {
  void a;
}

/** Enum val. */
export enum QBrkEnumVal {
  /** A. */
  A = 1,
}

/** Brk const. */
export const Q_BRK_CONST: string = "a";

/** Brk getter. */
export class QBrkGetter {
  /** Value. */
  get value(): string {
    return "";
  }
}

/** Staticize. */
export class QBrkStaticize {
  /** Run. */
  run(): void {}
}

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

/** Private rename. */
export class PrivRename {
  private secret = 1;
  /** Public. */
  pub(): number {
    return this.secret;
  }
}

/** Body change. */
export function bodyChange(a: number): number {
  return a + 1;
}

/** Loosen protected. */
export class LoosenProt {
  /** Run. */
  protected run(): void {}
}

/** Loosen private. */
export class LoosenPriv {
  /** Run. */
  private run(): void {}
}

/** Alias gains defaulted type parameter. */
export type GenTypeParamDefault = { v: string };

/** Class gains defaulted type parameter. */
export class GenClassDefault {
  /** V. */
  v = 1;
}

/** Function gains defaulted type parameter. */
export function genFnDefault(a: string): string {
  return a;
}

/** Method return narrowed. */
export class MethodReturnNarrow {
  /** Run. */
  run(): string | number {
    return 1;
  }
}

/** Method param widened. */
export class MethodParamWiden {
  /** Run. */
  run(a: string): void {
    void a;
  }
}

/** Static added. */
export class StaticAdd {
  /** Existing. */
  static one(): void {}
}

/** Optional method added. */
export interface OptMethodAdd {
  /** Existing. */
  one(): void;
}

/** Rest added. */
export function restAdd(a: string): void {
  void a;
}

/** Type parameter renamed. */
export interface RenameTypeParam<T> {
  /** V. */
  v: T;
}

/** Union reordered. */
export type UnionReorder = string | number | boolean;

/** Array spelling. */
export function arrayForm(a: Array<string>): Array<number> {
  return a.map(Number);
}

/** Members reordered. */
export type ObjReorder = { a: string; b: number };

/** Literal union reordered. */
export type LiteralReorder = "a" | "b" | "c";

/** Interface reordered. */
export interface IfaceReorder {
  /** A. */
  a: string;
  /** B. */
  b: number;
}

/** Class reordered. */
export class ClassReorder {
  /** A. */
  a(): void {}
  /** B. */
  b(): void {}
}

/** Enum reordered. */
export enum EnumReorderExplicit {
  /** A. */
  A = 1,
  /** B. */
  B = 2,
}

/** Marker for added impl. */
export interface ImplMarker {
  /** M. */
  m: string;
}

/** Impl added. */
export class ImplAdded {
  /** M. */
  m = "";
}

/** Explicit public. */
export class ExplicitPublic {
  /** Run. */
  run(): void {}
}

/** Param readonly array. */
export function readonlyArrayParam(a: string[]): void {
  void a;
}

/** Getter added. */
export class GetterAdd {
  /** Existing. */
  one = 1;
}

/** Namespace member added. */
export namespace NsAdd {
  /** One. */
  export const one = 1;
}

/** Const object grows. */
export const ConstObjAdd = {
  /** A. */
  a: "a",
  /** B. */
  b: "b",
} as const;

/** Adds. @param a - first @returns sum */
export function jsdocParams(a: number): number {
  return a;
}

/** Callback type. */
export type FnTypeOptional = (a: string) => void;

/** String enum grows. */
export enum StrEnumAdd {
  /** A. */
  A = "a",
}

/** Ctor reorder. */
export class CtorReorder {
  /** V. */
  v: number;
  /** Creates. */
  constructor() {
    this.v = 1;
  }
}

/** Readonly removed. */
export class ReadonlyRemovedNum {
  /** Prop. */
  readonly value: number = 1;
}

/** Destructured. */
export function paramDestructure({ a }: { a: string }): string {
  return a;
}

/** Promise spelling. */
export function promiseSpelling(): Promise<string> {
  return Promise.resolve("");
}

/** Static reorder. */
export class StaticReorder {
  /** A. */
  static a = 1;
  /** B. */
  static b = 2;
}

/** Plain. */
export function extraDocTag(): void {}

/** Added function. */
export function qAddedFn(): void {}

/** Added class. */
export class QAddedClass {
  /** V. */
  v = 1;
}

/** Opt method. */
export class QOptMethod {
  /** Run. */
  run(): void {}
  /** Extra. */
  extra?(): void;
}

/** Opt prop. */
export interface QOptProp {
  /** A. */
  a: string;
  /** B. */
  b?: number;
}

/** Opt param. */
export function qOptParam(a: string, b?: number): string {
  void b;
  return a;
}

/** Overload add. */
export function qOverloadAdd(a: number): number;
/** Overload add. */
export function qOverloadAdd(a: string): string;
export function qOverloadAdd(a: string | number): string | number {
  return a;
}

/** Member order. */
export interface QMemberOrder {
  /** B. */
  b: string;
  /** A. */
  a: string;
}

/** Private type. */
export class QPrivType {
  private x: number = 0;
  /** Get. */
  get(): string {
    return String(this.x);
  }
}

/** Static add. */
export class QStaticAdd {
  /** Keep. */
  static keep(): void {}
  /** Extra. */
  static extra(): void {}
}

/** Param widen. */
export function qParamWiden(a: string | number): void {
  void a;
}

/** Infer return. */
export function qInferReturn(): string {
  return "a";
}

/** Readonly drop. */
export class QReadonlyDrop {
  /** V. */
  v: number = 1;
}

/** Marker. */
export interface QMarker {
  /** Run. */
  run(): void;
}

/** Impl add. */
export class QImplAdd implements QMarker {
  /** Run. */
  run(): void {}
}

/** Abstract concrete. */
export abstract class QAbstractConcrete {
  /** One. */
  abstract one(): void;
  /** Helper. */
  helper(): void {}
}

/** Ctor opt. */
export class QCtorOpt {
  /** Creates. */
  constructor(public a: string, public b?: number) {}
}

/** Namespace add. */
export namespace QNsAdd {
  /** V. */
  export const v = 1;
}

/** Getter add. */
export class QGetterAdd {
  /** Keep. */
  keep = 1;
  /** Extra. */
  get extra(): number {
    return 1;
  }
}

/** Parent. */
export interface QParentOpt {
  /** O. */
  o?: string;
}

/** Extends add. */
export interface QExtendsAdd extends QParentOpt {
  /** A. */
  a: string;
}

/**
 * Deprecation.
 *
 * @deprecated Use something else.
 */
export function qDeprecated(): void {}

/** Param rename. */
export function qParamRename(second: string): string {
  return second;
}

/** Priv to prot. */
export class QPrivToProt {
  protected run(): void {}
}

/** Added const. */
export const Q_ADDED_CONST = 1;

/** Param default. */
export function qParamDefault(a: string = ""): string {
  return a;
}

/** Alias add. */
export type QAliasAdd = string | number;

/** Enum doc. */
export enum QEnumDoc {
  /** First value. */
  One = 1,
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
  /** Index. */
  [key: string]: number;
}

/** Index signature type. */
export interface IdxType {
  /** Index. */
  [key: string]: number;
}

/** Tuple alias. */
export type TupleAlias = [string, number];

/** Template literal alias. */
export type TemplateAlias = `${string}-a`;

/** Call signature. */
export interface CallSig {
  /** Call. */
  (a: string): void;
}

/** Construct signature. */
export interface CtorSig {
  /** Construct. */
  new (a: string): object;
}

/** Generic default removed. */
export interface GenDefaultRemoved<T = string> {
  /** V. */
  v: T;
}

/** Accessor to method. */
export class AccessorToMethod {
  /** Value. */
  get value(): number {
    return 1;
  }
}

/** Default value changed. */
export function fnDefaultValue(a: string, b = 1): void {
  void a;
  void b;
}

/** Options object gains required property. */
export function fnOptions(opts: { a: string }): void {
  void opts;
}

/** Return made readonly array. */
export function fnReadonlyReturn(): string[] {
  return [];
}

/** Property to getter-only. */
export class PropToGetter {
  /** Value. */
  value: number = 1;
}

/** Const type string to symbol. */
export const SYM_CONST: string = "s";

/** Interface to type alias. */
export interface IfaceToAlias {
  /** A. */
  a: string;
}

/** Constructor made private. */
export class CtorPrivate {
  /** Creates. */
  constructor() {}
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
