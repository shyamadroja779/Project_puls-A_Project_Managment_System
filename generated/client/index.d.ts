
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model ProjectType
 * 
 */
export type ProjectType = $Result.DefaultSelection<Prisma.$ProjectTypePayload>
/**
 * Model Staff
 * 
 */
export type Staff = $Result.DefaultSelection<Prisma.$StaffPayload>
/**
 * Model Student
 * 
 */
export type Student = $Result.DefaultSelection<Prisma.$StudentPayload>
/**
 * Model Admin
 * 
 */
export type Admin = $Result.DefaultSelection<Prisma.$AdminPayload>
/**
 * Model ProjectGroup
 * 
 */
export type ProjectGroup = $Result.DefaultSelection<Prisma.$ProjectGroupPayload>
/**
 * Model ProjectGroupMember
 * 
 */
export type ProjectGroupMember = $Result.DefaultSelection<Prisma.$ProjectGroupMemberPayload>
/**
 * Model ProjectMeeting
 * 
 */
export type ProjectMeeting = $Result.DefaultSelection<Prisma.$ProjectMeetingPayload>
/**
 * Model ProjectMeetingAttendance
 * 
 */
export type ProjectMeetingAttendance = $Result.DefaultSelection<Prisma.$ProjectMeetingAttendancePayload>
/**
 * Model ProjectResource
 * 
 */
export type ProjectResource = $Result.DefaultSelection<Prisma.$ProjectResourcePayload>
/**
 * Model ProjectSuggestion
 * 
 */
export type ProjectSuggestion = $Result.DefaultSelection<Prisma.$ProjectSuggestionPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more ProjectTypes
 * const projectTypes = await prisma.projectType.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more ProjectTypes
   * const projectTypes = await prisma.projectType.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.projectType`: Exposes CRUD operations for the **ProjectType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectTypes
    * const projectTypes = await prisma.projectType.findMany()
    * ```
    */
  get projectType(): Prisma.ProjectTypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.staff`: Exposes CRUD operations for the **Staff** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Staff
    * const staff = await prisma.staff.findMany()
    * ```
    */
  get staff(): Prisma.StaffDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.student`: Exposes CRUD operations for the **Student** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Students
    * const students = await prisma.student.findMany()
    * ```
    */
  get student(): Prisma.StudentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.admin`: Exposes CRUD operations for the **Admin** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Admins
    * const admins = await prisma.admin.findMany()
    * ```
    */
  get admin(): Prisma.AdminDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectGroup`: Exposes CRUD operations for the **ProjectGroup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectGroups
    * const projectGroups = await prisma.projectGroup.findMany()
    * ```
    */
  get projectGroup(): Prisma.ProjectGroupDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectGroupMember`: Exposes CRUD operations for the **ProjectGroupMember** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectGroupMembers
    * const projectGroupMembers = await prisma.projectGroupMember.findMany()
    * ```
    */
  get projectGroupMember(): Prisma.ProjectGroupMemberDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectMeeting`: Exposes CRUD operations for the **ProjectMeeting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectMeetings
    * const projectMeetings = await prisma.projectMeeting.findMany()
    * ```
    */
  get projectMeeting(): Prisma.ProjectMeetingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectMeetingAttendance`: Exposes CRUD operations for the **ProjectMeetingAttendance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectMeetingAttendances
    * const projectMeetingAttendances = await prisma.projectMeetingAttendance.findMany()
    * ```
    */
  get projectMeetingAttendance(): Prisma.ProjectMeetingAttendanceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectResource`: Exposes CRUD operations for the **ProjectResource** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectResources
    * const projectResources = await prisma.projectResource.findMany()
    * ```
    */
  get projectResource(): Prisma.ProjectResourceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.projectSuggestion`: Exposes CRUD operations for the **ProjectSuggestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProjectSuggestions
    * const projectSuggestions = await prisma.projectSuggestion.findMany()
    * ```
    */
  get projectSuggestion(): Prisma.ProjectSuggestionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.2.0
   * Query Engine version: 0c8ef2ce45c83248ab3df073180d5eda9e8be7a3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    ProjectType: 'ProjectType',
    Staff: 'Staff',
    Student: 'Student',
    Admin: 'Admin',
    ProjectGroup: 'ProjectGroup',
    ProjectGroupMember: 'ProjectGroupMember',
    ProjectMeeting: 'ProjectMeeting',
    ProjectMeetingAttendance: 'ProjectMeetingAttendance',
    ProjectResource: 'ProjectResource',
    ProjectSuggestion: 'ProjectSuggestion'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "projectType" | "staff" | "student" | "admin" | "projectGroup" | "projectGroupMember" | "projectMeeting" | "projectMeetingAttendance" | "projectResource" | "projectSuggestion"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ProjectType: {
        payload: Prisma.$ProjectTypePayload<ExtArgs>
        fields: Prisma.ProjectTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>
          }
          findFirst: {
            args: Prisma.ProjectTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>
          }
          findMany: {
            args: Prisma.ProjectTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>[]
          }
          create: {
            args: Prisma.ProjectTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>
          }
          createMany: {
            args: Prisma.ProjectTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>[]
          }
          delete: {
            args: Prisma.ProjectTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>
          }
          update: {
            args: Prisma.ProjectTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>
          }
          deleteMany: {
            args: Prisma.ProjectTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectTypeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>[]
          }
          upsert: {
            args: Prisma.ProjectTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectTypePayload>
          }
          aggregate: {
            args: Prisma.ProjectTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectType>
          }
          groupBy: {
            args: Prisma.ProjectTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectTypeCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectTypeCountAggregateOutputType> | number
          }
        }
      }
      Staff: {
        payload: Prisma.$StaffPayload<ExtArgs>
        fields: Prisma.StaffFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StaffFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StaffFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>
          }
          findFirst: {
            args: Prisma.StaffFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StaffFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>
          }
          findMany: {
            args: Prisma.StaffFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>[]
          }
          create: {
            args: Prisma.StaffCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>
          }
          createMany: {
            args: Prisma.StaffCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StaffCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>[]
          }
          delete: {
            args: Prisma.StaffDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>
          }
          update: {
            args: Prisma.StaffUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>
          }
          deleteMany: {
            args: Prisma.StaffDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StaffUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StaffUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>[]
          }
          upsert: {
            args: Prisma.StaffUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StaffPayload>
          }
          aggregate: {
            args: Prisma.StaffAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStaff>
          }
          groupBy: {
            args: Prisma.StaffGroupByArgs<ExtArgs>
            result: $Utils.Optional<StaffGroupByOutputType>[]
          }
          count: {
            args: Prisma.StaffCountArgs<ExtArgs>
            result: $Utils.Optional<StaffCountAggregateOutputType> | number
          }
        }
      }
      Student: {
        payload: Prisma.$StudentPayload<ExtArgs>
        fields: Prisma.StudentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findFirst: {
            args: Prisma.StudentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findMany: {
            args: Prisma.StudentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          create: {
            args: Prisma.StudentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          createMany: {
            args: Prisma.StudentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          delete: {
            args: Prisma.StudentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          update: {
            args: Prisma.StudentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          deleteMany: {
            args: Prisma.StudentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          upsert: {
            args: Prisma.StudentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          aggregate: {
            args: Prisma.StudentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudent>
          }
          groupBy: {
            args: Prisma.StudentGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentCountArgs<ExtArgs>
            result: $Utils.Optional<StudentCountAggregateOutputType> | number
          }
        }
      }
      Admin: {
        payload: Prisma.$AdminPayload<ExtArgs>
        fields: Prisma.AdminFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findFirst: {
            args: Prisma.AdminFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findMany: {
            args: Prisma.AdminFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          create: {
            args: Prisma.AdminCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          createMany: {
            args: Prisma.AdminCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdminCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          delete: {
            args: Prisma.AdminDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          update: {
            args: Prisma.AdminUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          deleteMany: {
            args: Prisma.AdminDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdminUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          upsert: {
            args: Prisma.AdminUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          aggregate: {
            args: Prisma.AdminAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmin>
          }
          groupBy: {
            args: Prisma.AdminGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminCountArgs<ExtArgs>
            result: $Utils.Optional<AdminCountAggregateOutputType> | number
          }
        }
      }
      ProjectGroup: {
        payload: Prisma.$ProjectGroupPayload<ExtArgs>
        fields: Prisma.ProjectGroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectGroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectGroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>
          }
          findFirst: {
            args: Prisma.ProjectGroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectGroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>
          }
          findMany: {
            args: Prisma.ProjectGroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>[]
          }
          create: {
            args: Prisma.ProjectGroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>
          }
          createMany: {
            args: Prisma.ProjectGroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectGroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>[]
          }
          delete: {
            args: Prisma.ProjectGroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>
          }
          update: {
            args: Prisma.ProjectGroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>
          }
          deleteMany: {
            args: Prisma.ProjectGroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectGroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectGroupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>[]
          }
          upsert: {
            args: Prisma.ProjectGroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupPayload>
          }
          aggregate: {
            args: Prisma.ProjectGroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectGroup>
          }
          groupBy: {
            args: Prisma.ProjectGroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectGroupCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupCountAggregateOutputType> | number
          }
        }
      }
      ProjectGroupMember: {
        payload: Prisma.$ProjectGroupMemberPayload<ExtArgs>
        fields: Prisma.ProjectGroupMemberFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectGroupMemberFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectGroupMemberFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>
          }
          findFirst: {
            args: Prisma.ProjectGroupMemberFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectGroupMemberFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>
          }
          findMany: {
            args: Prisma.ProjectGroupMemberFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>[]
          }
          create: {
            args: Prisma.ProjectGroupMemberCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>
          }
          createMany: {
            args: Prisma.ProjectGroupMemberCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectGroupMemberCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>[]
          }
          delete: {
            args: Prisma.ProjectGroupMemberDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>
          }
          update: {
            args: Prisma.ProjectGroupMemberUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>
          }
          deleteMany: {
            args: Prisma.ProjectGroupMemberDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectGroupMemberUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectGroupMemberUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>[]
          }
          upsert: {
            args: Prisma.ProjectGroupMemberUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectGroupMemberPayload>
          }
          aggregate: {
            args: Prisma.ProjectGroupMemberAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectGroupMember>
          }
          groupBy: {
            args: Prisma.ProjectGroupMemberGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupMemberGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectGroupMemberCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupMemberCountAggregateOutputType> | number
          }
        }
      }
      ProjectMeeting: {
        payload: Prisma.$ProjectMeetingPayload<ExtArgs>
        fields: Prisma.ProjectMeetingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectMeetingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectMeetingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>
          }
          findFirst: {
            args: Prisma.ProjectMeetingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectMeetingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>
          }
          findMany: {
            args: Prisma.ProjectMeetingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>[]
          }
          create: {
            args: Prisma.ProjectMeetingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>
          }
          createMany: {
            args: Prisma.ProjectMeetingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectMeetingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>[]
          }
          delete: {
            args: Prisma.ProjectMeetingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>
          }
          update: {
            args: Prisma.ProjectMeetingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>
          }
          deleteMany: {
            args: Prisma.ProjectMeetingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectMeetingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectMeetingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>[]
          }
          upsert: {
            args: Prisma.ProjectMeetingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingPayload>
          }
          aggregate: {
            args: Prisma.ProjectMeetingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectMeeting>
          }
          groupBy: {
            args: Prisma.ProjectMeetingGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectMeetingGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectMeetingCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectMeetingCountAggregateOutputType> | number
          }
        }
      }
      ProjectMeetingAttendance: {
        payload: Prisma.$ProjectMeetingAttendancePayload<ExtArgs>
        fields: Prisma.ProjectMeetingAttendanceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectMeetingAttendanceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectMeetingAttendanceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>
          }
          findFirst: {
            args: Prisma.ProjectMeetingAttendanceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectMeetingAttendanceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>
          }
          findMany: {
            args: Prisma.ProjectMeetingAttendanceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>[]
          }
          create: {
            args: Prisma.ProjectMeetingAttendanceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>
          }
          createMany: {
            args: Prisma.ProjectMeetingAttendanceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectMeetingAttendanceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>[]
          }
          delete: {
            args: Prisma.ProjectMeetingAttendanceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>
          }
          update: {
            args: Prisma.ProjectMeetingAttendanceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>
          }
          deleteMany: {
            args: Prisma.ProjectMeetingAttendanceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectMeetingAttendanceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectMeetingAttendanceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>[]
          }
          upsert: {
            args: Prisma.ProjectMeetingAttendanceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectMeetingAttendancePayload>
          }
          aggregate: {
            args: Prisma.ProjectMeetingAttendanceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectMeetingAttendance>
          }
          groupBy: {
            args: Prisma.ProjectMeetingAttendanceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectMeetingAttendanceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectMeetingAttendanceCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectMeetingAttendanceCountAggregateOutputType> | number
          }
        }
      }
      ProjectResource: {
        payload: Prisma.$ProjectResourcePayload<ExtArgs>
        fields: Prisma.ProjectResourceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectResourceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectResourceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>
          }
          findFirst: {
            args: Prisma.ProjectResourceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectResourceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>
          }
          findMany: {
            args: Prisma.ProjectResourceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>[]
          }
          create: {
            args: Prisma.ProjectResourceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>
          }
          createMany: {
            args: Prisma.ProjectResourceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectResourceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>[]
          }
          delete: {
            args: Prisma.ProjectResourceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>
          }
          update: {
            args: Prisma.ProjectResourceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>
          }
          deleteMany: {
            args: Prisma.ProjectResourceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectResourceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectResourceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>[]
          }
          upsert: {
            args: Prisma.ProjectResourceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectResourcePayload>
          }
          aggregate: {
            args: Prisma.ProjectResourceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectResource>
          }
          groupBy: {
            args: Prisma.ProjectResourceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectResourceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectResourceCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectResourceCountAggregateOutputType> | number
          }
        }
      }
      ProjectSuggestion: {
        payload: Prisma.$ProjectSuggestionPayload<ExtArgs>
        fields: Prisma.ProjectSuggestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectSuggestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectSuggestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>
          }
          findFirst: {
            args: Prisma.ProjectSuggestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectSuggestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>
          }
          findMany: {
            args: Prisma.ProjectSuggestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>[]
          }
          create: {
            args: Prisma.ProjectSuggestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>
          }
          createMany: {
            args: Prisma.ProjectSuggestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectSuggestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>[]
          }
          delete: {
            args: Prisma.ProjectSuggestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>
          }
          update: {
            args: Prisma.ProjectSuggestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>
          }
          deleteMany: {
            args: Prisma.ProjectSuggestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectSuggestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectSuggestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>[]
          }
          upsert: {
            args: Prisma.ProjectSuggestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectSuggestionPayload>
          }
          aggregate: {
            args: Prisma.ProjectSuggestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProjectSuggestion>
          }
          groupBy: {
            args: Prisma.ProjectSuggestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectSuggestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectSuggestionCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectSuggestionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    projectType?: ProjectTypeOmit
    staff?: StaffOmit
    student?: StudentOmit
    admin?: AdminOmit
    projectGroup?: ProjectGroupOmit
    projectGroupMember?: ProjectGroupMemberOmit
    projectMeeting?: ProjectMeetingOmit
    projectMeetingAttendance?: ProjectMeetingAttendanceOmit
    projectResource?: ProjectResourceOmit
    projectSuggestion?: ProjectSuggestionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ProjectTypeCountOutputType
   */

  export type ProjectTypeCountOutputType = {
    ProjectGroups: number
  }

  export type ProjectTypeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroups?: boolean | ProjectTypeCountOutputTypeCountProjectGroupsArgs
  }

  // Custom InputTypes
  /**
   * ProjectTypeCountOutputType without action
   */
  export type ProjectTypeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectTypeCountOutputType
     */
    select?: ProjectTypeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectTypeCountOutputType without action
   */
  export type ProjectTypeCountOutputTypeCountProjectGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupWhereInput
  }


  /**
   * Count Type StaffCountOutputType
   */

  export type StaffCountOutputType = {
    ConvenerGroups: number
    ExpertGroups: number
    GuideGroups: number
    GuideMeetings: number
    Suggestions: number
  }

  export type StaffCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ConvenerGroups?: boolean | StaffCountOutputTypeCountConvenerGroupsArgs
    ExpertGroups?: boolean | StaffCountOutputTypeCountExpertGroupsArgs
    GuideGroups?: boolean | StaffCountOutputTypeCountGuideGroupsArgs
    GuideMeetings?: boolean | StaffCountOutputTypeCountGuideMeetingsArgs
    Suggestions?: boolean | StaffCountOutputTypeCountSuggestionsArgs
  }

  // Custom InputTypes
  /**
   * StaffCountOutputType without action
   */
  export type StaffCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StaffCountOutputType
     */
    select?: StaffCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StaffCountOutputType without action
   */
  export type StaffCountOutputTypeCountConvenerGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupWhereInput
  }

  /**
   * StaffCountOutputType without action
   */
  export type StaffCountOutputTypeCountExpertGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupWhereInput
  }

  /**
   * StaffCountOutputType without action
   */
  export type StaffCountOutputTypeCountGuideGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupWhereInput
  }

  /**
   * StaffCountOutputType without action
   */
  export type StaffCountOutputTypeCountGuideMeetingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectMeetingWhereInput
  }

  /**
   * StaffCountOutputType without action
   */
  export type StaffCountOutputTypeCountSuggestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectSuggestionWhereInput
  }


  /**
   * Count Type StudentCountOutputType
   */

  export type StudentCountOutputType = {
    GroupMemberships: number
    Attendances: number
  }

  export type StudentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GroupMemberships?: boolean | StudentCountOutputTypeCountGroupMembershipsArgs
    Attendances?: boolean | StudentCountOutputTypeCountAttendancesArgs
  }

  // Custom InputTypes
  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentCountOutputType
     */
    select?: StudentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountGroupMembershipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupMemberWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountAttendancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectMeetingAttendanceWhereInput
  }


  /**
   * Count Type ProjectGroupCountOutputType
   */

  export type ProjectGroupCountOutputType = {
    Members: number
    Meetings: number
    Resources: number
    Suggestions: number
  }

  export type ProjectGroupCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Members?: boolean | ProjectGroupCountOutputTypeCountMembersArgs
    Meetings?: boolean | ProjectGroupCountOutputTypeCountMeetingsArgs
    Resources?: boolean | ProjectGroupCountOutputTypeCountResourcesArgs
    Suggestions?: boolean | ProjectGroupCountOutputTypeCountSuggestionsArgs
  }

  // Custom InputTypes
  /**
   * ProjectGroupCountOutputType without action
   */
  export type ProjectGroupCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupCountOutputType
     */
    select?: ProjectGroupCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectGroupCountOutputType without action
   */
  export type ProjectGroupCountOutputTypeCountMembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupMemberWhereInput
  }

  /**
   * ProjectGroupCountOutputType without action
   */
  export type ProjectGroupCountOutputTypeCountMeetingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectMeetingWhereInput
  }

  /**
   * ProjectGroupCountOutputType without action
   */
  export type ProjectGroupCountOutputTypeCountResourcesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectResourceWhereInput
  }

  /**
   * ProjectGroupCountOutputType without action
   */
  export type ProjectGroupCountOutputTypeCountSuggestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectSuggestionWhereInput
  }


  /**
   * Count Type ProjectMeetingCountOutputType
   */

  export type ProjectMeetingCountOutputType = {
    Attendances: number
  }

  export type ProjectMeetingCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Attendances?: boolean | ProjectMeetingCountOutputTypeCountAttendancesArgs
  }

  // Custom InputTypes
  /**
   * ProjectMeetingCountOutputType without action
   */
  export type ProjectMeetingCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingCountOutputType
     */
    select?: ProjectMeetingCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectMeetingCountOutputType without action
   */
  export type ProjectMeetingCountOutputTypeCountAttendancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectMeetingAttendanceWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ProjectType
   */

  export type AggregateProjectType = {
    _count: ProjectTypeCountAggregateOutputType | null
    _avg: ProjectTypeAvgAggregateOutputType | null
    _sum: ProjectTypeSumAggregateOutputType | null
    _min: ProjectTypeMinAggregateOutputType | null
    _max: ProjectTypeMaxAggregateOutputType | null
  }

  export type ProjectTypeAvgAggregateOutputType = {
    ProjectTypeId: number | null
  }

  export type ProjectTypeSumAggregateOutputType = {
    ProjectTypeId: number | null
  }

  export type ProjectTypeMinAggregateOutputType = {
    ProjectTypeId: number | null
    Name: string | null
    Description: string | null
    CreatedAt: Date | null
    UpdatedAt: Date | null
    isActive: boolean | null
  }

  export type ProjectTypeMaxAggregateOutputType = {
    ProjectTypeId: number | null
    Name: string | null
    Description: string | null
    CreatedAt: Date | null
    UpdatedAt: Date | null
    isActive: boolean | null
  }

  export type ProjectTypeCountAggregateOutputType = {
    ProjectTypeId: number
    Name: number
    Description: number
    CreatedAt: number
    UpdatedAt: number
    isActive: number
    _all: number
  }


  export type ProjectTypeAvgAggregateInputType = {
    ProjectTypeId?: true
  }

  export type ProjectTypeSumAggregateInputType = {
    ProjectTypeId?: true
  }

  export type ProjectTypeMinAggregateInputType = {
    ProjectTypeId?: true
    Name?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
  }

  export type ProjectTypeMaxAggregateInputType = {
    ProjectTypeId?: true
    Name?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
  }

  export type ProjectTypeCountAggregateInputType = {
    ProjectTypeId?: true
    Name?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
    _all?: true
  }

  export type ProjectTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectType to aggregate.
     */
    where?: ProjectTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTypes to fetch.
     */
    orderBy?: ProjectTypeOrderByWithRelationInput | ProjectTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectTypes
    **/
    _count?: true | ProjectTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectTypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectTypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectTypeMaxAggregateInputType
  }

  export type GetProjectTypeAggregateType<T extends ProjectTypeAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectType[P]>
      : GetScalarType<T[P], AggregateProjectType[P]>
  }




  export type ProjectTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectTypeWhereInput
    orderBy?: ProjectTypeOrderByWithAggregationInput | ProjectTypeOrderByWithAggregationInput[]
    by: ProjectTypeScalarFieldEnum[] | ProjectTypeScalarFieldEnum
    having?: ProjectTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectTypeCountAggregateInputType | true
    _avg?: ProjectTypeAvgAggregateInputType
    _sum?: ProjectTypeSumAggregateInputType
    _min?: ProjectTypeMinAggregateInputType
    _max?: ProjectTypeMaxAggregateInputType
  }

  export type ProjectTypeGroupByOutputType = {
    ProjectTypeId: number
    Name: string
    Description: string | null
    CreatedAt: Date
    UpdatedAt: Date
    isActive: boolean
    _count: ProjectTypeCountAggregateOutputType | null
    _avg: ProjectTypeAvgAggregateOutputType | null
    _sum: ProjectTypeSumAggregateOutputType | null
    _min: ProjectTypeMinAggregateOutputType | null
    _max: ProjectTypeMaxAggregateOutputType | null
  }

  type GetProjectTypeGroupByPayload<T extends ProjectTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectTypeGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectTypeGroupByOutputType[P]>
        }
      >
    >


  export type ProjectTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectTypeId?: boolean
    Name?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
    ProjectGroups?: boolean | ProjectType$ProjectGroupsArgs<ExtArgs>
    _count?: boolean | ProjectTypeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectType"]>

  export type ProjectTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectTypeId?: boolean
    Name?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["projectType"]>

  export type ProjectTypeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectTypeId?: boolean
    Name?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["projectType"]>

  export type ProjectTypeSelectScalar = {
    ProjectTypeId?: boolean
    Name?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }

  export type ProjectTypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ProjectTypeId" | "Name" | "Description" | "CreatedAt" | "UpdatedAt" | "isActive", ExtArgs["result"]["projectType"]>
  export type ProjectTypeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroups?: boolean | ProjectType$ProjectGroupsArgs<ExtArgs>
    _count?: boolean | ProjectTypeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjectTypeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProjectTypeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProjectTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectType"
    objects: {
      ProjectGroups: Prisma.$ProjectGroupPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      ProjectTypeId: number
      Name: string
      Description: string | null
      CreatedAt: Date
      UpdatedAt: Date
      isActive: boolean
    }, ExtArgs["result"]["projectType"]>
    composites: {}
  }

  type ProjectTypeGetPayload<S extends boolean | null | undefined | ProjectTypeDefaultArgs> = $Result.GetResult<Prisma.$ProjectTypePayload, S>

  type ProjectTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectTypeCountAggregateInputType | true
    }

  export interface ProjectTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectType'], meta: { name: 'ProjectType' } }
    /**
     * Find zero or one ProjectType that matches the filter.
     * @param {ProjectTypeFindUniqueArgs} args - Arguments to find a ProjectType
     * @example
     * // Get one ProjectType
     * const projectType = await prisma.projectType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectTypeFindUniqueArgs>(args: SelectSubset<T, ProjectTypeFindUniqueArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectType that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectTypeFindUniqueOrThrowArgs} args - Arguments to find a ProjectType
     * @example
     * // Get one ProjectType
     * const projectType = await prisma.projectType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeFindFirstArgs} args - Arguments to find a ProjectType
     * @example
     * // Get one ProjectType
     * const projectType = await prisma.projectType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectTypeFindFirstArgs>(args?: SelectSubset<T, ProjectTypeFindFirstArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeFindFirstOrThrowArgs} args - Arguments to find a ProjectType
     * @example
     * // Get one ProjectType
     * const projectType = await prisma.projectType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectTypes
     * const projectTypes = await prisma.projectType.findMany()
     * 
     * // Get first 10 ProjectTypes
     * const projectTypes = await prisma.projectType.findMany({ take: 10 })
     * 
     * // Only select the `ProjectTypeId`
     * const projectTypeWithProjectTypeIdOnly = await prisma.projectType.findMany({ select: { ProjectTypeId: true } })
     * 
     */
    findMany<T extends ProjectTypeFindManyArgs>(args?: SelectSubset<T, ProjectTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectType.
     * @param {ProjectTypeCreateArgs} args - Arguments to create a ProjectType.
     * @example
     * // Create one ProjectType
     * const ProjectType = await prisma.projectType.create({
     *   data: {
     *     // ... data to create a ProjectType
     *   }
     * })
     * 
     */
    create<T extends ProjectTypeCreateArgs>(args: SelectSubset<T, ProjectTypeCreateArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectTypes.
     * @param {ProjectTypeCreateManyArgs} args - Arguments to create many ProjectTypes.
     * @example
     * // Create many ProjectTypes
     * const projectType = await prisma.projectType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectTypeCreateManyArgs>(args?: SelectSubset<T, ProjectTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectTypes and returns the data saved in the database.
     * @param {ProjectTypeCreateManyAndReturnArgs} args - Arguments to create many ProjectTypes.
     * @example
     * // Create many ProjectTypes
     * const projectType = await prisma.projectType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectTypes and only return the `ProjectTypeId`
     * const projectTypeWithProjectTypeIdOnly = await prisma.projectType.createManyAndReturn({
     *   select: { ProjectTypeId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectType.
     * @param {ProjectTypeDeleteArgs} args - Arguments to delete one ProjectType.
     * @example
     * // Delete one ProjectType
     * const ProjectType = await prisma.projectType.delete({
     *   where: {
     *     // ... filter to delete one ProjectType
     *   }
     * })
     * 
     */
    delete<T extends ProjectTypeDeleteArgs>(args: SelectSubset<T, ProjectTypeDeleteArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectType.
     * @param {ProjectTypeUpdateArgs} args - Arguments to update one ProjectType.
     * @example
     * // Update one ProjectType
     * const projectType = await prisma.projectType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectTypeUpdateArgs>(args: SelectSubset<T, ProjectTypeUpdateArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectTypes.
     * @param {ProjectTypeDeleteManyArgs} args - Arguments to filter ProjectTypes to delete.
     * @example
     * // Delete a few ProjectTypes
     * const { count } = await prisma.projectType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectTypeDeleteManyArgs>(args?: SelectSubset<T, ProjectTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectTypes
     * const projectType = await prisma.projectType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectTypeUpdateManyArgs>(args: SelectSubset<T, ProjectTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectTypes and returns the data updated in the database.
     * @param {ProjectTypeUpdateManyAndReturnArgs} args - Arguments to update many ProjectTypes.
     * @example
     * // Update many ProjectTypes
     * const projectType = await prisma.projectType.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectTypes and only return the `ProjectTypeId`
     * const projectTypeWithProjectTypeIdOnly = await prisma.projectType.updateManyAndReturn({
     *   select: { ProjectTypeId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectTypeUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectType.
     * @param {ProjectTypeUpsertArgs} args - Arguments to update or create a ProjectType.
     * @example
     * // Update or create a ProjectType
     * const projectType = await prisma.projectType.upsert({
     *   create: {
     *     // ... data to create a ProjectType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectType we want to update
     *   }
     * })
     */
    upsert<T extends ProjectTypeUpsertArgs>(args: SelectSubset<T, ProjectTypeUpsertArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeCountArgs} args - Arguments to filter ProjectTypes to count.
     * @example
     * // Count the number of ProjectTypes
     * const count = await prisma.projectType.count({
     *   where: {
     *     // ... the filter for the ProjectTypes we want to count
     *   }
     * })
    **/
    count<T extends ProjectTypeCountArgs>(
      args?: Subset<T, ProjectTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectTypeAggregateArgs>(args: Subset<T, ProjectTypeAggregateArgs>): Prisma.PrismaPromise<GetProjectTypeAggregateType<T>>

    /**
     * Group by ProjectType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectTypeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectTypeGroupByArgs['orderBy'] }
        : { orderBy?: ProjectTypeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectType model
   */
  readonly fields: ProjectTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ProjectGroups<T extends ProjectType$ProjectGroupsArgs<ExtArgs> = {}>(args?: Subset<T, ProjectType$ProjectGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectType model
   */
  interface ProjectTypeFieldRefs {
    readonly ProjectTypeId: FieldRef<"ProjectType", 'Int'>
    readonly Name: FieldRef<"ProjectType", 'String'>
    readonly Description: FieldRef<"ProjectType", 'String'>
    readonly CreatedAt: FieldRef<"ProjectType", 'DateTime'>
    readonly UpdatedAt: FieldRef<"ProjectType", 'DateTime'>
    readonly isActive: FieldRef<"ProjectType", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * ProjectType findUnique
   */
  export type ProjectTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * Filter, which ProjectType to fetch.
     */
    where: ProjectTypeWhereUniqueInput
  }

  /**
   * ProjectType findUniqueOrThrow
   */
  export type ProjectTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * Filter, which ProjectType to fetch.
     */
    where: ProjectTypeWhereUniqueInput
  }

  /**
   * ProjectType findFirst
   */
  export type ProjectTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * Filter, which ProjectType to fetch.
     */
    where?: ProjectTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTypes to fetch.
     */
    orderBy?: ProjectTypeOrderByWithRelationInput | ProjectTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectTypes.
     */
    cursor?: ProjectTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectTypes.
     */
    distinct?: ProjectTypeScalarFieldEnum | ProjectTypeScalarFieldEnum[]
  }

  /**
   * ProjectType findFirstOrThrow
   */
  export type ProjectTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * Filter, which ProjectType to fetch.
     */
    where?: ProjectTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTypes to fetch.
     */
    orderBy?: ProjectTypeOrderByWithRelationInput | ProjectTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectTypes.
     */
    cursor?: ProjectTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectTypes.
     */
    distinct?: ProjectTypeScalarFieldEnum | ProjectTypeScalarFieldEnum[]
  }

  /**
   * ProjectType findMany
   */
  export type ProjectTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * Filter, which ProjectTypes to fetch.
     */
    where?: ProjectTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectTypes to fetch.
     */
    orderBy?: ProjectTypeOrderByWithRelationInput | ProjectTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectTypes.
     */
    cursor?: ProjectTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectTypes.
     */
    skip?: number
    distinct?: ProjectTypeScalarFieldEnum | ProjectTypeScalarFieldEnum[]
  }

  /**
   * ProjectType create
   */
  export type ProjectTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectType.
     */
    data: XOR<ProjectTypeCreateInput, ProjectTypeUncheckedCreateInput>
  }

  /**
   * ProjectType createMany
   */
  export type ProjectTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectTypes.
     */
    data: ProjectTypeCreateManyInput | ProjectTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectType createManyAndReturn
   */
  export type ProjectTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectTypes.
     */
    data: ProjectTypeCreateManyInput | ProjectTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectType update
   */
  export type ProjectTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectType.
     */
    data: XOR<ProjectTypeUpdateInput, ProjectTypeUncheckedUpdateInput>
    /**
     * Choose, which ProjectType to update.
     */
    where: ProjectTypeWhereUniqueInput
  }

  /**
   * ProjectType updateMany
   */
  export type ProjectTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectTypes.
     */
    data: XOR<ProjectTypeUpdateManyMutationInput, ProjectTypeUncheckedUpdateManyInput>
    /**
     * Filter which ProjectTypes to update
     */
    where?: ProjectTypeWhereInput
    /**
     * Limit how many ProjectTypes to update.
     */
    limit?: number
  }

  /**
   * ProjectType updateManyAndReturn
   */
  export type ProjectTypeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * The data used to update ProjectTypes.
     */
    data: XOR<ProjectTypeUpdateManyMutationInput, ProjectTypeUncheckedUpdateManyInput>
    /**
     * Filter which ProjectTypes to update
     */
    where?: ProjectTypeWhereInput
    /**
     * Limit how many ProjectTypes to update.
     */
    limit?: number
  }

  /**
   * ProjectType upsert
   */
  export type ProjectTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectType to update in case it exists.
     */
    where: ProjectTypeWhereUniqueInput
    /**
     * In case the ProjectType found by the `where` argument doesn't exist, create a new ProjectType with this data.
     */
    create: XOR<ProjectTypeCreateInput, ProjectTypeUncheckedCreateInput>
    /**
     * In case the ProjectType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectTypeUpdateInput, ProjectTypeUncheckedUpdateInput>
  }

  /**
   * ProjectType delete
   */
  export type ProjectTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
    /**
     * Filter which ProjectType to delete.
     */
    where: ProjectTypeWhereUniqueInput
  }

  /**
   * ProjectType deleteMany
   */
  export type ProjectTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectTypes to delete
     */
    where?: ProjectTypeWhereInput
    /**
     * Limit how many ProjectTypes to delete.
     */
    limit?: number
  }

  /**
   * ProjectType.ProjectGroups
   */
  export type ProjectType$ProjectGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    where?: ProjectGroupWhereInput
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    cursor?: ProjectGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * ProjectType without action
   */
  export type ProjectTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectType
     */
    select?: ProjectTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectType
     */
    omit?: ProjectTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectTypeInclude<ExtArgs> | null
  }


  /**
   * Model Staff
   */

  export type AggregateStaff = {
    _count: StaffCountAggregateOutputType | null
    _avg: StaffAvgAggregateOutputType | null
    _sum: StaffSumAggregateOutputType | null
    _min: StaffMinAggregateOutputType | null
    _max: StaffMaxAggregateOutputType | null
  }

  export type StaffAvgAggregateOutputType = {
    StaffId: number | null
  }

  export type StaffSumAggregateOutputType = {
    StaffId: number | null
  }

  export type StaffMinAggregateOutputType = {
    StaffId: number | null
    StaffName: string | null
    Email: string | null
    Phone: string | null
    Password: string | null
    Role: string | null
    Description: string | null
    CreatedAt: Date | null
    UpdatedAt: Date | null
    isActive: boolean | null
  }

  export type StaffMaxAggregateOutputType = {
    StaffId: number | null
    StaffName: string | null
    Email: string | null
    Phone: string | null
    Password: string | null
    Role: string | null
    Description: string | null
    CreatedAt: Date | null
    UpdatedAt: Date | null
    isActive: boolean | null
  }

  export type StaffCountAggregateOutputType = {
    StaffId: number
    StaffName: number
    Email: number
    Phone: number
    Password: number
    Role: number
    Description: number
    CreatedAt: number
    UpdatedAt: number
    isActive: number
    _all: number
  }


  export type StaffAvgAggregateInputType = {
    StaffId?: true
  }

  export type StaffSumAggregateInputType = {
    StaffId?: true
  }

  export type StaffMinAggregateInputType = {
    StaffId?: true
    StaffName?: true
    Email?: true
    Phone?: true
    Password?: true
    Role?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
  }

  export type StaffMaxAggregateInputType = {
    StaffId?: true
    StaffName?: true
    Email?: true
    Phone?: true
    Password?: true
    Role?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
  }

  export type StaffCountAggregateInputType = {
    StaffId?: true
    StaffName?: true
    Email?: true
    Phone?: true
    Password?: true
    Role?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
    _all?: true
  }

  export type StaffAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Staff to aggregate.
     */
    where?: StaffWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Staff to fetch.
     */
    orderBy?: StaffOrderByWithRelationInput | StaffOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StaffWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Staff from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Staff.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Staff
    **/
    _count?: true | StaffCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StaffAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StaffSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StaffMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StaffMaxAggregateInputType
  }

  export type GetStaffAggregateType<T extends StaffAggregateArgs> = {
        [P in keyof T & keyof AggregateStaff]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStaff[P]>
      : GetScalarType<T[P], AggregateStaff[P]>
  }




  export type StaffGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StaffWhereInput
    orderBy?: StaffOrderByWithAggregationInput | StaffOrderByWithAggregationInput[]
    by: StaffScalarFieldEnum[] | StaffScalarFieldEnum
    having?: StaffScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StaffCountAggregateInputType | true
    _avg?: StaffAvgAggregateInputType
    _sum?: StaffSumAggregateInputType
    _min?: StaffMinAggregateInputType
    _max?: StaffMaxAggregateInputType
  }

  export type StaffGroupByOutputType = {
    StaffId: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description: string | null
    CreatedAt: Date
    UpdatedAt: Date
    isActive: boolean
    _count: StaffCountAggregateOutputType | null
    _avg: StaffAvgAggregateOutputType | null
    _sum: StaffSumAggregateOutputType | null
    _min: StaffMinAggregateOutputType | null
    _max: StaffMaxAggregateOutputType | null
  }

  type GetStaffGroupByPayload<T extends StaffGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StaffGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StaffGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StaffGroupByOutputType[P]>
            : GetScalarType<T[P], StaffGroupByOutputType[P]>
        }
      >
    >


  export type StaffSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    StaffId?: boolean
    StaffName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Role?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
    ConvenerGroups?: boolean | Staff$ConvenerGroupsArgs<ExtArgs>
    ExpertGroups?: boolean | Staff$ExpertGroupsArgs<ExtArgs>
    GuideGroups?: boolean | Staff$GuideGroupsArgs<ExtArgs>
    GuideMeetings?: boolean | Staff$GuideMeetingsArgs<ExtArgs>
    Suggestions?: boolean | Staff$SuggestionsArgs<ExtArgs>
    _count?: boolean | StaffCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["staff"]>

  export type StaffSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    StaffId?: boolean
    StaffName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Role?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["staff"]>

  export type StaffSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    StaffId?: boolean
    StaffName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Role?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["staff"]>

  export type StaffSelectScalar = {
    StaffId?: boolean
    StaffName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Role?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }

  export type StaffOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"StaffId" | "StaffName" | "Email" | "Phone" | "Password" | "Role" | "Description" | "CreatedAt" | "UpdatedAt" | "isActive", ExtArgs["result"]["staff"]>
  export type StaffInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ConvenerGroups?: boolean | Staff$ConvenerGroupsArgs<ExtArgs>
    ExpertGroups?: boolean | Staff$ExpertGroupsArgs<ExtArgs>
    GuideGroups?: boolean | Staff$GuideGroupsArgs<ExtArgs>
    GuideMeetings?: boolean | Staff$GuideMeetingsArgs<ExtArgs>
    Suggestions?: boolean | Staff$SuggestionsArgs<ExtArgs>
    _count?: boolean | StaffCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StaffIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type StaffIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $StaffPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Staff"
    objects: {
      ConvenerGroups: Prisma.$ProjectGroupPayload<ExtArgs>[]
      ExpertGroups: Prisma.$ProjectGroupPayload<ExtArgs>[]
      GuideGroups: Prisma.$ProjectGroupPayload<ExtArgs>[]
      GuideMeetings: Prisma.$ProjectMeetingPayload<ExtArgs>[]
      Suggestions: Prisma.$ProjectSuggestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      StaffId: number
      StaffName: string
      Email: string
      Phone: string
      Password: string
      Role: string
      Description: string | null
      CreatedAt: Date
      UpdatedAt: Date
      isActive: boolean
    }, ExtArgs["result"]["staff"]>
    composites: {}
  }

  type StaffGetPayload<S extends boolean | null | undefined | StaffDefaultArgs> = $Result.GetResult<Prisma.$StaffPayload, S>

  type StaffCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StaffFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StaffCountAggregateInputType | true
    }

  export interface StaffDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Staff'], meta: { name: 'Staff' } }
    /**
     * Find zero or one Staff that matches the filter.
     * @param {StaffFindUniqueArgs} args - Arguments to find a Staff
     * @example
     * // Get one Staff
     * const staff = await prisma.staff.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StaffFindUniqueArgs>(args: SelectSubset<T, StaffFindUniqueArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Staff that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StaffFindUniqueOrThrowArgs} args - Arguments to find a Staff
     * @example
     * // Get one Staff
     * const staff = await prisma.staff.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StaffFindUniqueOrThrowArgs>(args: SelectSubset<T, StaffFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Staff that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffFindFirstArgs} args - Arguments to find a Staff
     * @example
     * // Get one Staff
     * const staff = await prisma.staff.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StaffFindFirstArgs>(args?: SelectSubset<T, StaffFindFirstArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Staff that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffFindFirstOrThrowArgs} args - Arguments to find a Staff
     * @example
     * // Get one Staff
     * const staff = await prisma.staff.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StaffFindFirstOrThrowArgs>(args?: SelectSubset<T, StaffFindFirstOrThrowArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Staff that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Staff
     * const staff = await prisma.staff.findMany()
     * 
     * // Get first 10 Staff
     * const staff = await prisma.staff.findMany({ take: 10 })
     * 
     * // Only select the `StaffId`
     * const staffWithStaffIdOnly = await prisma.staff.findMany({ select: { StaffId: true } })
     * 
     */
    findMany<T extends StaffFindManyArgs>(args?: SelectSubset<T, StaffFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Staff.
     * @param {StaffCreateArgs} args - Arguments to create a Staff.
     * @example
     * // Create one Staff
     * const Staff = await prisma.staff.create({
     *   data: {
     *     // ... data to create a Staff
     *   }
     * })
     * 
     */
    create<T extends StaffCreateArgs>(args: SelectSubset<T, StaffCreateArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Staff.
     * @param {StaffCreateManyArgs} args - Arguments to create many Staff.
     * @example
     * // Create many Staff
     * const staff = await prisma.staff.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StaffCreateManyArgs>(args?: SelectSubset<T, StaffCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Staff and returns the data saved in the database.
     * @param {StaffCreateManyAndReturnArgs} args - Arguments to create many Staff.
     * @example
     * // Create many Staff
     * const staff = await prisma.staff.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Staff and only return the `StaffId`
     * const staffWithStaffIdOnly = await prisma.staff.createManyAndReturn({
     *   select: { StaffId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StaffCreateManyAndReturnArgs>(args?: SelectSubset<T, StaffCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Staff.
     * @param {StaffDeleteArgs} args - Arguments to delete one Staff.
     * @example
     * // Delete one Staff
     * const Staff = await prisma.staff.delete({
     *   where: {
     *     // ... filter to delete one Staff
     *   }
     * })
     * 
     */
    delete<T extends StaffDeleteArgs>(args: SelectSubset<T, StaffDeleteArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Staff.
     * @param {StaffUpdateArgs} args - Arguments to update one Staff.
     * @example
     * // Update one Staff
     * const staff = await prisma.staff.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StaffUpdateArgs>(args: SelectSubset<T, StaffUpdateArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Staff.
     * @param {StaffDeleteManyArgs} args - Arguments to filter Staff to delete.
     * @example
     * // Delete a few Staff
     * const { count } = await prisma.staff.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StaffDeleteManyArgs>(args?: SelectSubset<T, StaffDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Staff.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Staff
     * const staff = await prisma.staff.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StaffUpdateManyArgs>(args: SelectSubset<T, StaffUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Staff and returns the data updated in the database.
     * @param {StaffUpdateManyAndReturnArgs} args - Arguments to update many Staff.
     * @example
     * // Update many Staff
     * const staff = await prisma.staff.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Staff and only return the `StaffId`
     * const staffWithStaffIdOnly = await prisma.staff.updateManyAndReturn({
     *   select: { StaffId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StaffUpdateManyAndReturnArgs>(args: SelectSubset<T, StaffUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Staff.
     * @param {StaffUpsertArgs} args - Arguments to update or create a Staff.
     * @example
     * // Update or create a Staff
     * const staff = await prisma.staff.upsert({
     *   create: {
     *     // ... data to create a Staff
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Staff we want to update
     *   }
     * })
     */
    upsert<T extends StaffUpsertArgs>(args: SelectSubset<T, StaffUpsertArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Staff.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffCountArgs} args - Arguments to filter Staff to count.
     * @example
     * // Count the number of Staff
     * const count = await prisma.staff.count({
     *   where: {
     *     // ... the filter for the Staff we want to count
     *   }
     * })
    **/
    count<T extends StaffCountArgs>(
      args?: Subset<T, StaffCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StaffCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Staff.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StaffAggregateArgs>(args: Subset<T, StaffAggregateArgs>): Prisma.PrismaPromise<GetStaffAggregateType<T>>

    /**
     * Group by Staff.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StaffGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StaffGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StaffGroupByArgs['orderBy'] }
        : { orderBy?: StaffGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StaffGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStaffGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Staff model
   */
  readonly fields: StaffFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Staff.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StaffClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ConvenerGroups<T extends Staff$ConvenerGroupsArgs<ExtArgs> = {}>(args?: Subset<T, Staff$ConvenerGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ExpertGroups<T extends Staff$ExpertGroupsArgs<ExtArgs> = {}>(args?: Subset<T, Staff$ExpertGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    GuideGroups<T extends Staff$GuideGroupsArgs<ExtArgs> = {}>(args?: Subset<T, Staff$GuideGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    GuideMeetings<T extends Staff$GuideMeetingsArgs<ExtArgs> = {}>(args?: Subset<T, Staff$GuideMeetingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Suggestions<T extends Staff$SuggestionsArgs<ExtArgs> = {}>(args?: Subset<T, Staff$SuggestionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Staff model
   */
  interface StaffFieldRefs {
    readonly StaffId: FieldRef<"Staff", 'Int'>
    readonly StaffName: FieldRef<"Staff", 'String'>
    readonly Email: FieldRef<"Staff", 'String'>
    readonly Phone: FieldRef<"Staff", 'String'>
    readonly Password: FieldRef<"Staff", 'String'>
    readonly Role: FieldRef<"Staff", 'String'>
    readonly Description: FieldRef<"Staff", 'String'>
    readonly CreatedAt: FieldRef<"Staff", 'DateTime'>
    readonly UpdatedAt: FieldRef<"Staff", 'DateTime'>
    readonly isActive: FieldRef<"Staff", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Staff findUnique
   */
  export type StaffFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * Filter, which Staff to fetch.
     */
    where: StaffWhereUniqueInput
  }

  /**
   * Staff findUniqueOrThrow
   */
  export type StaffFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * Filter, which Staff to fetch.
     */
    where: StaffWhereUniqueInput
  }

  /**
   * Staff findFirst
   */
  export type StaffFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * Filter, which Staff to fetch.
     */
    where?: StaffWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Staff to fetch.
     */
    orderBy?: StaffOrderByWithRelationInput | StaffOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Staff.
     */
    cursor?: StaffWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Staff from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Staff.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Staff.
     */
    distinct?: StaffScalarFieldEnum | StaffScalarFieldEnum[]
  }

  /**
   * Staff findFirstOrThrow
   */
  export type StaffFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * Filter, which Staff to fetch.
     */
    where?: StaffWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Staff to fetch.
     */
    orderBy?: StaffOrderByWithRelationInput | StaffOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Staff.
     */
    cursor?: StaffWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Staff from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Staff.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Staff.
     */
    distinct?: StaffScalarFieldEnum | StaffScalarFieldEnum[]
  }

  /**
   * Staff findMany
   */
  export type StaffFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * Filter, which Staff to fetch.
     */
    where?: StaffWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Staff to fetch.
     */
    orderBy?: StaffOrderByWithRelationInput | StaffOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Staff.
     */
    cursor?: StaffWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Staff from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Staff.
     */
    skip?: number
    distinct?: StaffScalarFieldEnum | StaffScalarFieldEnum[]
  }

  /**
   * Staff create
   */
  export type StaffCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * The data needed to create a Staff.
     */
    data: XOR<StaffCreateInput, StaffUncheckedCreateInput>
  }

  /**
   * Staff createMany
   */
  export type StaffCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Staff.
     */
    data: StaffCreateManyInput | StaffCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Staff createManyAndReturn
   */
  export type StaffCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * The data used to create many Staff.
     */
    data: StaffCreateManyInput | StaffCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Staff update
   */
  export type StaffUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * The data needed to update a Staff.
     */
    data: XOR<StaffUpdateInput, StaffUncheckedUpdateInput>
    /**
     * Choose, which Staff to update.
     */
    where: StaffWhereUniqueInput
  }

  /**
   * Staff updateMany
   */
  export type StaffUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Staff.
     */
    data: XOR<StaffUpdateManyMutationInput, StaffUncheckedUpdateManyInput>
    /**
     * Filter which Staff to update
     */
    where?: StaffWhereInput
    /**
     * Limit how many Staff to update.
     */
    limit?: number
  }

  /**
   * Staff updateManyAndReturn
   */
  export type StaffUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * The data used to update Staff.
     */
    data: XOR<StaffUpdateManyMutationInput, StaffUncheckedUpdateManyInput>
    /**
     * Filter which Staff to update
     */
    where?: StaffWhereInput
    /**
     * Limit how many Staff to update.
     */
    limit?: number
  }

  /**
   * Staff upsert
   */
  export type StaffUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * The filter to search for the Staff to update in case it exists.
     */
    where: StaffWhereUniqueInput
    /**
     * In case the Staff found by the `where` argument doesn't exist, create a new Staff with this data.
     */
    create: XOR<StaffCreateInput, StaffUncheckedCreateInput>
    /**
     * In case the Staff was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StaffUpdateInput, StaffUncheckedUpdateInput>
  }

  /**
   * Staff delete
   */
  export type StaffDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    /**
     * Filter which Staff to delete.
     */
    where: StaffWhereUniqueInput
  }

  /**
   * Staff deleteMany
   */
  export type StaffDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Staff to delete
     */
    where?: StaffWhereInput
    /**
     * Limit how many Staff to delete.
     */
    limit?: number
  }

  /**
   * Staff.ConvenerGroups
   */
  export type Staff$ConvenerGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    where?: ProjectGroupWhereInput
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    cursor?: ProjectGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * Staff.ExpertGroups
   */
  export type Staff$ExpertGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    where?: ProjectGroupWhereInput
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    cursor?: ProjectGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * Staff.GuideGroups
   */
  export type Staff$GuideGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    where?: ProjectGroupWhereInput
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    cursor?: ProjectGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * Staff.GuideMeetings
   */
  export type Staff$GuideMeetingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    where?: ProjectMeetingWhereInput
    orderBy?: ProjectMeetingOrderByWithRelationInput | ProjectMeetingOrderByWithRelationInput[]
    cursor?: ProjectMeetingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectMeetingScalarFieldEnum | ProjectMeetingScalarFieldEnum[]
  }

  /**
   * Staff.Suggestions
   */
  export type Staff$SuggestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    where?: ProjectSuggestionWhereInput
    orderBy?: ProjectSuggestionOrderByWithRelationInput | ProjectSuggestionOrderByWithRelationInput[]
    cursor?: ProjectSuggestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectSuggestionScalarFieldEnum | ProjectSuggestionScalarFieldEnum[]
  }

  /**
   * Staff without action
   */
  export type StaffDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
  }


  /**
   * Model Student
   */

  export type AggregateStudent = {
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  export type StudentAvgAggregateOutputType = {
    StudentId: number | null
  }

  export type StudentSumAggregateOutputType = {
    StudentId: number | null
  }

  export type StudentMinAggregateOutputType = {
    StudentId: number | null
    StudentName: string | null
    Email: string | null
    Phone: string | null
    Password: string | null
    Description: string | null
    CreatedAt: Date | null
    UpdatedAt: Date | null
    isActive: boolean | null
  }

  export type StudentMaxAggregateOutputType = {
    StudentId: number | null
    StudentName: string | null
    Email: string | null
    Phone: string | null
    Password: string | null
    Description: string | null
    CreatedAt: Date | null
    UpdatedAt: Date | null
    isActive: boolean | null
  }

  export type StudentCountAggregateOutputType = {
    StudentId: number
    StudentName: number
    Email: number
    Phone: number
    Password: number
    Description: number
    CreatedAt: number
    UpdatedAt: number
    isActive: number
    _all: number
  }


  export type StudentAvgAggregateInputType = {
    StudentId?: true
  }

  export type StudentSumAggregateInputType = {
    StudentId?: true
  }

  export type StudentMinAggregateInputType = {
    StudentId?: true
    StudentName?: true
    Email?: true
    Phone?: true
    Password?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
  }

  export type StudentMaxAggregateInputType = {
    StudentId?: true
    StudentName?: true
    Email?: true
    Phone?: true
    Password?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
  }

  export type StudentCountAggregateInputType = {
    StudentId?: true
    StudentName?: true
    Email?: true
    Phone?: true
    Password?: true
    Description?: true
    CreatedAt?: true
    UpdatedAt?: true
    isActive?: true
    _all?: true
  }

  export type StudentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Student to aggregate.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Students
    **/
    _count?: true | StudentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentMaxAggregateInputType
  }

  export type GetStudentAggregateType<T extends StudentAggregateArgs> = {
        [P in keyof T & keyof AggregateStudent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudent[P]>
      : GetScalarType<T[P], AggregateStudent[P]>
  }




  export type StudentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithAggregationInput | StudentOrderByWithAggregationInput[]
    by: StudentScalarFieldEnum[] | StudentScalarFieldEnum
    having?: StudentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentCountAggregateInputType | true
    _avg?: StudentAvgAggregateInputType
    _sum?: StudentSumAggregateInputType
    _min?: StudentMinAggregateInputType
    _max?: StudentMaxAggregateInputType
  }

  export type StudentGroupByOutputType = {
    StudentId: number
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description: string | null
    CreatedAt: Date
    UpdatedAt: Date
    isActive: boolean
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  type GetStudentGroupByPayload<T extends StudentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentGroupByOutputType[P]>
            : GetScalarType<T[P], StudentGroupByOutputType[P]>
        }
      >
    >


  export type StudentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    StudentId?: boolean
    StudentName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
    GroupMemberships?: boolean | Student$GroupMembershipsArgs<ExtArgs>
    Attendances?: boolean | Student$AttendancesArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    StudentId?: boolean
    StudentName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["student"]>

  export type StudentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    StudentId?: boolean
    StudentName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["student"]>

  export type StudentSelectScalar = {
    StudentId?: boolean
    StudentName?: boolean
    Email?: boolean
    Phone?: boolean
    Password?: boolean
    Description?: boolean
    CreatedAt?: boolean
    UpdatedAt?: boolean
    isActive?: boolean
  }

  export type StudentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"StudentId" | "StudentName" | "Email" | "Phone" | "Password" | "Description" | "CreatedAt" | "UpdatedAt" | "isActive", ExtArgs["result"]["student"]>
  export type StudentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GroupMemberships?: boolean | Student$GroupMembershipsArgs<ExtArgs>
    Attendances?: boolean | Student$AttendancesArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StudentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type StudentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $StudentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Student"
    objects: {
      GroupMemberships: Prisma.$ProjectGroupMemberPayload<ExtArgs>[]
      Attendances: Prisma.$ProjectMeetingAttendancePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      StudentId: number
      StudentName: string
      Email: string
      Phone: string
      Password: string
      Description: string | null
      CreatedAt: Date
      UpdatedAt: Date
      isActive: boolean
    }, ExtArgs["result"]["student"]>
    composites: {}
  }

  type StudentGetPayload<S extends boolean | null | undefined | StudentDefaultArgs> = $Result.GetResult<Prisma.$StudentPayload, S>

  type StudentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentCountAggregateInputType | true
    }

  export interface StudentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Student'], meta: { name: 'Student' } }
    /**
     * Find zero or one Student that matches the filter.
     * @param {StudentFindUniqueArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentFindUniqueArgs>(args: SelectSubset<T, StudentFindUniqueArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Student that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentFindUniqueOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentFindFirstArgs>(args?: SelectSubset<T, StudentFindFirstArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Students that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Students
     * const students = await prisma.student.findMany()
     * 
     * // Get first 10 Students
     * const students = await prisma.student.findMany({ take: 10 })
     * 
     * // Only select the `StudentId`
     * const studentWithStudentIdOnly = await prisma.student.findMany({ select: { StudentId: true } })
     * 
     */
    findMany<T extends StudentFindManyArgs>(args?: SelectSubset<T, StudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Student.
     * @param {StudentCreateArgs} args - Arguments to create a Student.
     * @example
     * // Create one Student
     * const Student = await prisma.student.create({
     *   data: {
     *     // ... data to create a Student
     *   }
     * })
     * 
     */
    create<T extends StudentCreateArgs>(args: SelectSubset<T, StudentCreateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Students.
     * @param {StudentCreateManyArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentCreateManyArgs>(args?: SelectSubset<T, StudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Students and returns the data saved in the database.
     * @param {StudentCreateManyAndReturnArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Students and only return the `StudentId`
     * const studentWithStudentIdOnly = await prisma.student.createManyAndReturn({
     *   select: { StudentId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Student.
     * @param {StudentDeleteArgs} args - Arguments to delete one Student.
     * @example
     * // Delete one Student
     * const Student = await prisma.student.delete({
     *   where: {
     *     // ... filter to delete one Student
     *   }
     * })
     * 
     */
    delete<T extends StudentDeleteArgs>(args: SelectSubset<T, StudentDeleteArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Student.
     * @param {StudentUpdateArgs} args - Arguments to update one Student.
     * @example
     * // Update one Student
     * const student = await prisma.student.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentUpdateArgs>(args: SelectSubset<T, StudentUpdateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Students.
     * @param {StudentDeleteManyArgs} args - Arguments to filter Students to delete.
     * @example
     * // Delete a few Students
     * const { count } = await prisma.student.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentDeleteManyArgs>(args?: SelectSubset<T, StudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentUpdateManyArgs>(args: SelectSubset<T, StudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students and returns the data updated in the database.
     * @param {StudentUpdateManyAndReturnArgs} args - Arguments to update many Students.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Students and only return the `StudentId`
     * const studentWithStudentIdOnly = await prisma.student.updateManyAndReturn({
     *   select: { StudentId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudentUpdateManyAndReturnArgs>(args: SelectSubset<T, StudentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Student.
     * @param {StudentUpsertArgs} args - Arguments to update or create a Student.
     * @example
     * // Update or create a Student
     * const student = await prisma.student.upsert({
     *   create: {
     *     // ... data to create a Student
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Student we want to update
     *   }
     * })
     */
    upsert<T extends StudentUpsertArgs>(args: SelectSubset<T, StudentUpsertArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentCountArgs} args - Arguments to filter Students to count.
     * @example
     * // Count the number of Students
     * const count = await prisma.student.count({
     *   where: {
     *     // ... the filter for the Students we want to count
     *   }
     * })
    **/
    count<T extends StudentCountArgs>(
      args?: Subset<T, StudentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentAggregateArgs>(args: Subset<T, StudentAggregateArgs>): Prisma.PrismaPromise<GetStudentAggregateType<T>>

    /**
     * Group by Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentGroupByArgs['orderBy'] }
        : { orderBy?: StudentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Student model
   */
  readonly fields: StudentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Student.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    GroupMemberships<T extends Student$GroupMembershipsArgs<ExtArgs> = {}>(args?: Subset<T, Student$GroupMembershipsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Attendances<T extends Student$AttendancesArgs<ExtArgs> = {}>(args?: Subset<T, Student$AttendancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Student model
   */
  interface StudentFieldRefs {
    readonly StudentId: FieldRef<"Student", 'Int'>
    readonly StudentName: FieldRef<"Student", 'String'>
    readonly Email: FieldRef<"Student", 'String'>
    readonly Phone: FieldRef<"Student", 'String'>
    readonly Password: FieldRef<"Student", 'String'>
    readonly Description: FieldRef<"Student", 'String'>
    readonly CreatedAt: FieldRef<"Student", 'DateTime'>
    readonly UpdatedAt: FieldRef<"Student", 'DateTime'>
    readonly isActive: FieldRef<"Student", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Student findUnique
   */
  export type StudentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findUniqueOrThrow
   */
  export type StudentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findFirst
   */
  export type StudentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findFirstOrThrow
   */
  export type StudentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findMany
   */
  export type StudentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Students to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student create
   */
  export type StudentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to create a Student.
     */
    data: XOR<StudentCreateInput, StudentUncheckedCreateInput>
  }

  /**
   * Student createMany
   */
  export type StudentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Student createManyAndReturn
   */
  export type StudentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Student update
   */
  export type StudentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to update a Student.
     */
    data: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
    /**
     * Choose, which Student to update.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student updateMany
   */
  export type StudentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
  }

  /**
   * Student updateManyAndReturn
   */
  export type StudentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
  }

  /**
   * Student upsert
   */
  export type StudentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The filter to search for the Student to update in case it exists.
     */
    where: StudentWhereUniqueInput
    /**
     * In case the Student found by the `where` argument doesn't exist, create a new Student with this data.
     */
    create: XOR<StudentCreateInput, StudentUncheckedCreateInput>
    /**
     * In case the Student was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
  }

  /**
   * Student delete
   */
  export type StudentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter which Student to delete.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student deleteMany
   */
  export type StudentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Students to delete
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to delete.
     */
    limit?: number
  }

  /**
   * Student.GroupMemberships
   */
  export type Student$GroupMembershipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    where?: ProjectGroupMemberWhereInput
    orderBy?: ProjectGroupMemberOrderByWithRelationInput | ProjectGroupMemberOrderByWithRelationInput[]
    cursor?: ProjectGroupMemberWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectGroupMemberScalarFieldEnum | ProjectGroupMemberScalarFieldEnum[]
  }

  /**
   * Student.Attendances
   */
  export type Student$AttendancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    where?: ProjectMeetingAttendanceWhereInput
    orderBy?: ProjectMeetingAttendanceOrderByWithRelationInput | ProjectMeetingAttendanceOrderByWithRelationInput[]
    cursor?: ProjectMeetingAttendanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectMeetingAttendanceScalarFieldEnum | ProjectMeetingAttendanceScalarFieldEnum[]
  }

  /**
   * Student without action
   */
  export type StudentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
  }


  /**
   * Model Admin
   */

  export type AggregateAdmin = {
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  export type AdminAvgAggregateOutputType = {
    adminId: number | null
  }

  export type AdminSumAggregateOutputType = {
    adminId: number | null
  }

  export type AdminMinAggregateOutputType = {
    adminId: number | null
    name: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
    isActive: boolean | null
  }

  export type AdminMaxAggregateOutputType = {
    adminId: number | null
    name: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
    isActive: boolean | null
  }

  export type AdminCountAggregateOutputType = {
    adminId: number
    name: number
    email: number
    password: number
    createdAt: number
    isActive: number
    _all: number
  }


  export type AdminAvgAggregateInputType = {
    adminId?: true
  }

  export type AdminSumAggregateInputType = {
    adminId?: true
  }

  export type AdminMinAggregateInputType = {
    adminId?: true
    name?: true
    email?: true
    password?: true
    createdAt?: true
    isActive?: true
  }

  export type AdminMaxAggregateInputType = {
    adminId?: true
    name?: true
    email?: true
    password?: true
    createdAt?: true
    isActive?: true
  }

  export type AdminCountAggregateInputType = {
    adminId?: true
    name?: true
    email?: true
    password?: true
    createdAt?: true
    isActive?: true
    _all?: true
  }

  export type AdminAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admin to aggregate.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Admins
    **/
    _count?: true | AdminCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdminAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdminSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminMaxAggregateInputType
  }

  export type GetAdminAggregateType<T extends AdminAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmin]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmin[P]>
      : GetScalarType<T[P], AggregateAdmin[P]>
  }




  export type AdminGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithAggregationInput | AdminOrderByWithAggregationInput[]
    by: AdminScalarFieldEnum[] | AdminScalarFieldEnum
    having?: AdminScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminCountAggregateInputType | true
    _avg?: AdminAvgAggregateInputType
    _sum?: AdminSumAggregateInputType
    _min?: AdminMinAggregateInputType
    _max?: AdminMaxAggregateInputType
  }

  export type AdminGroupByOutputType = {
    adminId: number
    name: string
    email: string
    password: string
    createdAt: Date | null
    isActive: boolean
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  type GetAdminGroupByPayload<T extends AdminGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminGroupByOutputType[P]>
            : GetScalarType<T[P], AdminGroupByOutputType[P]>
        }
      >
    >


  export type AdminSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    adminId?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    adminId?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    adminId?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["admin"]>

  export type AdminSelectScalar = {
    adminId?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    isActive?: boolean
  }

  export type AdminOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"adminId" | "name" | "email" | "password" | "createdAt" | "isActive", ExtArgs["result"]["admin"]>

  export type $AdminPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Admin"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      adminId: number
      name: string
      email: string
      password: string
      createdAt: Date | null
      isActive: boolean
    }, ExtArgs["result"]["admin"]>
    composites: {}
  }

  type AdminGetPayload<S extends boolean | null | undefined | AdminDefaultArgs> = $Result.GetResult<Prisma.$AdminPayload, S>

  type AdminCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdminFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdminCountAggregateInputType | true
    }

  export interface AdminDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Admin'], meta: { name: 'Admin' } }
    /**
     * Find zero or one Admin that matches the filter.
     * @param {AdminFindUniqueArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminFindUniqueArgs>(args: SelectSubset<T, AdminFindUniqueArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Admin that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdminFindUniqueOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Admin that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminFindFirstArgs>(args?: SelectSubset<T, AdminFindFirstArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Admin that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Admins that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Admins
     * const admins = await prisma.admin.findMany()
     * 
     * // Get first 10 Admins
     * const admins = await prisma.admin.findMany({ take: 10 })
     * 
     * // Only select the `adminId`
     * const adminWithAdminIdOnly = await prisma.admin.findMany({ select: { adminId: true } })
     * 
     */
    findMany<T extends AdminFindManyArgs>(args?: SelectSubset<T, AdminFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Admin.
     * @param {AdminCreateArgs} args - Arguments to create a Admin.
     * @example
     * // Create one Admin
     * const Admin = await prisma.admin.create({
     *   data: {
     *     // ... data to create a Admin
     *   }
     * })
     * 
     */
    create<T extends AdminCreateArgs>(args: SelectSubset<T, AdminCreateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Admins.
     * @param {AdminCreateManyArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminCreateManyArgs>(args?: SelectSubset<T, AdminCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Admins and returns the data saved in the database.
     * @param {AdminCreateManyAndReturnArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Admins and only return the `adminId`
     * const adminWithAdminIdOnly = await prisma.admin.createManyAndReturn({
     *   select: { adminId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdminCreateManyAndReturnArgs>(args?: SelectSubset<T, AdminCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Admin.
     * @param {AdminDeleteArgs} args - Arguments to delete one Admin.
     * @example
     * // Delete one Admin
     * const Admin = await prisma.admin.delete({
     *   where: {
     *     // ... filter to delete one Admin
     *   }
     * })
     * 
     */
    delete<T extends AdminDeleteArgs>(args: SelectSubset<T, AdminDeleteArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Admin.
     * @param {AdminUpdateArgs} args - Arguments to update one Admin.
     * @example
     * // Update one Admin
     * const admin = await prisma.admin.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminUpdateArgs>(args: SelectSubset<T, AdminUpdateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Admins.
     * @param {AdminDeleteManyArgs} args - Arguments to filter Admins to delete.
     * @example
     * // Delete a few Admins
     * const { count } = await prisma.admin.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminDeleteManyArgs>(args?: SelectSubset<T, AdminDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Admins
     * const admin = await prisma.admin.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminUpdateManyArgs>(args: SelectSubset<T, AdminUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Admins and returns the data updated in the database.
     * @param {AdminUpdateManyAndReturnArgs} args - Arguments to update many Admins.
     * @example
     * // Update many Admins
     * const admin = await prisma.admin.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Admins and only return the `adminId`
     * const adminWithAdminIdOnly = await prisma.admin.updateManyAndReturn({
     *   select: { adminId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AdminUpdateManyAndReturnArgs>(args: SelectSubset<T, AdminUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Admin.
     * @param {AdminUpsertArgs} args - Arguments to update or create a Admin.
     * @example
     * // Update or create a Admin
     * const admin = await prisma.admin.upsert({
     *   create: {
     *     // ... data to create a Admin
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Admin we want to update
     *   }
     * })
     */
    upsert<T extends AdminUpsertArgs>(args: SelectSubset<T, AdminUpsertArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCountArgs} args - Arguments to filter Admins to count.
     * @example
     * // Count the number of Admins
     * const count = await prisma.admin.count({
     *   where: {
     *     // ... the filter for the Admins we want to count
     *   }
     * })
    **/
    count<T extends AdminCountArgs>(
      args?: Subset<T, AdminCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AdminAggregateArgs>(args: Subset<T, AdminAggregateArgs>): Prisma.PrismaPromise<GetAdminAggregateType<T>>

    /**
     * Group by Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AdminGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminGroupByArgs['orderBy'] }
        : { orderBy?: AdminGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AdminGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Admin model
   */
  readonly fields: AdminFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Admin.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Admin model
   */
  interface AdminFieldRefs {
    readonly adminId: FieldRef<"Admin", 'Int'>
    readonly name: FieldRef<"Admin", 'String'>
    readonly email: FieldRef<"Admin", 'String'>
    readonly password: FieldRef<"Admin", 'String'>
    readonly createdAt: FieldRef<"Admin", 'DateTime'>
    readonly isActive: FieldRef<"Admin", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Admin findUnique
   */
  export type AdminFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findUniqueOrThrow
   */
  export type AdminFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findFirst
   */
  export type AdminFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findFirstOrThrow
   */
  export type AdminFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findMany
   */
  export type AdminFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Filter, which Admins to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin create
   */
  export type AdminCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The data needed to create a Admin.
     */
    data: XOR<AdminCreateInput, AdminUncheckedCreateInput>
  }

  /**
   * Admin createMany
   */
  export type AdminCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Admin createManyAndReturn
   */
  export type AdminCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Admin update
   */
  export type AdminUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The data needed to update a Admin.
     */
    data: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
    /**
     * Choose, which Admin to update.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin updateMany
   */
  export type AdminUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Admins.
     */
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyInput>
    /**
     * Filter which Admins to update
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to update.
     */
    limit?: number
  }

  /**
   * Admin updateManyAndReturn
   */
  export type AdminUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The data used to update Admins.
     */
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyInput>
    /**
     * Filter which Admins to update
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to update.
     */
    limit?: number
  }

  /**
   * Admin upsert
   */
  export type AdminUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * The filter to search for the Admin to update in case it exists.
     */
    where: AdminWhereUniqueInput
    /**
     * In case the Admin found by the `where` argument doesn't exist, create a new Admin with this data.
     */
    create: XOR<AdminCreateInput, AdminUncheckedCreateInput>
    /**
     * In case the Admin was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
  }

  /**
   * Admin delete
   */
  export type AdminDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Filter which Admin to delete.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin deleteMany
   */
  export type AdminDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admins to delete
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to delete.
     */
    limit?: number
  }

  /**
   * Admin without action
   */
  export type AdminDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
  }


  /**
   * Model ProjectGroup
   */

  export type AggregateProjectGroup = {
    _count: ProjectGroupCountAggregateOutputType | null
    _avg: ProjectGroupAvgAggregateOutputType | null
    _sum: ProjectGroupSumAggregateOutputType | null
    _min: ProjectGroupMinAggregateOutputType | null
    _max: ProjectGroupMaxAggregateOutputType | null
  }

  export type ProjectGroupAvgAggregateOutputType = {
    ProjectGroupId: number | null
    ProjectTypeId: number | null
    GuideStaffId: number | null
    AverageCPI: number | null
    ConvenerStaffId: number | null
    ExpertStaffId: number | null
  }

  export type ProjectGroupSumAggregateOutputType = {
    ProjectGroupId: number | null
    ProjectTypeId: number | null
    GuideStaffId: number | null
    AverageCPI: number | null
    ConvenerStaffId: number | null
    ExpertStaffId: number | null
  }

  export type ProjectGroupMinAggregateOutputType = {
    ProjectGroupId: number | null
    ProjectGroupName: string | null
    ProjectTypeId: number | null
    GuideStaffName: string | null
    GuideStaffId: number | null
    ProjectTitle: string | null
    ProjectArea: string | null
    ProjectDescription: string | null
    AverageCPI: number | null
    ConvenerStaffId: number | null
    ExpertStaffId: number | null
    Status: string | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectGroupMaxAggregateOutputType = {
    ProjectGroupId: number | null
    ProjectGroupName: string | null
    ProjectTypeId: number | null
    GuideStaffName: string | null
    GuideStaffId: number | null
    ProjectTitle: string | null
    ProjectArea: string | null
    ProjectDescription: string | null
    AverageCPI: number | null
    ConvenerStaffId: number | null
    ExpertStaffId: number | null
    Status: string | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectGroupCountAggregateOutputType = {
    ProjectGroupId: number
    ProjectGroupName: number
    ProjectTypeId: number
    GuideStaffName: number
    GuideStaffId: number
    ProjectTitle: number
    ProjectArea: number
    ProjectDescription: number
    AverageCPI: number
    ConvenerStaffId: number
    ExpertStaffId: number
    Status: number
    Description: number
    Created: number
    Modified: number
    _all: number
  }


  export type ProjectGroupAvgAggregateInputType = {
    ProjectGroupId?: true
    ProjectTypeId?: true
    GuideStaffId?: true
    AverageCPI?: true
    ConvenerStaffId?: true
    ExpertStaffId?: true
  }

  export type ProjectGroupSumAggregateInputType = {
    ProjectGroupId?: true
    ProjectTypeId?: true
    GuideStaffId?: true
    AverageCPI?: true
    ConvenerStaffId?: true
    ExpertStaffId?: true
  }

  export type ProjectGroupMinAggregateInputType = {
    ProjectGroupId?: true
    ProjectGroupName?: true
    ProjectTypeId?: true
    GuideStaffName?: true
    GuideStaffId?: true
    ProjectTitle?: true
    ProjectArea?: true
    ProjectDescription?: true
    AverageCPI?: true
    ConvenerStaffId?: true
    ExpertStaffId?: true
    Status?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectGroupMaxAggregateInputType = {
    ProjectGroupId?: true
    ProjectGroupName?: true
    ProjectTypeId?: true
    GuideStaffName?: true
    GuideStaffId?: true
    ProjectTitle?: true
    ProjectArea?: true
    ProjectDescription?: true
    AverageCPI?: true
    ConvenerStaffId?: true
    ExpertStaffId?: true
    Status?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectGroupCountAggregateInputType = {
    ProjectGroupId?: true
    ProjectGroupName?: true
    ProjectTypeId?: true
    GuideStaffName?: true
    GuideStaffId?: true
    ProjectTitle?: true
    ProjectArea?: true
    ProjectDescription?: true
    AverageCPI?: true
    ConvenerStaffId?: true
    ExpertStaffId?: true
    Status?: true
    Description?: true
    Created?: true
    Modified?: true
    _all?: true
  }

  export type ProjectGroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectGroup to aggregate.
     */
    where?: ProjectGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroups to fetch.
     */
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectGroups
    **/
    _count?: true | ProjectGroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectGroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectGroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectGroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectGroupMaxAggregateInputType
  }

  export type GetProjectGroupAggregateType<T extends ProjectGroupAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectGroup[P]>
      : GetScalarType<T[P], AggregateProjectGroup[P]>
  }




  export type ProjectGroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupWhereInput
    orderBy?: ProjectGroupOrderByWithAggregationInput | ProjectGroupOrderByWithAggregationInput[]
    by: ProjectGroupScalarFieldEnum[] | ProjectGroupScalarFieldEnum
    having?: ProjectGroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectGroupCountAggregateInputType | true
    _avg?: ProjectGroupAvgAggregateInputType
    _sum?: ProjectGroupSumAggregateInputType
    _min?: ProjectGroupMinAggregateInputType
    _max?: ProjectGroupMaxAggregateInputType
  }

  export type ProjectGroupGroupByOutputType = {
    ProjectGroupId: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName: string | null
    GuideStaffId: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription: string | null
    AverageCPI: number | null
    ConvenerStaffId: number | null
    ExpertStaffId: number | null
    Status: string
    Description: string | null
    Created: Date
    Modified: Date
    _count: ProjectGroupCountAggregateOutputType | null
    _avg: ProjectGroupAvgAggregateOutputType | null
    _sum: ProjectGroupSumAggregateOutputType | null
    _min: ProjectGroupMinAggregateOutputType | null
    _max: ProjectGroupMaxAggregateOutputType | null
  }

  type GetProjectGroupGroupByPayload<T extends ProjectGroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectGroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectGroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectGroupGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectGroupGroupByOutputType[P]>
        }
      >
    >


  export type ProjectGroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectGroupId?: boolean
    ProjectGroupName?: boolean
    ProjectTypeId?: boolean
    GuideStaffName?: boolean
    GuideStaffId?: boolean
    ProjectTitle?: boolean
    ProjectArea?: boolean
    ProjectDescription?: boolean
    AverageCPI?: boolean
    ConvenerStaffId?: boolean
    ExpertStaffId?: boolean
    Status?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ConvenerStaff?: boolean | ProjectGroup$ConvenerStaffArgs<ExtArgs>
    ExpertStaff?: boolean | ProjectGroup$ExpertStaffArgs<ExtArgs>
    GuideStaff?: boolean | ProjectGroup$GuideStaffArgs<ExtArgs>
    ProjectType?: boolean | ProjectTypeDefaultArgs<ExtArgs>
    Members?: boolean | ProjectGroup$MembersArgs<ExtArgs>
    Meetings?: boolean | ProjectGroup$MeetingsArgs<ExtArgs>
    Resources?: boolean | ProjectGroup$ResourcesArgs<ExtArgs>
    Suggestions?: boolean | ProjectGroup$SuggestionsArgs<ExtArgs>
    _count?: boolean | ProjectGroupCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectGroup"]>

  export type ProjectGroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectGroupId?: boolean
    ProjectGroupName?: boolean
    ProjectTypeId?: boolean
    GuideStaffName?: boolean
    GuideStaffId?: boolean
    ProjectTitle?: boolean
    ProjectArea?: boolean
    ProjectDescription?: boolean
    AverageCPI?: boolean
    ConvenerStaffId?: boolean
    ExpertStaffId?: boolean
    Status?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ConvenerStaff?: boolean | ProjectGroup$ConvenerStaffArgs<ExtArgs>
    ExpertStaff?: boolean | ProjectGroup$ExpertStaffArgs<ExtArgs>
    GuideStaff?: boolean | ProjectGroup$GuideStaffArgs<ExtArgs>
    ProjectType?: boolean | ProjectTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectGroup"]>

  export type ProjectGroupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectGroupId?: boolean
    ProjectGroupName?: boolean
    ProjectTypeId?: boolean
    GuideStaffName?: boolean
    GuideStaffId?: boolean
    ProjectTitle?: boolean
    ProjectArea?: boolean
    ProjectDescription?: boolean
    AverageCPI?: boolean
    ConvenerStaffId?: boolean
    ExpertStaffId?: boolean
    Status?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ConvenerStaff?: boolean | ProjectGroup$ConvenerStaffArgs<ExtArgs>
    ExpertStaff?: boolean | ProjectGroup$ExpertStaffArgs<ExtArgs>
    GuideStaff?: boolean | ProjectGroup$GuideStaffArgs<ExtArgs>
    ProjectType?: boolean | ProjectTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectGroup"]>

  export type ProjectGroupSelectScalar = {
    ProjectGroupId?: boolean
    ProjectGroupName?: boolean
    ProjectTypeId?: boolean
    GuideStaffName?: boolean
    GuideStaffId?: boolean
    ProjectTitle?: boolean
    ProjectArea?: boolean
    ProjectDescription?: boolean
    AverageCPI?: boolean
    ConvenerStaffId?: boolean
    ExpertStaffId?: boolean
    Status?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
  }

  export type ProjectGroupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ProjectGroupId" | "ProjectGroupName" | "ProjectTypeId" | "GuideStaffName" | "GuideStaffId" | "ProjectTitle" | "ProjectArea" | "ProjectDescription" | "AverageCPI" | "ConvenerStaffId" | "ExpertStaffId" | "Status" | "Description" | "Created" | "Modified", ExtArgs["result"]["projectGroup"]>
  export type ProjectGroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ConvenerStaff?: boolean | ProjectGroup$ConvenerStaffArgs<ExtArgs>
    ExpertStaff?: boolean | ProjectGroup$ExpertStaffArgs<ExtArgs>
    GuideStaff?: boolean | ProjectGroup$GuideStaffArgs<ExtArgs>
    ProjectType?: boolean | ProjectTypeDefaultArgs<ExtArgs>
    Members?: boolean | ProjectGroup$MembersArgs<ExtArgs>
    Meetings?: boolean | ProjectGroup$MeetingsArgs<ExtArgs>
    Resources?: boolean | ProjectGroup$ResourcesArgs<ExtArgs>
    Suggestions?: boolean | ProjectGroup$SuggestionsArgs<ExtArgs>
    _count?: boolean | ProjectGroupCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjectGroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ConvenerStaff?: boolean | ProjectGroup$ConvenerStaffArgs<ExtArgs>
    ExpertStaff?: boolean | ProjectGroup$ExpertStaffArgs<ExtArgs>
    GuideStaff?: boolean | ProjectGroup$GuideStaffArgs<ExtArgs>
    ProjectType?: boolean | ProjectTypeDefaultArgs<ExtArgs>
  }
  export type ProjectGroupIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ConvenerStaff?: boolean | ProjectGroup$ConvenerStaffArgs<ExtArgs>
    ExpertStaff?: boolean | ProjectGroup$ExpertStaffArgs<ExtArgs>
    GuideStaff?: boolean | ProjectGroup$GuideStaffArgs<ExtArgs>
    ProjectType?: boolean | ProjectTypeDefaultArgs<ExtArgs>
  }

  export type $ProjectGroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectGroup"
    objects: {
      ConvenerStaff: Prisma.$StaffPayload<ExtArgs> | null
      ExpertStaff: Prisma.$StaffPayload<ExtArgs> | null
      GuideStaff: Prisma.$StaffPayload<ExtArgs> | null
      ProjectType: Prisma.$ProjectTypePayload<ExtArgs>
      Members: Prisma.$ProjectGroupMemberPayload<ExtArgs>[]
      Meetings: Prisma.$ProjectMeetingPayload<ExtArgs>[]
      Resources: Prisma.$ProjectResourcePayload<ExtArgs>[]
      Suggestions: Prisma.$ProjectSuggestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      ProjectGroupId: number
      ProjectGroupName: string
      ProjectTypeId: number
      GuideStaffName: string | null
      GuideStaffId: number | null
      ProjectTitle: string
      ProjectArea: string
      ProjectDescription: string | null
      AverageCPI: number | null
      ConvenerStaffId: number | null
      ExpertStaffId: number | null
      Status: string
      Description: string | null
      Created: Date
      Modified: Date
    }, ExtArgs["result"]["projectGroup"]>
    composites: {}
  }

  type ProjectGroupGetPayload<S extends boolean | null | undefined | ProjectGroupDefaultArgs> = $Result.GetResult<Prisma.$ProjectGroupPayload, S>

  type ProjectGroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectGroupCountAggregateInputType | true
    }

  export interface ProjectGroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectGroup'], meta: { name: 'ProjectGroup' } }
    /**
     * Find zero or one ProjectGroup that matches the filter.
     * @param {ProjectGroupFindUniqueArgs} args - Arguments to find a ProjectGroup
     * @example
     * // Get one ProjectGroup
     * const projectGroup = await prisma.projectGroup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectGroupFindUniqueArgs>(args: SelectSubset<T, ProjectGroupFindUniqueArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectGroup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectGroupFindUniqueOrThrowArgs} args - Arguments to find a ProjectGroup
     * @example
     * // Get one ProjectGroup
     * const projectGroup = await prisma.projectGroup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectGroupFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectGroup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupFindFirstArgs} args - Arguments to find a ProjectGroup
     * @example
     * // Get one ProjectGroup
     * const projectGroup = await prisma.projectGroup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectGroupFindFirstArgs>(args?: SelectSubset<T, ProjectGroupFindFirstArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectGroup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupFindFirstOrThrowArgs} args - Arguments to find a ProjectGroup
     * @example
     * // Get one ProjectGroup
     * const projectGroup = await prisma.projectGroup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectGroupFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectGroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectGroups
     * const projectGroups = await prisma.projectGroup.findMany()
     * 
     * // Get first 10 ProjectGroups
     * const projectGroups = await prisma.projectGroup.findMany({ take: 10 })
     * 
     * // Only select the `ProjectGroupId`
     * const projectGroupWithProjectGroupIdOnly = await prisma.projectGroup.findMany({ select: { ProjectGroupId: true } })
     * 
     */
    findMany<T extends ProjectGroupFindManyArgs>(args?: SelectSubset<T, ProjectGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectGroup.
     * @param {ProjectGroupCreateArgs} args - Arguments to create a ProjectGroup.
     * @example
     * // Create one ProjectGroup
     * const ProjectGroup = await prisma.projectGroup.create({
     *   data: {
     *     // ... data to create a ProjectGroup
     *   }
     * })
     * 
     */
    create<T extends ProjectGroupCreateArgs>(args: SelectSubset<T, ProjectGroupCreateArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectGroups.
     * @param {ProjectGroupCreateManyArgs} args - Arguments to create many ProjectGroups.
     * @example
     * // Create many ProjectGroups
     * const projectGroup = await prisma.projectGroup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectGroupCreateManyArgs>(args?: SelectSubset<T, ProjectGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectGroups and returns the data saved in the database.
     * @param {ProjectGroupCreateManyAndReturnArgs} args - Arguments to create many ProjectGroups.
     * @example
     * // Create many ProjectGroups
     * const projectGroup = await prisma.projectGroup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectGroups and only return the `ProjectGroupId`
     * const projectGroupWithProjectGroupIdOnly = await prisma.projectGroup.createManyAndReturn({
     *   select: { ProjectGroupId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectGroupCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectGroup.
     * @param {ProjectGroupDeleteArgs} args - Arguments to delete one ProjectGroup.
     * @example
     * // Delete one ProjectGroup
     * const ProjectGroup = await prisma.projectGroup.delete({
     *   where: {
     *     // ... filter to delete one ProjectGroup
     *   }
     * })
     * 
     */
    delete<T extends ProjectGroupDeleteArgs>(args: SelectSubset<T, ProjectGroupDeleteArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectGroup.
     * @param {ProjectGroupUpdateArgs} args - Arguments to update one ProjectGroup.
     * @example
     * // Update one ProjectGroup
     * const projectGroup = await prisma.projectGroup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectGroupUpdateArgs>(args: SelectSubset<T, ProjectGroupUpdateArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectGroups.
     * @param {ProjectGroupDeleteManyArgs} args - Arguments to filter ProjectGroups to delete.
     * @example
     * // Delete a few ProjectGroups
     * const { count } = await prisma.projectGroup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectGroupDeleteManyArgs>(args?: SelectSubset<T, ProjectGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectGroups
     * const projectGroup = await prisma.projectGroup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectGroupUpdateManyArgs>(args: SelectSubset<T, ProjectGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectGroups and returns the data updated in the database.
     * @param {ProjectGroupUpdateManyAndReturnArgs} args - Arguments to update many ProjectGroups.
     * @example
     * // Update many ProjectGroups
     * const projectGroup = await prisma.projectGroup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectGroups and only return the `ProjectGroupId`
     * const projectGroupWithProjectGroupIdOnly = await prisma.projectGroup.updateManyAndReturn({
     *   select: { ProjectGroupId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectGroupUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectGroup.
     * @param {ProjectGroupUpsertArgs} args - Arguments to update or create a ProjectGroup.
     * @example
     * // Update or create a ProjectGroup
     * const projectGroup = await prisma.projectGroup.upsert({
     *   create: {
     *     // ... data to create a ProjectGroup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectGroup we want to update
     *   }
     * })
     */
    upsert<T extends ProjectGroupUpsertArgs>(args: SelectSubset<T, ProjectGroupUpsertArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupCountArgs} args - Arguments to filter ProjectGroups to count.
     * @example
     * // Count the number of ProjectGroups
     * const count = await prisma.projectGroup.count({
     *   where: {
     *     // ... the filter for the ProjectGroups we want to count
     *   }
     * })
    **/
    count<T extends ProjectGroupCountArgs>(
      args?: Subset<T, ProjectGroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectGroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectGroupAggregateArgs>(args: Subset<T, ProjectGroupAggregateArgs>): Prisma.PrismaPromise<GetProjectGroupAggregateType<T>>

    /**
     * Group by ProjectGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectGroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectGroupGroupByArgs['orderBy'] }
        : { orderBy?: ProjectGroupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectGroup model
   */
  readonly fields: ProjectGroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectGroup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectGroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ConvenerStaff<T extends ProjectGroup$ConvenerStaffArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$ConvenerStaffArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    ExpertStaff<T extends ProjectGroup$ExpertStaffArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$ExpertStaffArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    GuideStaff<T extends ProjectGroup$GuideStaffArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$GuideStaffArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    ProjectType<T extends ProjectTypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectTypeDefaultArgs<ExtArgs>>): Prisma__ProjectTypeClient<$Result.GetResult<Prisma.$ProjectTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Members<T extends ProjectGroup$MembersArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$MembersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Meetings<T extends ProjectGroup$MeetingsArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$MeetingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Resources<T extends ProjectGroup$ResourcesArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$ResourcesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Suggestions<T extends ProjectGroup$SuggestionsArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroup$SuggestionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectGroup model
   */
  interface ProjectGroupFieldRefs {
    readonly ProjectGroupId: FieldRef<"ProjectGroup", 'Int'>
    readonly ProjectGroupName: FieldRef<"ProjectGroup", 'String'>
    readonly ProjectTypeId: FieldRef<"ProjectGroup", 'Int'>
    readonly GuideStaffName: FieldRef<"ProjectGroup", 'String'>
    readonly GuideStaffId: FieldRef<"ProjectGroup", 'Int'>
    readonly ProjectTitle: FieldRef<"ProjectGroup", 'String'>
    readonly ProjectArea: FieldRef<"ProjectGroup", 'String'>
    readonly ProjectDescription: FieldRef<"ProjectGroup", 'String'>
    readonly AverageCPI: FieldRef<"ProjectGroup", 'Float'>
    readonly ConvenerStaffId: FieldRef<"ProjectGroup", 'Int'>
    readonly ExpertStaffId: FieldRef<"ProjectGroup", 'Int'>
    readonly Status: FieldRef<"ProjectGroup", 'String'>
    readonly Description: FieldRef<"ProjectGroup", 'String'>
    readonly Created: FieldRef<"ProjectGroup", 'DateTime'>
    readonly Modified: FieldRef<"ProjectGroup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectGroup findUnique
   */
  export type ProjectGroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroup to fetch.
     */
    where: ProjectGroupWhereUniqueInput
  }

  /**
   * ProjectGroup findUniqueOrThrow
   */
  export type ProjectGroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroup to fetch.
     */
    where: ProjectGroupWhereUniqueInput
  }

  /**
   * ProjectGroup findFirst
   */
  export type ProjectGroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroup to fetch.
     */
    where?: ProjectGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroups to fetch.
     */
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectGroups.
     */
    cursor?: ProjectGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectGroups.
     */
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * ProjectGroup findFirstOrThrow
   */
  export type ProjectGroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroup to fetch.
     */
    where?: ProjectGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroups to fetch.
     */
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectGroups.
     */
    cursor?: ProjectGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectGroups.
     */
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * ProjectGroup findMany
   */
  export type ProjectGroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroups to fetch.
     */
    where?: ProjectGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroups to fetch.
     */
    orderBy?: ProjectGroupOrderByWithRelationInput | ProjectGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectGroups.
     */
    cursor?: ProjectGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroups.
     */
    skip?: number
    distinct?: ProjectGroupScalarFieldEnum | ProjectGroupScalarFieldEnum[]
  }

  /**
   * ProjectGroup create
   */
  export type ProjectGroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectGroup.
     */
    data: XOR<ProjectGroupCreateInput, ProjectGroupUncheckedCreateInput>
  }

  /**
   * ProjectGroup createMany
   */
  export type ProjectGroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectGroups.
     */
    data: ProjectGroupCreateManyInput | ProjectGroupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectGroup createManyAndReturn
   */
  export type ProjectGroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectGroups.
     */
    data: ProjectGroupCreateManyInput | ProjectGroupCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectGroup update
   */
  export type ProjectGroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectGroup.
     */
    data: XOR<ProjectGroupUpdateInput, ProjectGroupUncheckedUpdateInput>
    /**
     * Choose, which ProjectGroup to update.
     */
    where: ProjectGroupWhereUniqueInput
  }

  /**
   * ProjectGroup updateMany
   */
  export type ProjectGroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectGroups.
     */
    data: XOR<ProjectGroupUpdateManyMutationInput, ProjectGroupUncheckedUpdateManyInput>
    /**
     * Filter which ProjectGroups to update
     */
    where?: ProjectGroupWhereInput
    /**
     * Limit how many ProjectGroups to update.
     */
    limit?: number
  }

  /**
   * ProjectGroup updateManyAndReturn
   */
  export type ProjectGroupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * The data used to update ProjectGroups.
     */
    data: XOR<ProjectGroupUpdateManyMutationInput, ProjectGroupUncheckedUpdateManyInput>
    /**
     * Filter which ProjectGroups to update
     */
    where?: ProjectGroupWhereInput
    /**
     * Limit how many ProjectGroups to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectGroup upsert
   */
  export type ProjectGroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectGroup to update in case it exists.
     */
    where: ProjectGroupWhereUniqueInput
    /**
     * In case the ProjectGroup found by the `where` argument doesn't exist, create a new ProjectGroup with this data.
     */
    create: XOR<ProjectGroupCreateInput, ProjectGroupUncheckedCreateInput>
    /**
     * In case the ProjectGroup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectGroupUpdateInput, ProjectGroupUncheckedUpdateInput>
  }

  /**
   * ProjectGroup delete
   */
  export type ProjectGroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
    /**
     * Filter which ProjectGroup to delete.
     */
    where: ProjectGroupWhereUniqueInput
  }

  /**
   * ProjectGroup deleteMany
   */
  export type ProjectGroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectGroups to delete
     */
    where?: ProjectGroupWhereInput
    /**
     * Limit how many ProjectGroups to delete.
     */
    limit?: number
  }

  /**
   * ProjectGroup.ConvenerStaff
   */
  export type ProjectGroup$ConvenerStaffArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    where?: StaffWhereInput
  }

  /**
   * ProjectGroup.ExpertStaff
   */
  export type ProjectGroup$ExpertStaffArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    where?: StaffWhereInput
  }

  /**
   * ProjectGroup.GuideStaff
   */
  export type ProjectGroup$GuideStaffArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Staff
     */
    select?: StaffSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Staff
     */
    omit?: StaffOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StaffInclude<ExtArgs> | null
    where?: StaffWhereInput
  }

  /**
   * ProjectGroup.Members
   */
  export type ProjectGroup$MembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    where?: ProjectGroupMemberWhereInput
    orderBy?: ProjectGroupMemberOrderByWithRelationInput | ProjectGroupMemberOrderByWithRelationInput[]
    cursor?: ProjectGroupMemberWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectGroupMemberScalarFieldEnum | ProjectGroupMemberScalarFieldEnum[]
  }

  /**
   * ProjectGroup.Meetings
   */
  export type ProjectGroup$MeetingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    where?: ProjectMeetingWhereInput
    orderBy?: ProjectMeetingOrderByWithRelationInput | ProjectMeetingOrderByWithRelationInput[]
    cursor?: ProjectMeetingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectMeetingScalarFieldEnum | ProjectMeetingScalarFieldEnum[]
  }

  /**
   * ProjectGroup.Resources
   */
  export type ProjectGroup$ResourcesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    where?: ProjectResourceWhereInput
    orderBy?: ProjectResourceOrderByWithRelationInput | ProjectResourceOrderByWithRelationInput[]
    cursor?: ProjectResourceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectResourceScalarFieldEnum | ProjectResourceScalarFieldEnum[]
  }

  /**
   * ProjectGroup.Suggestions
   */
  export type ProjectGroup$SuggestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    where?: ProjectSuggestionWhereInput
    orderBy?: ProjectSuggestionOrderByWithRelationInput | ProjectSuggestionOrderByWithRelationInput[]
    cursor?: ProjectSuggestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectSuggestionScalarFieldEnum | ProjectSuggestionScalarFieldEnum[]
  }

  /**
   * ProjectGroup without action
   */
  export type ProjectGroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroup
     */
    select?: ProjectGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroup
     */
    omit?: ProjectGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupInclude<ExtArgs> | null
  }


  /**
   * Model ProjectGroupMember
   */

  export type AggregateProjectGroupMember = {
    _count: ProjectGroupMemberCountAggregateOutputType | null
    _avg: ProjectGroupMemberAvgAggregateOutputType | null
    _sum: ProjectGroupMemberSumAggregateOutputType | null
    _min: ProjectGroupMemberMinAggregateOutputType | null
    _max: ProjectGroupMemberMaxAggregateOutputType | null
  }

  export type ProjectGroupMemberAvgAggregateOutputType = {
    ProjectGroupMemberId: number | null
    ProjectGroupId: number | null
    StudentId: number | null
    StudentCGPA: number | null
  }

  export type ProjectGroupMemberSumAggregateOutputType = {
    ProjectGroupMemberId: number | null
    ProjectGroupId: number | null
    StudentId: number | null
    StudentCGPA: number | null
  }

  export type ProjectGroupMemberMinAggregateOutputType = {
    ProjectGroupMemberId: number | null
    ProjectGroupId: number | null
    StudentId: number | null
    IsGroupLeader: boolean | null
    StudentCGPA: number | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectGroupMemberMaxAggregateOutputType = {
    ProjectGroupMemberId: number | null
    ProjectGroupId: number | null
    StudentId: number | null
    IsGroupLeader: boolean | null
    StudentCGPA: number | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectGroupMemberCountAggregateOutputType = {
    ProjectGroupMemberId: number
    ProjectGroupId: number
    StudentId: number
    IsGroupLeader: number
    StudentCGPA: number
    Description: number
    Created: number
    Modified: number
    _all: number
  }


  export type ProjectGroupMemberAvgAggregateInputType = {
    ProjectGroupMemberId?: true
    ProjectGroupId?: true
    StudentId?: true
    StudentCGPA?: true
  }

  export type ProjectGroupMemberSumAggregateInputType = {
    ProjectGroupMemberId?: true
    ProjectGroupId?: true
    StudentId?: true
    StudentCGPA?: true
  }

  export type ProjectGroupMemberMinAggregateInputType = {
    ProjectGroupMemberId?: true
    ProjectGroupId?: true
    StudentId?: true
    IsGroupLeader?: true
    StudentCGPA?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectGroupMemberMaxAggregateInputType = {
    ProjectGroupMemberId?: true
    ProjectGroupId?: true
    StudentId?: true
    IsGroupLeader?: true
    StudentCGPA?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectGroupMemberCountAggregateInputType = {
    ProjectGroupMemberId?: true
    ProjectGroupId?: true
    StudentId?: true
    IsGroupLeader?: true
    StudentCGPA?: true
    Description?: true
    Created?: true
    Modified?: true
    _all?: true
  }

  export type ProjectGroupMemberAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectGroupMember to aggregate.
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroupMembers to fetch.
     */
    orderBy?: ProjectGroupMemberOrderByWithRelationInput | ProjectGroupMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectGroupMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroupMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroupMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectGroupMembers
    **/
    _count?: true | ProjectGroupMemberCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectGroupMemberAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectGroupMemberSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectGroupMemberMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectGroupMemberMaxAggregateInputType
  }

  export type GetProjectGroupMemberAggregateType<T extends ProjectGroupMemberAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectGroupMember]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectGroupMember[P]>
      : GetScalarType<T[P], AggregateProjectGroupMember[P]>
  }




  export type ProjectGroupMemberGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectGroupMemberWhereInput
    orderBy?: ProjectGroupMemberOrderByWithAggregationInput | ProjectGroupMemberOrderByWithAggregationInput[]
    by: ProjectGroupMemberScalarFieldEnum[] | ProjectGroupMemberScalarFieldEnum
    having?: ProjectGroupMemberScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectGroupMemberCountAggregateInputType | true
    _avg?: ProjectGroupMemberAvgAggregateInputType
    _sum?: ProjectGroupMemberSumAggregateInputType
    _min?: ProjectGroupMemberMinAggregateInputType
    _max?: ProjectGroupMemberMaxAggregateInputType
  }

  export type ProjectGroupMemberGroupByOutputType = {
    ProjectGroupMemberId: number
    ProjectGroupId: number
    StudentId: number
    IsGroupLeader: boolean
    StudentCGPA: number | null
    Description: string | null
    Created: Date
    Modified: Date
    _count: ProjectGroupMemberCountAggregateOutputType | null
    _avg: ProjectGroupMemberAvgAggregateOutputType | null
    _sum: ProjectGroupMemberSumAggregateOutputType | null
    _min: ProjectGroupMemberMinAggregateOutputType | null
    _max: ProjectGroupMemberMaxAggregateOutputType | null
  }

  type GetProjectGroupMemberGroupByPayload<T extends ProjectGroupMemberGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectGroupMemberGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectGroupMemberGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectGroupMemberGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectGroupMemberGroupByOutputType[P]>
        }
      >
    >


  export type ProjectGroupMemberSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectGroupMemberId?: boolean
    ProjectGroupId?: boolean
    StudentId?: boolean
    IsGroupLeader?: boolean
    StudentCGPA?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectGroupMember"]>

  export type ProjectGroupMemberSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectGroupMemberId?: boolean
    ProjectGroupId?: boolean
    StudentId?: boolean
    IsGroupLeader?: boolean
    StudentCGPA?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectGroupMember"]>

  export type ProjectGroupMemberSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectGroupMemberId?: boolean
    ProjectGroupId?: boolean
    StudentId?: boolean
    IsGroupLeader?: boolean
    StudentCGPA?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectGroupMember"]>

  export type ProjectGroupMemberSelectScalar = {
    ProjectGroupMemberId?: boolean
    ProjectGroupId?: boolean
    StudentId?: boolean
    IsGroupLeader?: boolean
    StudentCGPA?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
  }

  export type ProjectGroupMemberOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ProjectGroupMemberId" | "ProjectGroupId" | "StudentId" | "IsGroupLeader" | "StudentCGPA" | "Description" | "Created" | "Modified", ExtArgs["result"]["projectGroupMember"]>
  export type ProjectGroupMemberInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type ProjectGroupMemberIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type ProjectGroupMemberIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $ProjectGroupMemberPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectGroupMember"
    objects: {
      ProjectGroup: Prisma.$ProjectGroupPayload<ExtArgs>
      Student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      ProjectGroupMemberId: number
      ProjectGroupId: number
      StudentId: number
      IsGroupLeader: boolean
      StudentCGPA: number | null
      Description: string | null
      Created: Date
      Modified: Date
    }, ExtArgs["result"]["projectGroupMember"]>
    composites: {}
  }

  type ProjectGroupMemberGetPayload<S extends boolean | null | undefined | ProjectGroupMemberDefaultArgs> = $Result.GetResult<Prisma.$ProjectGroupMemberPayload, S>

  type ProjectGroupMemberCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectGroupMemberFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectGroupMemberCountAggregateInputType | true
    }

  export interface ProjectGroupMemberDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectGroupMember'], meta: { name: 'ProjectGroupMember' } }
    /**
     * Find zero or one ProjectGroupMember that matches the filter.
     * @param {ProjectGroupMemberFindUniqueArgs} args - Arguments to find a ProjectGroupMember
     * @example
     * // Get one ProjectGroupMember
     * const projectGroupMember = await prisma.projectGroupMember.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectGroupMemberFindUniqueArgs>(args: SelectSubset<T, ProjectGroupMemberFindUniqueArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectGroupMember that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectGroupMemberFindUniqueOrThrowArgs} args - Arguments to find a ProjectGroupMember
     * @example
     * // Get one ProjectGroupMember
     * const projectGroupMember = await prisma.projectGroupMember.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectGroupMemberFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectGroupMemberFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectGroupMember that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberFindFirstArgs} args - Arguments to find a ProjectGroupMember
     * @example
     * // Get one ProjectGroupMember
     * const projectGroupMember = await prisma.projectGroupMember.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectGroupMemberFindFirstArgs>(args?: SelectSubset<T, ProjectGroupMemberFindFirstArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectGroupMember that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberFindFirstOrThrowArgs} args - Arguments to find a ProjectGroupMember
     * @example
     * // Get one ProjectGroupMember
     * const projectGroupMember = await prisma.projectGroupMember.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectGroupMemberFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectGroupMemberFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectGroupMembers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectGroupMembers
     * const projectGroupMembers = await prisma.projectGroupMember.findMany()
     * 
     * // Get first 10 ProjectGroupMembers
     * const projectGroupMembers = await prisma.projectGroupMember.findMany({ take: 10 })
     * 
     * // Only select the `ProjectGroupMemberId`
     * const projectGroupMemberWithProjectGroupMemberIdOnly = await prisma.projectGroupMember.findMany({ select: { ProjectGroupMemberId: true } })
     * 
     */
    findMany<T extends ProjectGroupMemberFindManyArgs>(args?: SelectSubset<T, ProjectGroupMemberFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectGroupMember.
     * @param {ProjectGroupMemberCreateArgs} args - Arguments to create a ProjectGroupMember.
     * @example
     * // Create one ProjectGroupMember
     * const ProjectGroupMember = await prisma.projectGroupMember.create({
     *   data: {
     *     // ... data to create a ProjectGroupMember
     *   }
     * })
     * 
     */
    create<T extends ProjectGroupMemberCreateArgs>(args: SelectSubset<T, ProjectGroupMemberCreateArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectGroupMembers.
     * @param {ProjectGroupMemberCreateManyArgs} args - Arguments to create many ProjectGroupMembers.
     * @example
     * // Create many ProjectGroupMembers
     * const projectGroupMember = await prisma.projectGroupMember.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectGroupMemberCreateManyArgs>(args?: SelectSubset<T, ProjectGroupMemberCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectGroupMembers and returns the data saved in the database.
     * @param {ProjectGroupMemberCreateManyAndReturnArgs} args - Arguments to create many ProjectGroupMembers.
     * @example
     * // Create many ProjectGroupMembers
     * const projectGroupMember = await prisma.projectGroupMember.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectGroupMembers and only return the `ProjectGroupMemberId`
     * const projectGroupMemberWithProjectGroupMemberIdOnly = await prisma.projectGroupMember.createManyAndReturn({
     *   select: { ProjectGroupMemberId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectGroupMemberCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectGroupMemberCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectGroupMember.
     * @param {ProjectGroupMemberDeleteArgs} args - Arguments to delete one ProjectGroupMember.
     * @example
     * // Delete one ProjectGroupMember
     * const ProjectGroupMember = await prisma.projectGroupMember.delete({
     *   where: {
     *     // ... filter to delete one ProjectGroupMember
     *   }
     * })
     * 
     */
    delete<T extends ProjectGroupMemberDeleteArgs>(args: SelectSubset<T, ProjectGroupMemberDeleteArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectGroupMember.
     * @param {ProjectGroupMemberUpdateArgs} args - Arguments to update one ProjectGroupMember.
     * @example
     * // Update one ProjectGroupMember
     * const projectGroupMember = await prisma.projectGroupMember.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectGroupMemberUpdateArgs>(args: SelectSubset<T, ProjectGroupMemberUpdateArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectGroupMembers.
     * @param {ProjectGroupMemberDeleteManyArgs} args - Arguments to filter ProjectGroupMembers to delete.
     * @example
     * // Delete a few ProjectGroupMembers
     * const { count } = await prisma.projectGroupMember.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectGroupMemberDeleteManyArgs>(args?: SelectSubset<T, ProjectGroupMemberDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectGroupMembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectGroupMembers
     * const projectGroupMember = await prisma.projectGroupMember.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectGroupMemberUpdateManyArgs>(args: SelectSubset<T, ProjectGroupMemberUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectGroupMembers and returns the data updated in the database.
     * @param {ProjectGroupMemberUpdateManyAndReturnArgs} args - Arguments to update many ProjectGroupMembers.
     * @example
     * // Update many ProjectGroupMembers
     * const projectGroupMember = await prisma.projectGroupMember.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectGroupMembers and only return the `ProjectGroupMemberId`
     * const projectGroupMemberWithProjectGroupMemberIdOnly = await prisma.projectGroupMember.updateManyAndReturn({
     *   select: { ProjectGroupMemberId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectGroupMemberUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectGroupMemberUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectGroupMember.
     * @param {ProjectGroupMemberUpsertArgs} args - Arguments to update or create a ProjectGroupMember.
     * @example
     * // Update or create a ProjectGroupMember
     * const projectGroupMember = await prisma.projectGroupMember.upsert({
     *   create: {
     *     // ... data to create a ProjectGroupMember
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectGroupMember we want to update
     *   }
     * })
     */
    upsert<T extends ProjectGroupMemberUpsertArgs>(args: SelectSubset<T, ProjectGroupMemberUpsertArgs<ExtArgs>>): Prisma__ProjectGroupMemberClient<$Result.GetResult<Prisma.$ProjectGroupMemberPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectGroupMembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberCountArgs} args - Arguments to filter ProjectGroupMembers to count.
     * @example
     * // Count the number of ProjectGroupMembers
     * const count = await prisma.projectGroupMember.count({
     *   where: {
     *     // ... the filter for the ProjectGroupMembers we want to count
     *   }
     * })
    **/
    count<T extends ProjectGroupMemberCountArgs>(
      args?: Subset<T, ProjectGroupMemberCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectGroupMemberCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectGroupMember.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectGroupMemberAggregateArgs>(args: Subset<T, ProjectGroupMemberAggregateArgs>): Prisma.PrismaPromise<GetProjectGroupMemberAggregateType<T>>

    /**
     * Group by ProjectGroupMember.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupMemberGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectGroupMemberGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectGroupMemberGroupByArgs['orderBy'] }
        : { orderBy?: ProjectGroupMemberGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectGroupMemberGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupMemberGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectGroupMember model
   */
  readonly fields: ProjectGroupMemberFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectGroupMember.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectGroupMemberClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ProjectGroup<T extends ProjectGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroupDefaultArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectGroupMember model
   */
  interface ProjectGroupMemberFieldRefs {
    readonly ProjectGroupMemberId: FieldRef<"ProjectGroupMember", 'Int'>
    readonly ProjectGroupId: FieldRef<"ProjectGroupMember", 'Int'>
    readonly StudentId: FieldRef<"ProjectGroupMember", 'Int'>
    readonly IsGroupLeader: FieldRef<"ProjectGroupMember", 'Boolean'>
    readonly StudentCGPA: FieldRef<"ProjectGroupMember", 'Float'>
    readonly Description: FieldRef<"ProjectGroupMember", 'String'>
    readonly Created: FieldRef<"ProjectGroupMember", 'DateTime'>
    readonly Modified: FieldRef<"ProjectGroupMember", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectGroupMember findUnique
   */
  export type ProjectGroupMemberFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroupMember to fetch.
     */
    where: ProjectGroupMemberWhereUniqueInput
  }

  /**
   * ProjectGroupMember findUniqueOrThrow
   */
  export type ProjectGroupMemberFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroupMember to fetch.
     */
    where: ProjectGroupMemberWhereUniqueInput
  }

  /**
   * ProjectGroupMember findFirst
   */
  export type ProjectGroupMemberFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroupMember to fetch.
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroupMembers to fetch.
     */
    orderBy?: ProjectGroupMemberOrderByWithRelationInput | ProjectGroupMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectGroupMembers.
     */
    cursor?: ProjectGroupMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroupMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroupMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectGroupMembers.
     */
    distinct?: ProjectGroupMemberScalarFieldEnum | ProjectGroupMemberScalarFieldEnum[]
  }

  /**
   * ProjectGroupMember findFirstOrThrow
   */
  export type ProjectGroupMemberFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroupMember to fetch.
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroupMembers to fetch.
     */
    orderBy?: ProjectGroupMemberOrderByWithRelationInput | ProjectGroupMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectGroupMembers.
     */
    cursor?: ProjectGroupMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroupMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroupMembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectGroupMembers.
     */
    distinct?: ProjectGroupMemberScalarFieldEnum | ProjectGroupMemberScalarFieldEnum[]
  }

  /**
   * ProjectGroupMember findMany
   */
  export type ProjectGroupMemberFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * Filter, which ProjectGroupMembers to fetch.
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectGroupMembers to fetch.
     */
    orderBy?: ProjectGroupMemberOrderByWithRelationInput | ProjectGroupMemberOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectGroupMembers.
     */
    cursor?: ProjectGroupMemberWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectGroupMembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectGroupMembers.
     */
    skip?: number
    distinct?: ProjectGroupMemberScalarFieldEnum | ProjectGroupMemberScalarFieldEnum[]
  }

  /**
   * ProjectGroupMember create
   */
  export type ProjectGroupMemberCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectGroupMember.
     */
    data: XOR<ProjectGroupMemberCreateInput, ProjectGroupMemberUncheckedCreateInput>
  }

  /**
   * ProjectGroupMember createMany
   */
  export type ProjectGroupMemberCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectGroupMembers.
     */
    data: ProjectGroupMemberCreateManyInput | ProjectGroupMemberCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectGroupMember createManyAndReturn
   */
  export type ProjectGroupMemberCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectGroupMembers.
     */
    data: ProjectGroupMemberCreateManyInput | ProjectGroupMemberCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectGroupMember update
   */
  export type ProjectGroupMemberUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectGroupMember.
     */
    data: XOR<ProjectGroupMemberUpdateInput, ProjectGroupMemberUncheckedUpdateInput>
    /**
     * Choose, which ProjectGroupMember to update.
     */
    where: ProjectGroupMemberWhereUniqueInput
  }

  /**
   * ProjectGroupMember updateMany
   */
  export type ProjectGroupMemberUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectGroupMembers.
     */
    data: XOR<ProjectGroupMemberUpdateManyMutationInput, ProjectGroupMemberUncheckedUpdateManyInput>
    /**
     * Filter which ProjectGroupMembers to update
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * Limit how many ProjectGroupMembers to update.
     */
    limit?: number
  }

  /**
   * ProjectGroupMember updateManyAndReturn
   */
  export type ProjectGroupMemberUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * The data used to update ProjectGroupMembers.
     */
    data: XOR<ProjectGroupMemberUpdateManyMutationInput, ProjectGroupMemberUncheckedUpdateManyInput>
    /**
     * Filter which ProjectGroupMembers to update
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * Limit how many ProjectGroupMembers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectGroupMember upsert
   */
  export type ProjectGroupMemberUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectGroupMember to update in case it exists.
     */
    where: ProjectGroupMemberWhereUniqueInput
    /**
     * In case the ProjectGroupMember found by the `where` argument doesn't exist, create a new ProjectGroupMember with this data.
     */
    create: XOR<ProjectGroupMemberCreateInput, ProjectGroupMemberUncheckedCreateInput>
    /**
     * In case the ProjectGroupMember was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectGroupMemberUpdateInput, ProjectGroupMemberUncheckedUpdateInput>
  }

  /**
   * ProjectGroupMember delete
   */
  export type ProjectGroupMemberDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
    /**
     * Filter which ProjectGroupMember to delete.
     */
    where: ProjectGroupMemberWhereUniqueInput
  }

  /**
   * ProjectGroupMember deleteMany
   */
  export type ProjectGroupMemberDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectGroupMembers to delete
     */
    where?: ProjectGroupMemberWhereInput
    /**
     * Limit how many ProjectGroupMembers to delete.
     */
    limit?: number
  }

  /**
   * ProjectGroupMember without action
   */
  export type ProjectGroupMemberDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectGroupMember
     */
    select?: ProjectGroupMemberSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectGroupMember
     */
    omit?: ProjectGroupMemberOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectGroupMemberInclude<ExtArgs> | null
  }


  /**
   * Model ProjectMeeting
   */

  export type AggregateProjectMeeting = {
    _count: ProjectMeetingCountAggregateOutputType | null
    _avg: ProjectMeetingAvgAggregateOutputType | null
    _sum: ProjectMeetingSumAggregateOutputType | null
    _min: ProjectMeetingMinAggregateOutputType | null
    _max: ProjectMeetingMaxAggregateOutputType | null
  }

  export type ProjectMeetingAvgAggregateOutputType = {
    ProjectMeetingId: number | null
    ProjectGroupId: number | null
    GuideStaffId: number | null
  }

  export type ProjectMeetingSumAggregateOutputType = {
    ProjectMeetingId: number | null
    ProjectGroupId: number | null
    GuideStaffId: number | null
  }

  export type ProjectMeetingMinAggregateOutputType = {
    ProjectMeetingId: number | null
    ProjectGroupId: number | null
    GuideStaffId: number | null
    MeetingDateTime: Date | null
    MeetingPurpose: string | null
    MeetingLocation: string | null
    MeetingNotes: string | null
    MeetingStatus: string | null
    MeetingStatusDescription: string | null
    MeetingStatusDatetime: Date | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectMeetingMaxAggregateOutputType = {
    ProjectMeetingId: number | null
    ProjectGroupId: number | null
    GuideStaffId: number | null
    MeetingDateTime: Date | null
    MeetingPurpose: string | null
    MeetingLocation: string | null
    MeetingNotes: string | null
    MeetingStatus: string | null
    MeetingStatusDescription: string | null
    MeetingStatusDatetime: Date | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectMeetingCountAggregateOutputType = {
    ProjectMeetingId: number
    ProjectGroupId: number
    GuideStaffId: number
    MeetingDateTime: number
    MeetingPurpose: number
    MeetingLocation: number
    MeetingNotes: number
    MeetingStatus: number
    MeetingStatusDescription: number
    MeetingStatusDatetime: number
    Description: number
    Created: number
    Modified: number
    _all: number
  }


  export type ProjectMeetingAvgAggregateInputType = {
    ProjectMeetingId?: true
    ProjectGroupId?: true
    GuideStaffId?: true
  }

  export type ProjectMeetingSumAggregateInputType = {
    ProjectMeetingId?: true
    ProjectGroupId?: true
    GuideStaffId?: true
  }

  export type ProjectMeetingMinAggregateInputType = {
    ProjectMeetingId?: true
    ProjectGroupId?: true
    GuideStaffId?: true
    MeetingDateTime?: true
    MeetingPurpose?: true
    MeetingLocation?: true
    MeetingNotes?: true
    MeetingStatus?: true
    MeetingStatusDescription?: true
    MeetingStatusDatetime?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectMeetingMaxAggregateInputType = {
    ProjectMeetingId?: true
    ProjectGroupId?: true
    GuideStaffId?: true
    MeetingDateTime?: true
    MeetingPurpose?: true
    MeetingLocation?: true
    MeetingNotes?: true
    MeetingStatus?: true
    MeetingStatusDescription?: true
    MeetingStatusDatetime?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectMeetingCountAggregateInputType = {
    ProjectMeetingId?: true
    ProjectGroupId?: true
    GuideStaffId?: true
    MeetingDateTime?: true
    MeetingPurpose?: true
    MeetingLocation?: true
    MeetingNotes?: true
    MeetingStatus?: true
    MeetingStatusDescription?: true
    MeetingStatusDatetime?: true
    Description?: true
    Created?: true
    Modified?: true
    _all?: true
  }

  export type ProjectMeetingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectMeeting to aggregate.
     */
    where?: ProjectMeetingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetings to fetch.
     */
    orderBy?: ProjectMeetingOrderByWithRelationInput | ProjectMeetingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectMeetingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectMeetings
    **/
    _count?: true | ProjectMeetingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectMeetingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectMeetingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectMeetingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectMeetingMaxAggregateInputType
  }

  export type GetProjectMeetingAggregateType<T extends ProjectMeetingAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectMeeting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectMeeting[P]>
      : GetScalarType<T[P], AggregateProjectMeeting[P]>
  }




  export type ProjectMeetingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectMeetingWhereInput
    orderBy?: ProjectMeetingOrderByWithAggregationInput | ProjectMeetingOrderByWithAggregationInput[]
    by: ProjectMeetingScalarFieldEnum[] | ProjectMeetingScalarFieldEnum
    having?: ProjectMeetingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectMeetingCountAggregateInputType | true
    _avg?: ProjectMeetingAvgAggregateInputType
    _sum?: ProjectMeetingSumAggregateInputType
    _min?: ProjectMeetingMinAggregateInputType
    _max?: ProjectMeetingMaxAggregateInputType
  }

  export type ProjectMeetingGroupByOutputType = {
    ProjectMeetingId: number
    ProjectGroupId: number
    GuideStaffId: number
    MeetingDateTime: Date
    MeetingPurpose: string
    MeetingLocation: string | null
    MeetingNotes: string | null
    MeetingStatus: string
    MeetingStatusDescription: string | null
    MeetingStatusDatetime: Date | null
    Description: string | null
    Created: Date
    Modified: Date
    _count: ProjectMeetingCountAggregateOutputType | null
    _avg: ProjectMeetingAvgAggregateOutputType | null
    _sum: ProjectMeetingSumAggregateOutputType | null
    _min: ProjectMeetingMinAggregateOutputType | null
    _max: ProjectMeetingMaxAggregateOutputType | null
  }

  type GetProjectMeetingGroupByPayload<T extends ProjectMeetingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectMeetingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectMeetingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectMeetingGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectMeetingGroupByOutputType[P]>
        }
      >
    >


  export type ProjectMeetingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectMeetingId?: boolean
    ProjectGroupId?: boolean
    GuideStaffId?: boolean
    MeetingDateTime?: boolean
    MeetingPurpose?: boolean
    MeetingLocation?: boolean
    MeetingNotes?: boolean
    MeetingStatus?: boolean
    MeetingStatusDescription?: boolean
    MeetingStatusDatetime?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    GuideStaff?: boolean | StaffDefaultArgs<ExtArgs>
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Attendances?: boolean | ProjectMeeting$AttendancesArgs<ExtArgs>
    _count?: boolean | ProjectMeetingCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectMeeting"]>

  export type ProjectMeetingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectMeetingId?: boolean
    ProjectGroupId?: boolean
    GuideStaffId?: boolean
    MeetingDateTime?: boolean
    MeetingPurpose?: boolean
    MeetingLocation?: boolean
    MeetingNotes?: boolean
    MeetingStatus?: boolean
    MeetingStatusDescription?: boolean
    MeetingStatusDatetime?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    GuideStaff?: boolean | StaffDefaultArgs<ExtArgs>
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectMeeting"]>

  export type ProjectMeetingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectMeetingId?: boolean
    ProjectGroupId?: boolean
    GuideStaffId?: boolean
    MeetingDateTime?: boolean
    MeetingPurpose?: boolean
    MeetingLocation?: boolean
    MeetingNotes?: boolean
    MeetingStatus?: boolean
    MeetingStatusDescription?: boolean
    MeetingStatusDatetime?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    GuideStaff?: boolean | StaffDefaultArgs<ExtArgs>
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectMeeting"]>

  export type ProjectMeetingSelectScalar = {
    ProjectMeetingId?: boolean
    ProjectGroupId?: boolean
    GuideStaffId?: boolean
    MeetingDateTime?: boolean
    MeetingPurpose?: boolean
    MeetingLocation?: boolean
    MeetingNotes?: boolean
    MeetingStatus?: boolean
    MeetingStatusDescription?: boolean
    MeetingStatusDatetime?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
  }

  export type ProjectMeetingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ProjectMeetingId" | "ProjectGroupId" | "GuideStaffId" | "MeetingDateTime" | "MeetingPurpose" | "MeetingLocation" | "MeetingNotes" | "MeetingStatus" | "MeetingStatusDescription" | "MeetingStatusDatetime" | "Description" | "Created" | "Modified", ExtArgs["result"]["projectMeeting"]>
  export type ProjectMeetingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GuideStaff?: boolean | StaffDefaultArgs<ExtArgs>
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Attendances?: boolean | ProjectMeeting$AttendancesArgs<ExtArgs>
    _count?: boolean | ProjectMeetingCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjectMeetingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GuideStaff?: boolean | StaffDefaultArgs<ExtArgs>
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }
  export type ProjectMeetingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GuideStaff?: boolean | StaffDefaultArgs<ExtArgs>
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }

  export type $ProjectMeetingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectMeeting"
    objects: {
      GuideStaff: Prisma.$StaffPayload<ExtArgs>
      ProjectGroup: Prisma.$ProjectGroupPayload<ExtArgs>
      Attendances: Prisma.$ProjectMeetingAttendancePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      ProjectMeetingId: number
      ProjectGroupId: number
      GuideStaffId: number
      MeetingDateTime: Date
      MeetingPurpose: string
      MeetingLocation: string | null
      MeetingNotes: string | null
      MeetingStatus: string
      MeetingStatusDescription: string | null
      MeetingStatusDatetime: Date | null
      Description: string | null
      Created: Date
      Modified: Date
    }, ExtArgs["result"]["projectMeeting"]>
    composites: {}
  }

  type ProjectMeetingGetPayload<S extends boolean | null | undefined | ProjectMeetingDefaultArgs> = $Result.GetResult<Prisma.$ProjectMeetingPayload, S>

  type ProjectMeetingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectMeetingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectMeetingCountAggregateInputType | true
    }

  export interface ProjectMeetingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectMeeting'], meta: { name: 'ProjectMeeting' } }
    /**
     * Find zero or one ProjectMeeting that matches the filter.
     * @param {ProjectMeetingFindUniqueArgs} args - Arguments to find a ProjectMeeting
     * @example
     * // Get one ProjectMeeting
     * const projectMeeting = await prisma.projectMeeting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectMeetingFindUniqueArgs>(args: SelectSubset<T, ProjectMeetingFindUniqueArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectMeeting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectMeetingFindUniqueOrThrowArgs} args - Arguments to find a ProjectMeeting
     * @example
     * // Get one ProjectMeeting
     * const projectMeeting = await prisma.projectMeeting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectMeetingFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectMeetingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectMeeting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingFindFirstArgs} args - Arguments to find a ProjectMeeting
     * @example
     * // Get one ProjectMeeting
     * const projectMeeting = await prisma.projectMeeting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectMeetingFindFirstArgs>(args?: SelectSubset<T, ProjectMeetingFindFirstArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectMeeting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingFindFirstOrThrowArgs} args - Arguments to find a ProjectMeeting
     * @example
     * // Get one ProjectMeeting
     * const projectMeeting = await prisma.projectMeeting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectMeetingFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectMeetingFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectMeetings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectMeetings
     * const projectMeetings = await prisma.projectMeeting.findMany()
     * 
     * // Get first 10 ProjectMeetings
     * const projectMeetings = await prisma.projectMeeting.findMany({ take: 10 })
     * 
     * // Only select the `ProjectMeetingId`
     * const projectMeetingWithProjectMeetingIdOnly = await prisma.projectMeeting.findMany({ select: { ProjectMeetingId: true } })
     * 
     */
    findMany<T extends ProjectMeetingFindManyArgs>(args?: SelectSubset<T, ProjectMeetingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectMeeting.
     * @param {ProjectMeetingCreateArgs} args - Arguments to create a ProjectMeeting.
     * @example
     * // Create one ProjectMeeting
     * const ProjectMeeting = await prisma.projectMeeting.create({
     *   data: {
     *     // ... data to create a ProjectMeeting
     *   }
     * })
     * 
     */
    create<T extends ProjectMeetingCreateArgs>(args: SelectSubset<T, ProjectMeetingCreateArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectMeetings.
     * @param {ProjectMeetingCreateManyArgs} args - Arguments to create many ProjectMeetings.
     * @example
     * // Create many ProjectMeetings
     * const projectMeeting = await prisma.projectMeeting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectMeetingCreateManyArgs>(args?: SelectSubset<T, ProjectMeetingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectMeetings and returns the data saved in the database.
     * @param {ProjectMeetingCreateManyAndReturnArgs} args - Arguments to create many ProjectMeetings.
     * @example
     * // Create many ProjectMeetings
     * const projectMeeting = await prisma.projectMeeting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectMeetings and only return the `ProjectMeetingId`
     * const projectMeetingWithProjectMeetingIdOnly = await prisma.projectMeeting.createManyAndReturn({
     *   select: { ProjectMeetingId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectMeetingCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectMeetingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectMeeting.
     * @param {ProjectMeetingDeleteArgs} args - Arguments to delete one ProjectMeeting.
     * @example
     * // Delete one ProjectMeeting
     * const ProjectMeeting = await prisma.projectMeeting.delete({
     *   where: {
     *     // ... filter to delete one ProjectMeeting
     *   }
     * })
     * 
     */
    delete<T extends ProjectMeetingDeleteArgs>(args: SelectSubset<T, ProjectMeetingDeleteArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectMeeting.
     * @param {ProjectMeetingUpdateArgs} args - Arguments to update one ProjectMeeting.
     * @example
     * // Update one ProjectMeeting
     * const projectMeeting = await prisma.projectMeeting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectMeetingUpdateArgs>(args: SelectSubset<T, ProjectMeetingUpdateArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectMeetings.
     * @param {ProjectMeetingDeleteManyArgs} args - Arguments to filter ProjectMeetings to delete.
     * @example
     * // Delete a few ProjectMeetings
     * const { count } = await prisma.projectMeeting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectMeetingDeleteManyArgs>(args?: SelectSubset<T, ProjectMeetingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectMeetings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectMeetings
     * const projectMeeting = await prisma.projectMeeting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectMeetingUpdateManyArgs>(args: SelectSubset<T, ProjectMeetingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectMeetings and returns the data updated in the database.
     * @param {ProjectMeetingUpdateManyAndReturnArgs} args - Arguments to update many ProjectMeetings.
     * @example
     * // Update many ProjectMeetings
     * const projectMeeting = await prisma.projectMeeting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectMeetings and only return the `ProjectMeetingId`
     * const projectMeetingWithProjectMeetingIdOnly = await prisma.projectMeeting.updateManyAndReturn({
     *   select: { ProjectMeetingId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectMeetingUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectMeetingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectMeeting.
     * @param {ProjectMeetingUpsertArgs} args - Arguments to update or create a ProjectMeeting.
     * @example
     * // Update or create a ProjectMeeting
     * const projectMeeting = await prisma.projectMeeting.upsert({
     *   create: {
     *     // ... data to create a ProjectMeeting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectMeeting we want to update
     *   }
     * })
     */
    upsert<T extends ProjectMeetingUpsertArgs>(args: SelectSubset<T, ProjectMeetingUpsertArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectMeetings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingCountArgs} args - Arguments to filter ProjectMeetings to count.
     * @example
     * // Count the number of ProjectMeetings
     * const count = await prisma.projectMeeting.count({
     *   where: {
     *     // ... the filter for the ProjectMeetings we want to count
     *   }
     * })
    **/
    count<T extends ProjectMeetingCountArgs>(
      args?: Subset<T, ProjectMeetingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectMeetingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectMeeting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectMeetingAggregateArgs>(args: Subset<T, ProjectMeetingAggregateArgs>): Prisma.PrismaPromise<GetProjectMeetingAggregateType<T>>

    /**
     * Group by ProjectMeeting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectMeetingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectMeetingGroupByArgs['orderBy'] }
        : { orderBy?: ProjectMeetingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectMeetingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectMeetingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectMeeting model
   */
  readonly fields: ProjectMeetingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectMeeting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectMeetingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    GuideStaff<T extends StaffDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StaffDefaultArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    ProjectGroup<T extends ProjectGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroupDefaultArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Attendances<T extends ProjectMeeting$AttendancesArgs<ExtArgs> = {}>(args?: Subset<T, ProjectMeeting$AttendancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectMeeting model
   */
  interface ProjectMeetingFieldRefs {
    readonly ProjectMeetingId: FieldRef<"ProjectMeeting", 'Int'>
    readonly ProjectGroupId: FieldRef<"ProjectMeeting", 'Int'>
    readonly GuideStaffId: FieldRef<"ProjectMeeting", 'Int'>
    readonly MeetingDateTime: FieldRef<"ProjectMeeting", 'DateTime'>
    readonly MeetingPurpose: FieldRef<"ProjectMeeting", 'String'>
    readonly MeetingLocation: FieldRef<"ProjectMeeting", 'String'>
    readonly MeetingNotes: FieldRef<"ProjectMeeting", 'String'>
    readonly MeetingStatus: FieldRef<"ProjectMeeting", 'String'>
    readonly MeetingStatusDescription: FieldRef<"ProjectMeeting", 'String'>
    readonly MeetingStatusDatetime: FieldRef<"ProjectMeeting", 'DateTime'>
    readonly Description: FieldRef<"ProjectMeeting", 'String'>
    readonly Created: FieldRef<"ProjectMeeting", 'DateTime'>
    readonly Modified: FieldRef<"ProjectMeeting", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectMeeting findUnique
   */
  export type ProjectMeetingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeeting to fetch.
     */
    where: ProjectMeetingWhereUniqueInput
  }

  /**
   * ProjectMeeting findUniqueOrThrow
   */
  export type ProjectMeetingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeeting to fetch.
     */
    where: ProjectMeetingWhereUniqueInput
  }

  /**
   * ProjectMeeting findFirst
   */
  export type ProjectMeetingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeeting to fetch.
     */
    where?: ProjectMeetingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetings to fetch.
     */
    orderBy?: ProjectMeetingOrderByWithRelationInput | ProjectMeetingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectMeetings.
     */
    cursor?: ProjectMeetingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectMeetings.
     */
    distinct?: ProjectMeetingScalarFieldEnum | ProjectMeetingScalarFieldEnum[]
  }

  /**
   * ProjectMeeting findFirstOrThrow
   */
  export type ProjectMeetingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeeting to fetch.
     */
    where?: ProjectMeetingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetings to fetch.
     */
    orderBy?: ProjectMeetingOrderByWithRelationInput | ProjectMeetingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectMeetings.
     */
    cursor?: ProjectMeetingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectMeetings.
     */
    distinct?: ProjectMeetingScalarFieldEnum | ProjectMeetingScalarFieldEnum[]
  }

  /**
   * ProjectMeeting findMany
   */
  export type ProjectMeetingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeetings to fetch.
     */
    where?: ProjectMeetingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetings to fetch.
     */
    orderBy?: ProjectMeetingOrderByWithRelationInput | ProjectMeetingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectMeetings.
     */
    cursor?: ProjectMeetingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetings.
     */
    skip?: number
    distinct?: ProjectMeetingScalarFieldEnum | ProjectMeetingScalarFieldEnum[]
  }

  /**
   * ProjectMeeting create
   */
  export type ProjectMeetingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectMeeting.
     */
    data: XOR<ProjectMeetingCreateInput, ProjectMeetingUncheckedCreateInput>
  }

  /**
   * ProjectMeeting createMany
   */
  export type ProjectMeetingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectMeetings.
     */
    data: ProjectMeetingCreateManyInput | ProjectMeetingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectMeeting createManyAndReturn
   */
  export type ProjectMeetingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectMeetings.
     */
    data: ProjectMeetingCreateManyInput | ProjectMeetingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectMeeting update
   */
  export type ProjectMeetingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectMeeting.
     */
    data: XOR<ProjectMeetingUpdateInput, ProjectMeetingUncheckedUpdateInput>
    /**
     * Choose, which ProjectMeeting to update.
     */
    where: ProjectMeetingWhereUniqueInput
  }

  /**
   * ProjectMeeting updateMany
   */
  export type ProjectMeetingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectMeetings.
     */
    data: XOR<ProjectMeetingUpdateManyMutationInput, ProjectMeetingUncheckedUpdateManyInput>
    /**
     * Filter which ProjectMeetings to update
     */
    where?: ProjectMeetingWhereInput
    /**
     * Limit how many ProjectMeetings to update.
     */
    limit?: number
  }

  /**
   * ProjectMeeting updateManyAndReturn
   */
  export type ProjectMeetingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * The data used to update ProjectMeetings.
     */
    data: XOR<ProjectMeetingUpdateManyMutationInput, ProjectMeetingUncheckedUpdateManyInput>
    /**
     * Filter which ProjectMeetings to update
     */
    where?: ProjectMeetingWhereInput
    /**
     * Limit how many ProjectMeetings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectMeeting upsert
   */
  export type ProjectMeetingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectMeeting to update in case it exists.
     */
    where: ProjectMeetingWhereUniqueInput
    /**
     * In case the ProjectMeeting found by the `where` argument doesn't exist, create a new ProjectMeeting with this data.
     */
    create: XOR<ProjectMeetingCreateInput, ProjectMeetingUncheckedCreateInput>
    /**
     * In case the ProjectMeeting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectMeetingUpdateInput, ProjectMeetingUncheckedUpdateInput>
  }

  /**
   * ProjectMeeting delete
   */
  export type ProjectMeetingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
    /**
     * Filter which ProjectMeeting to delete.
     */
    where: ProjectMeetingWhereUniqueInput
  }

  /**
   * ProjectMeeting deleteMany
   */
  export type ProjectMeetingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectMeetings to delete
     */
    where?: ProjectMeetingWhereInput
    /**
     * Limit how many ProjectMeetings to delete.
     */
    limit?: number
  }

  /**
   * ProjectMeeting.Attendances
   */
  export type ProjectMeeting$AttendancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    where?: ProjectMeetingAttendanceWhereInput
    orderBy?: ProjectMeetingAttendanceOrderByWithRelationInput | ProjectMeetingAttendanceOrderByWithRelationInput[]
    cursor?: ProjectMeetingAttendanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectMeetingAttendanceScalarFieldEnum | ProjectMeetingAttendanceScalarFieldEnum[]
  }

  /**
   * ProjectMeeting without action
   */
  export type ProjectMeetingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeeting
     */
    select?: ProjectMeetingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeeting
     */
    omit?: ProjectMeetingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingInclude<ExtArgs> | null
  }


  /**
   * Model ProjectMeetingAttendance
   */

  export type AggregateProjectMeetingAttendance = {
    _count: ProjectMeetingAttendanceCountAggregateOutputType | null
    _avg: ProjectMeetingAttendanceAvgAggregateOutputType | null
    _sum: ProjectMeetingAttendanceSumAggregateOutputType | null
    _min: ProjectMeetingAttendanceMinAggregateOutputType | null
    _max: ProjectMeetingAttendanceMaxAggregateOutputType | null
  }

  export type ProjectMeetingAttendanceAvgAggregateOutputType = {
    ProjectMeetingAttendanceId: number | null
    ProjectMeetingId: number | null
    StudentId: number | null
  }

  export type ProjectMeetingAttendanceSumAggregateOutputType = {
    ProjectMeetingAttendanceId: number | null
    ProjectMeetingId: number | null
    StudentId: number | null
  }

  export type ProjectMeetingAttendanceMinAggregateOutputType = {
    ProjectMeetingAttendanceId: number | null
    ProjectMeetingId: number | null
    StudentId: number | null
    IsPresent: boolean | null
    AttendanceRemarks: string | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectMeetingAttendanceMaxAggregateOutputType = {
    ProjectMeetingAttendanceId: number | null
    ProjectMeetingId: number | null
    StudentId: number | null
    IsPresent: boolean | null
    AttendanceRemarks: string | null
    Description: string | null
    Created: Date | null
    Modified: Date | null
  }

  export type ProjectMeetingAttendanceCountAggregateOutputType = {
    ProjectMeetingAttendanceId: number
    ProjectMeetingId: number
    StudentId: number
    IsPresent: number
    AttendanceRemarks: number
    Description: number
    Created: number
    Modified: number
    _all: number
  }


  export type ProjectMeetingAttendanceAvgAggregateInputType = {
    ProjectMeetingAttendanceId?: true
    ProjectMeetingId?: true
    StudentId?: true
  }

  export type ProjectMeetingAttendanceSumAggregateInputType = {
    ProjectMeetingAttendanceId?: true
    ProjectMeetingId?: true
    StudentId?: true
  }

  export type ProjectMeetingAttendanceMinAggregateInputType = {
    ProjectMeetingAttendanceId?: true
    ProjectMeetingId?: true
    StudentId?: true
    IsPresent?: true
    AttendanceRemarks?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectMeetingAttendanceMaxAggregateInputType = {
    ProjectMeetingAttendanceId?: true
    ProjectMeetingId?: true
    StudentId?: true
    IsPresent?: true
    AttendanceRemarks?: true
    Description?: true
    Created?: true
    Modified?: true
  }

  export type ProjectMeetingAttendanceCountAggregateInputType = {
    ProjectMeetingAttendanceId?: true
    ProjectMeetingId?: true
    StudentId?: true
    IsPresent?: true
    AttendanceRemarks?: true
    Description?: true
    Created?: true
    Modified?: true
    _all?: true
  }

  export type ProjectMeetingAttendanceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectMeetingAttendance to aggregate.
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetingAttendances to fetch.
     */
    orderBy?: ProjectMeetingAttendanceOrderByWithRelationInput | ProjectMeetingAttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectMeetingAttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetingAttendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetingAttendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectMeetingAttendances
    **/
    _count?: true | ProjectMeetingAttendanceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectMeetingAttendanceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectMeetingAttendanceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectMeetingAttendanceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectMeetingAttendanceMaxAggregateInputType
  }

  export type GetProjectMeetingAttendanceAggregateType<T extends ProjectMeetingAttendanceAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectMeetingAttendance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectMeetingAttendance[P]>
      : GetScalarType<T[P], AggregateProjectMeetingAttendance[P]>
  }




  export type ProjectMeetingAttendanceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectMeetingAttendanceWhereInput
    orderBy?: ProjectMeetingAttendanceOrderByWithAggregationInput | ProjectMeetingAttendanceOrderByWithAggregationInput[]
    by: ProjectMeetingAttendanceScalarFieldEnum[] | ProjectMeetingAttendanceScalarFieldEnum
    having?: ProjectMeetingAttendanceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectMeetingAttendanceCountAggregateInputType | true
    _avg?: ProjectMeetingAttendanceAvgAggregateInputType
    _sum?: ProjectMeetingAttendanceSumAggregateInputType
    _min?: ProjectMeetingAttendanceMinAggregateInputType
    _max?: ProjectMeetingAttendanceMaxAggregateInputType
  }

  export type ProjectMeetingAttendanceGroupByOutputType = {
    ProjectMeetingAttendanceId: number
    ProjectMeetingId: number
    StudentId: number
    IsPresent: boolean
    AttendanceRemarks: string | null
    Description: string | null
    Created: Date
    Modified: Date
    _count: ProjectMeetingAttendanceCountAggregateOutputType | null
    _avg: ProjectMeetingAttendanceAvgAggregateOutputType | null
    _sum: ProjectMeetingAttendanceSumAggregateOutputType | null
    _min: ProjectMeetingAttendanceMinAggregateOutputType | null
    _max: ProjectMeetingAttendanceMaxAggregateOutputType | null
  }

  type GetProjectMeetingAttendanceGroupByPayload<T extends ProjectMeetingAttendanceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectMeetingAttendanceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectMeetingAttendanceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectMeetingAttendanceGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectMeetingAttendanceGroupByOutputType[P]>
        }
      >
    >


  export type ProjectMeetingAttendanceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectMeetingAttendanceId?: boolean
    ProjectMeetingId?: boolean
    StudentId?: boolean
    IsPresent?: boolean
    AttendanceRemarks?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ProjectMeeting?: boolean | ProjectMeetingDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectMeetingAttendance"]>

  export type ProjectMeetingAttendanceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectMeetingAttendanceId?: boolean
    ProjectMeetingId?: boolean
    StudentId?: boolean
    IsPresent?: boolean
    AttendanceRemarks?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ProjectMeeting?: boolean | ProjectMeetingDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectMeetingAttendance"]>

  export type ProjectMeetingAttendanceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ProjectMeetingAttendanceId?: boolean
    ProjectMeetingId?: boolean
    StudentId?: boolean
    IsPresent?: boolean
    AttendanceRemarks?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
    ProjectMeeting?: boolean | ProjectMeetingDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectMeetingAttendance"]>

  export type ProjectMeetingAttendanceSelectScalar = {
    ProjectMeetingAttendanceId?: boolean
    ProjectMeetingId?: boolean
    StudentId?: boolean
    IsPresent?: boolean
    AttendanceRemarks?: boolean
    Description?: boolean
    Created?: boolean
    Modified?: boolean
  }

  export type ProjectMeetingAttendanceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ProjectMeetingAttendanceId" | "ProjectMeetingId" | "StudentId" | "IsPresent" | "AttendanceRemarks" | "Description" | "Created" | "Modified", ExtArgs["result"]["projectMeetingAttendance"]>
  export type ProjectMeetingAttendanceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectMeeting?: boolean | ProjectMeetingDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type ProjectMeetingAttendanceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectMeeting?: boolean | ProjectMeetingDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type ProjectMeetingAttendanceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectMeeting?: boolean | ProjectMeetingDefaultArgs<ExtArgs>
    Student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $ProjectMeetingAttendancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectMeetingAttendance"
    objects: {
      ProjectMeeting: Prisma.$ProjectMeetingPayload<ExtArgs>
      Student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      ProjectMeetingAttendanceId: number
      ProjectMeetingId: number
      StudentId: number
      IsPresent: boolean
      AttendanceRemarks: string | null
      Description: string | null
      Created: Date
      Modified: Date
    }, ExtArgs["result"]["projectMeetingAttendance"]>
    composites: {}
  }

  type ProjectMeetingAttendanceGetPayload<S extends boolean | null | undefined | ProjectMeetingAttendanceDefaultArgs> = $Result.GetResult<Prisma.$ProjectMeetingAttendancePayload, S>

  type ProjectMeetingAttendanceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectMeetingAttendanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectMeetingAttendanceCountAggregateInputType | true
    }

  export interface ProjectMeetingAttendanceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectMeetingAttendance'], meta: { name: 'ProjectMeetingAttendance' } }
    /**
     * Find zero or one ProjectMeetingAttendance that matches the filter.
     * @param {ProjectMeetingAttendanceFindUniqueArgs} args - Arguments to find a ProjectMeetingAttendance
     * @example
     * // Get one ProjectMeetingAttendance
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectMeetingAttendanceFindUniqueArgs>(args: SelectSubset<T, ProjectMeetingAttendanceFindUniqueArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectMeetingAttendance that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectMeetingAttendanceFindUniqueOrThrowArgs} args - Arguments to find a ProjectMeetingAttendance
     * @example
     * // Get one ProjectMeetingAttendance
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectMeetingAttendanceFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectMeetingAttendanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectMeetingAttendance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceFindFirstArgs} args - Arguments to find a ProjectMeetingAttendance
     * @example
     * // Get one ProjectMeetingAttendance
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectMeetingAttendanceFindFirstArgs>(args?: SelectSubset<T, ProjectMeetingAttendanceFindFirstArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectMeetingAttendance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceFindFirstOrThrowArgs} args - Arguments to find a ProjectMeetingAttendance
     * @example
     * // Get one ProjectMeetingAttendance
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectMeetingAttendanceFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectMeetingAttendanceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectMeetingAttendances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectMeetingAttendances
     * const projectMeetingAttendances = await prisma.projectMeetingAttendance.findMany()
     * 
     * // Get first 10 ProjectMeetingAttendances
     * const projectMeetingAttendances = await prisma.projectMeetingAttendance.findMany({ take: 10 })
     * 
     * // Only select the `ProjectMeetingAttendanceId`
     * const projectMeetingAttendanceWithProjectMeetingAttendanceIdOnly = await prisma.projectMeetingAttendance.findMany({ select: { ProjectMeetingAttendanceId: true } })
     * 
     */
    findMany<T extends ProjectMeetingAttendanceFindManyArgs>(args?: SelectSubset<T, ProjectMeetingAttendanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectMeetingAttendance.
     * @param {ProjectMeetingAttendanceCreateArgs} args - Arguments to create a ProjectMeetingAttendance.
     * @example
     * // Create one ProjectMeetingAttendance
     * const ProjectMeetingAttendance = await prisma.projectMeetingAttendance.create({
     *   data: {
     *     // ... data to create a ProjectMeetingAttendance
     *   }
     * })
     * 
     */
    create<T extends ProjectMeetingAttendanceCreateArgs>(args: SelectSubset<T, ProjectMeetingAttendanceCreateArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectMeetingAttendances.
     * @param {ProjectMeetingAttendanceCreateManyArgs} args - Arguments to create many ProjectMeetingAttendances.
     * @example
     * // Create many ProjectMeetingAttendances
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectMeetingAttendanceCreateManyArgs>(args?: SelectSubset<T, ProjectMeetingAttendanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectMeetingAttendances and returns the data saved in the database.
     * @param {ProjectMeetingAttendanceCreateManyAndReturnArgs} args - Arguments to create many ProjectMeetingAttendances.
     * @example
     * // Create many ProjectMeetingAttendances
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectMeetingAttendances and only return the `ProjectMeetingAttendanceId`
     * const projectMeetingAttendanceWithProjectMeetingAttendanceIdOnly = await prisma.projectMeetingAttendance.createManyAndReturn({
     *   select: { ProjectMeetingAttendanceId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectMeetingAttendanceCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectMeetingAttendanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectMeetingAttendance.
     * @param {ProjectMeetingAttendanceDeleteArgs} args - Arguments to delete one ProjectMeetingAttendance.
     * @example
     * // Delete one ProjectMeetingAttendance
     * const ProjectMeetingAttendance = await prisma.projectMeetingAttendance.delete({
     *   where: {
     *     // ... filter to delete one ProjectMeetingAttendance
     *   }
     * })
     * 
     */
    delete<T extends ProjectMeetingAttendanceDeleteArgs>(args: SelectSubset<T, ProjectMeetingAttendanceDeleteArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectMeetingAttendance.
     * @param {ProjectMeetingAttendanceUpdateArgs} args - Arguments to update one ProjectMeetingAttendance.
     * @example
     * // Update one ProjectMeetingAttendance
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectMeetingAttendanceUpdateArgs>(args: SelectSubset<T, ProjectMeetingAttendanceUpdateArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectMeetingAttendances.
     * @param {ProjectMeetingAttendanceDeleteManyArgs} args - Arguments to filter ProjectMeetingAttendances to delete.
     * @example
     * // Delete a few ProjectMeetingAttendances
     * const { count } = await prisma.projectMeetingAttendance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectMeetingAttendanceDeleteManyArgs>(args?: SelectSubset<T, ProjectMeetingAttendanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectMeetingAttendances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectMeetingAttendances
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectMeetingAttendanceUpdateManyArgs>(args: SelectSubset<T, ProjectMeetingAttendanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectMeetingAttendances and returns the data updated in the database.
     * @param {ProjectMeetingAttendanceUpdateManyAndReturnArgs} args - Arguments to update many ProjectMeetingAttendances.
     * @example
     * // Update many ProjectMeetingAttendances
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectMeetingAttendances and only return the `ProjectMeetingAttendanceId`
     * const projectMeetingAttendanceWithProjectMeetingAttendanceIdOnly = await prisma.projectMeetingAttendance.updateManyAndReturn({
     *   select: { ProjectMeetingAttendanceId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectMeetingAttendanceUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectMeetingAttendanceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectMeetingAttendance.
     * @param {ProjectMeetingAttendanceUpsertArgs} args - Arguments to update or create a ProjectMeetingAttendance.
     * @example
     * // Update or create a ProjectMeetingAttendance
     * const projectMeetingAttendance = await prisma.projectMeetingAttendance.upsert({
     *   create: {
     *     // ... data to create a ProjectMeetingAttendance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectMeetingAttendance we want to update
     *   }
     * })
     */
    upsert<T extends ProjectMeetingAttendanceUpsertArgs>(args: SelectSubset<T, ProjectMeetingAttendanceUpsertArgs<ExtArgs>>): Prisma__ProjectMeetingAttendanceClient<$Result.GetResult<Prisma.$ProjectMeetingAttendancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectMeetingAttendances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceCountArgs} args - Arguments to filter ProjectMeetingAttendances to count.
     * @example
     * // Count the number of ProjectMeetingAttendances
     * const count = await prisma.projectMeetingAttendance.count({
     *   where: {
     *     // ... the filter for the ProjectMeetingAttendances we want to count
     *   }
     * })
    **/
    count<T extends ProjectMeetingAttendanceCountArgs>(
      args?: Subset<T, ProjectMeetingAttendanceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectMeetingAttendanceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectMeetingAttendance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectMeetingAttendanceAggregateArgs>(args: Subset<T, ProjectMeetingAttendanceAggregateArgs>): Prisma.PrismaPromise<GetProjectMeetingAttendanceAggregateType<T>>

    /**
     * Group by ProjectMeetingAttendance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectMeetingAttendanceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectMeetingAttendanceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectMeetingAttendanceGroupByArgs['orderBy'] }
        : { orderBy?: ProjectMeetingAttendanceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectMeetingAttendanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectMeetingAttendanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectMeetingAttendance model
   */
  readonly fields: ProjectMeetingAttendanceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectMeetingAttendance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectMeetingAttendanceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ProjectMeeting<T extends ProjectMeetingDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectMeetingDefaultArgs<ExtArgs>>): Prisma__ProjectMeetingClient<$Result.GetResult<Prisma.$ProjectMeetingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectMeetingAttendance model
   */
  interface ProjectMeetingAttendanceFieldRefs {
    readonly ProjectMeetingAttendanceId: FieldRef<"ProjectMeetingAttendance", 'Int'>
    readonly ProjectMeetingId: FieldRef<"ProjectMeetingAttendance", 'Int'>
    readonly StudentId: FieldRef<"ProjectMeetingAttendance", 'Int'>
    readonly IsPresent: FieldRef<"ProjectMeetingAttendance", 'Boolean'>
    readonly AttendanceRemarks: FieldRef<"ProjectMeetingAttendance", 'String'>
    readonly Description: FieldRef<"ProjectMeetingAttendance", 'String'>
    readonly Created: FieldRef<"ProjectMeetingAttendance", 'DateTime'>
    readonly Modified: FieldRef<"ProjectMeetingAttendance", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectMeetingAttendance findUnique
   */
  export type ProjectMeetingAttendanceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeetingAttendance to fetch.
     */
    where: ProjectMeetingAttendanceWhereUniqueInput
  }

  /**
   * ProjectMeetingAttendance findUniqueOrThrow
   */
  export type ProjectMeetingAttendanceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeetingAttendance to fetch.
     */
    where: ProjectMeetingAttendanceWhereUniqueInput
  }

  /**
   * ProjectMeetingAttendance findFirst
   */
  export type ProjectMeetingAttendanceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeetingAttendance to fetch.
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetingAttendances to fetch.
     */
    orderBy?: ProjectMeetingAttendanceOrderByWithRelationInput | ProjectMeetingAttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectMeetingAttendances.
     */
    cursor?: ProjectMeetingAttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetingAttendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetingAttendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectMeetingAttendances.
     */
    distinct?: ProjectMeetingAttendanceScalarFieldEnum | ProjectMeetingAttendanceScalarFieldEnum[]
  }

  /**
   * ProjectMeetingAttendance findFirstOrThrow
   */
  export type ProjectMeetingAttendanceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeetingAttendance to fetch.
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetingAttendances to fetch.
     */
    orderBy?: ProjectMeetingAttendanceOrderByWithRelationInput | ProjectMeetingAttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectMeetingAttendances.
     */
    cursor?: ProjectMeetingAttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetingAttendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetingAttendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectMeetingAttendances.
     */
    distinct?: ProjectMeetingAttendanceScalarFieldEnum | ProjectMeetingAttendanceScalarFieldEnum[]
  }

  /**
   * ProjectMeetingAttendance findMany
   */
  export type ProjectMeetingAttendanceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectMeetingAttendances to fetch.
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectMeetingAttendances to fetch.
     */
    orderBy?: ProjectMeetingAttendanceOrderByWithRelationInput | ProjectMeetingAttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectMeetingAttendances.
     */
    cursor?: ProjectMeetingAttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectMeetingAttendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectMeetingAttendances.
     */
    skip?: number
    distinct?: ProjectMeetingAttendanceScalarFieldEnum | ProjectMeetingAttendanceScalarFieldEnum[]
  }

  /**
   * ProjectMeetingAttendance create
   */
  export type ProjectMeetingAttendanceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectMeetingAttendance.
     */
    data: XOR<ProjectMeetingAttendanceCreateInput, ProjectMeetingAttendanceUncheckedCreateInput>
  }

  /**
   * ProjectMeetingAttendance createMany
   */
  export type ProjectMeetingAttendanceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectMeetingAttendances.
     */
    data: ProjectMeetingAttendanceCreateManyInput | ProjectMeetingAttendanceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectMeetingAttendance createManyAndReturn
   */
  export type ProjectMeetingAttendanceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectMeetingAttendances.
     */
    data: ProjectMeetingAttendanceCreateManyInput | ProjectMeetingAttendanceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectMeetingAttendance update
   */
  export type ProjectMeetingAttendanceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectMeetingAttendance.
     */
    data: XOR<ProjectMeetingAttendanceUpdateInput, ProjectMeetingAttendanceUncheckedUpdateInput>
    /**
     * Choose, which ProjectMeetingAttendance to update.
     */
    where: ProjectMeetingAttendanceWhereUniqueInput
  }

  /**
   * ProjectMeetingAttendance updateMany
   */
  export type ProjectMeetingAttendanceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectMeetingAttendances.
     */
    data: XOR<ProjectMeetingAttendanceUpdateManyMutationInput, ProjectMeetingAttendanceUncheckedUpdateManyInput>
    /**
     * Filter which ProjectMeetingAttendances to update
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * Limit how many ProjectMeetingAttendances to update.
     */
    limit?: number
  }

  /**
   * ProjectMeetingAttendance updateManyAndReturn
   */
  export type ProjectMeetingAttendanceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * The data used to update ProjectMeetingAttendances.
     */
    data: XOR<ProjectMeetingAttendanceUpdateManyMutationInput, ProjectMeetingAttendanceUncheckedUpdateManyInput>
    /**
     * Filter which ProjectMeetingAttendances to update
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * Limit how many ProjectMeetingAttendances to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectMeetingAttendance upsert
   */
  export type ProjectMeetingAttendanceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectMeetingAttendance to update in case it exists.
     */
    where: ProjectMeetingAttendanceWhereUniqueInput
    /**
     * In case the ProjectMeetingAttendance found by the `where` argument doesn't exist, create a new ProjectMeetingAttendance with this data.
     */
    create: XOR<ProjectMeetingAttendanceCreateInput, ProjectMeetingAttendanceUncheckedCreateInput>
    /**
     * In case the ProjectMeetingAttendance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectMeetingAttendanceUpdateInput, ProjectMeetingAttendanceUncheckedUpdateInput>
  }

  /**
   * ProjectMeetingAttendance delete
   */
  export type ProjectMeetingAttendanceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
    /**
     * Filter which ProjectMeetingAttendance to delete.
     */
    where: ProjectMeetingAttendanceWhereUniqueInput
  }

  /**
   * ProjectMeetingAttendance deleteMany
   */
  export type ProjectMeetingAttendanceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectMeetingAttendances to delete
     */
    where?: ProjectMeetingAttendanceWhereInput
    /**
     * Limit how many ProjectMeetingAttendances to delete.
     */
    limit?: number
  }

  /**
   * ProjectMeetingAttendance without action
   */
  export type ProjectMeetingAttendanceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMeetingAttendance
     */
    select?: ProjectMeetingAttendanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectMeetingAttendance
     */
    omit?: ProjectMeetingAttendanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectMeetingAttendanceInclude<ExtArgs> | null
  }


  /**
   * Model ProjectResource
   */

  export type AggregateProjectResource = {
    _count: ProjectResourceCountAggregateOutputType | null
    _avg: ProjectResourceAvgAggregateOutputType | null
    _sum: ProjectResourceSumAggregateOutputType | null
    _min: ProjectResourceMinAggregateOutputType | null
    _max: ProjectResourceMaxAggregateOutputType | null
  }

  export type ProjectResourceAvgAggregateOutputType = {
    ResourceId: number | null
    ProjectGroupId: number | null
  }

  export type ProjectResourceSumAggregateOutputType = {
    ResourceId: number | null
    ProjectGroupId: number | null
  }

  export type ProjectResourceMinAggregateOutputType = {
    ResourceId: number | null
    ProjectGroupId: number | null
    Title: string | null
    Link: string | null
    Type: string | null
    CreatedAt: Date | null
  }

  export type ProjectResourceMaxAggregateOutputType = {
    ResourceId: number | null
    ProjectGroupId: number | null
    Title: string | null
    Link: string | null
    Type: string | null
    CreatedAt: Date | null
  }

  export type ProjectResourceCountAggregateOutputType = {
    ResourceId: number
    ProjectGroupId: number
    Title: number
    Link: number
    Type: number
    CreatedAt: number
    _all: number
  }


  export type ProjectResourceAvgAggregateInputType = {
    ResourceId?: true
    ProjectGroupId?: true
  }

  export type ProjectResourceSumAggregateInputType = {
    ResourceId?: true
    ProjectGroupId?: true
  }

  export type ProjectResourceMinAggregateInputType = {
    ResourceId?: true
    ProjectGroupId?: true
    Title?: true
    Link?: true
    Type?: true
    CreatedAt?: true
  }

  export type ProjectResourceMaxAggregateInputType = {
    ResourceId?: true
    ProjectGroupId?: true
    Title?: true
    Link?: true
    Type?: true
    CreatedAt?: true
  }

  export type ProjectResourceCountAggregateInputType = {
    ResourceId?: true
    ProjectGroupId?: true
    Title?: true
    Link?: true
    Type?: true
    CreatedAt?: true
    _all?: true
  }

  export type ProjectResourceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectResource to aggregate.
     */
    where?: ProjectResourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectResources to fetch.
     */
    orderBy?: ProjectResourceOrderByWithRelationInput | ProjectResourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectResourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectResources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectResources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectResources
    **/
    _count?: true | ProjectResourceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectResourceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectResourceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectResourceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectResourceMaxAggregateInputType
  }

  export type GetProjectResourceAggregateType<T extends ProjectResourceAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectResource]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectResource[P]>
      : GetScalarType<T[P], AggregateProjectResource[P]>
  }




  export type ProjectResourceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectResourceWhereInput
    orderBy?: ProjectResourceOrderByWithAggregationInput | ProjectResourceOrderByWithAggregationInput[]
    by: ProjectResourceScalarFieldEnum[] | ProjectResourceScalarFieldEnum
    having?: ProjectResourceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectResourceCountAggregateInputType | true
    _avg?: ProjectResourceAvgAggregateInputType
    _sum?: ProjectResourceSumAggregateInputType
    _min?: ProjectResourceMinAggregateInputType
    _max?: ProjectResourceMaxAggregateInputType
  }

  export type ProjectResourceGroupByOutputType = {
    ResourceId: number
    ProjectGroupId: number
    Title: string
    Link: string
    Type: string | null
    CreatedAt: Date
    _count: ProjectResourceCountAggregateOutputType | null
    _avg: ProjectResourceAvgAggregateOutputType | null
    _sum: ProjectResourceSumAggregateOutputType | null
    _min: ProjectResourceMinAggregateOutputType | null
    _max: ProjectResourceMaxAggregateOutputType | null
  }

  type GetProjectResourceGroupByPayload<T extends ProjectResourceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectResourceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectResourceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectResourceGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectResourceGroupByOutputType[P]>
        }
      >
    >


  export type ProjectResourceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ResourceId?: boolean
    ProjectGroupId?: boolean
    Title?: boolean
    Link?: boolean
    Type?: boolean
    CreatedAt?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectResource"]>

  export type ProjectResourceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ResourceId?: boolean
    ProjectGroupId?: boolean
    Title?: boolean
    Link?: boolean
    Type?: boolean
    CreatedAt?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectResource"]>

  export type ProjectResourceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ResourceId?: boolean
    ProjectGroupId?: boolean
    Title?: boolean
    Link?: boolean
    Type?: boolean
    CreatedAt?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectResource"]>

  export type ProjectResourceSelectScalar = {
    ResourceId?: boolean
    ProjectGroupId?: boolean
    Title?: boolean
    Link?: boolean
    Type?: boolean
    CreatedAt?: boolean
  }

  export type ProjectResourceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ResourceId" | "ProjectGroupId" | "Title" | "Link" | "Type" | "CreatedAt", ExtArgs["result"]["projectResource"]>
  export type ProjectResourceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }
  export type ProjectResourceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }
  export type ProjectResourceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
  }

  export type $ProjectResourcePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectResource"
    objects: {
      ProjectGroup: Prisma.$ProjectGroupPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      ResourceId: number
      ProjectGroupId: number
      Title: string
      Link: string
      Type: string | null
      CreatedAt: Date
    }, ExtArgs["result"]["projectResource"]>
    composites: {}
  }

  type ProjectResourceGetPayload<S extends boolean | null | undefined | ProjectResourceDefaultArgs> = $Result.GetResult<Prisma.$ProjectResourcePayload, S>

  type ProjectResourceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectResourceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectResourceCountAggregateInputType | true
    }

  export interface ProjectResourceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectResource'], meta: { name: 'ProjectResource' } }
    /**
     * Find zero or one ProjectResource that matches the filter.
     * @param {ProjectResourceFindUniqueArgs} args - Arguments to find a ProjectResource
     * @example
     * // Get one ProjectResource
     * const projectResource = await prisma.projectResource.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectResourceFindUniqueArgs>(args: SelectSubset<T, ProjectResourceFindUniqueArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectResource that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectResourceFindUniqueOrThrowArgs} args - Arguments to find a ProjectResource
     * @example
     * // Get one ProjectResource
     * const projectResource = await prisma.projectResource.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectResourceFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectResourceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectResource that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceFindFirstArgs} args - Arguments to find a ProjectResource
     * @example
     * // Get one ProjectResource
     * const projectResource = await prisma.projectResource.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectResourceFindFirstArgs>(args?: SelectSubset<T, ProjectResourceFindFirstArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectResource that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceFindFirstOrThrowArgs} args - Arguments to find a ProjectResource
     * @example
     * // Get one ProjectResource
     * const projectResource = await prisma.projectResource.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectResourceFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectResourceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectResources that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectResources
     * const projectResources = await prisma.projectResource.findMany()
     * 
     * // Get first 10 ProjectResources
     * const projectResources = await prisma.projectResource.findMany({ take: 10 })
     * 
     * // Only select the `ResourceId`
     * const projectResourceWithResourceIdOnly = await prisma.projectResource.findMany({ select: { ResourceId: true } })
     * 
     */
    findMany<T extends ProjectResourceFindManyArgs>(args?: SelectSubset<T, ProjectResourceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectResource.
     * @param {ProjectResourceCreateArgs} args - Arguments to create a ProjectResource.
     * @example
     * // Create one ProjectResource
     * const ProjectResource = await prisma.projectResource.create({
     *   data: {
     *     // ... data to create a ProjectResource
     *   }
     * })
     * 
     */
    create<T extends ProjectResourceCreateArgs>(args: SelectSubset<T, ProjectResourceCreateArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectResources.
     * @param {ProjectResourceCreateManyArgs} args - Arguments to create many ProjectResources.
     * @example
     * // Create many ProjectResources
     * const projectResource = await prisma.projectResource.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectResourceCreateManyArgs>(args?: SelectSubset<T, ProjectResourceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectResources and returns the data saved in the database.
     * @param {ProjectResourceCreateManyAndReturnArgs} args - Arguments to create many ProjectResources.
     * @example
     * // Create many ProjectResources
     * const projectResource = await prisma.projectResource.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectResources and only return the `ResourceId`
     * const projectResourceWithResourceIdOnly = await prisma.projectResource.createManyAndReturn({
     *   select: { ResourceId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectResourceCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectResourceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectResource.
     * @param {ProjectResourceDeleteArgs} args - Arguments to delete one ProjectResource.
     * @example
     * // Delete one ProjectResource
     * const ProjectResource = await prisma.projectResource.delete({
     *   where: {
     *     // ... filter to delete one ProjectResource
     *   }
     * })
     * 
     */
    delete<T extends ProjectResourceDeleteArgs>(args: SelectSubset<T, ProjectResourceDeleteArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectResource.
     * @param {ProjectResourceUpdateArgs} args - Arguments to update one ProjectResource.
     * @example
     * // Update one ProjectResource
     * const projectResource = await prisma.projectResource.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectResourceUpdateArgs>(args: SelectSubset<T, ProjectResourceUpdateArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectResources.
     * @param {ProjectResourceDeleteManyArgs} args - Arguments to filter ProjectResources to delete.
     * @example
     * // Delete a few ProjectResources
     * const { count } = await prisma.projectResource.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectResourceDeleteManyArgs>(args?: SelectSubset<T, ProjectResourceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectResources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectResources
     * const projectResource = await prisma.projectResource.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectResourceUpdateManyArgs>(args: SelectSubset<T, ProjectResourceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectResources and returns the data updated in the database.
     * @param {ProjectResourceUpdateManyAndReturnArgs} args - Arguments to update many ProjectResources.
     * @example
     * // Update many ProjectResources
     * const projectResource = await prisma.projectResource.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectResources and only return the `ResourceId`
     * const projectResourceWithResourceIdOnly = await prisma.projectResource.updateManyAndReturn({
     *   select: { ResourceId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectResourceUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectResourceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectResource.
     * @param {ProjectResourceUpsertArgs} args - Arguments to update or create a ProjectResource.
     * @example
     * // Update or create a ProjectResource
     * const projectResource = await prisma.projectResource.upsert({
     *   create: {
     *     // ... data to create a ProjectResource
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectResource we want to update
     *   }
     * })
     */
    upsert<T extends ProjectResourceUpsertArgs>(args: SelectSubset<T, ProjectResourceUpsertArgs<ExtArgs>>): Prisma__ProjectResourceClient<$Result.GetResult<Prisma.$ProjectResourcePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectResources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceCountArgs} args - Arguments to filter ProjectResources to count.
     * @example
     * // Count the number of ProjectResources
     * const count = await prisma.projectResource.count({
     *   where: {
     *     // ... the filter for the ProjectResources we want to count
     *   }
     * })
    **/
    count<T extends ProjectResourceCountArgs>(
      args?: Subset<T, ProjectResourceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectResourceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectResource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectResourceAggregateArgs>(args: Subset<T, ProjectResourceAggregateArgs>): Prisma.PrismaPromise<GetProjectResourceAggregateType<T>>

    /**
     * Group by ProjectResource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectResourceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectResourceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectResourceGroupByArgs['orderBy'] }
        : { orderBy?: ProjectResourceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectResourceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectResourceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectResource model
   */
  readonly fields: ProjectResourceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectResource.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectResourceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ProjectGroup<T extends ProjectGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroupDefaultArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectResource model
   */
  interface ProjectResourceFieldRefs {
    readonly ResourceId: FieldRef<"ProjectResource", 'Int'>
    readonly ProjectGroupId: FieldRef<"ProjectResource", 'Int'>
    readonly Title: FieldRef<"ProjectResource", 'String'>
    readonly Link: FieldRef<"ProjectResource", 'String'>
    readonly Type: FieldRef<"ProjectResource", 'String'>
    readonly CreatedAt: FieldRef<"ProjectResource", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectResource findUnique
   */
  export type ProjectResourceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectResource to fetch.
     */
    where: ProjectResourceWhereUniqueInput
  }

  /**
   * ProjectResource findUniqueOrThrow
   */
  export type ProjectResourceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectResource to fetch.
     */
    where: ProjectResourceWhereUniqueInput
  }

  /**
   * ProjectResource findFirst
   */
  export type ProjectResourceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectResource to fetch.
     */
    where?: ProjectResourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectResources to fetch.
     */
    orderBy?: ProjectResourceOrderByWithRelationInput | ProjectResourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectResources.
     */
    cursor?: ProjectResourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectResources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectResources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectResources.
     */
    distinct?: ProjectResourceScalarFieldEnum | ProjectResourceScalarFieldEnum[]
  }

  /**
   * ProjectResource findFirstOrThrow
   */
  export type ProjectResourceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectResource to fetch.
     */
    where?: ProjectResourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectResources to fetch.
     */
    orderBy?: ProjectResourceOrderByWithRelationInput | ProjectResourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectResources.
     */
    cursor?: ProjectResourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectResources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectResources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectResources.
     */
    distinct?: ProjectResourceScalarFieldEnum | ProjectResourceScalarFieldEnum[]
  }

  /**
   * ProjectResource findMany
   */
  export type ProjectResourceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * Filter, which ProjectResources to fetch.
     */
    where?: ProjectResourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectResources to fetch.
     */
    orderBy?: ProjectResourceOrderByWithRelationInput | ProjectResourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectResources.
     */
    cursor?: ProjectResourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectResources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectResources.
     */
    skip?: number
    distinct?: ProjectResourceScalarFieldEnum | ProjectResourceScalarFieldEnum[]
  }

  /**
   * ProjectResource create
   */
  export type ProjectResourceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectResource.
     */
    data: XOR<ProjectResourceCreateInput, ProjectResourceUncheckedCreateInput>
  }

  /**
   * ProjectResource createMany
   */
  export type ProjectResourceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectResources.
     */
    data: ProjectResourceCreateManyInput | ProjectResourceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectResource createManyAndReturn
   */
  export type ProjectResourceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectResources.
     */
    data: ProjectResourceCreateManyInput | ProjectResourceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectResource update
   */
  export type ProjectResourceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectResource.
     */
    data: XOR<ProjectResourceUpdateInput, ProjectResourceUncheckedUpdateInput>
    /**
     * Choose, which ProjectResource to update.
     */
    where: ProjectResourceWhereUniqueInput
  }

  /**
   * ProjectResource updateMany
   */
  export type ProjectResourceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectResources.
     */
    data: XOR<ProjectResourceUpdateManyMutationInput, ProjectResourceUncheckedUpdateManyInput>
    /**
     * Filter which ProjectResources to update
     */
    where?: ProjectResourceWhereInput
    /**
     * Limit how many ProjectResources to update.
     */
    limit?: number
  }

  /**
   * ProjectResource updateManyAndReturn
   */
  export type ProjectResourceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * The data used to update ProjectResources.
     */
    data: XOR<ProjectResourceUpdateManyMutationInput, ProjectResourceUncheckedUpdateManyInput>
    /**
     * Filter which ProjectResources to update
     */
    where?: ProjectResourceWhereInput
    /**
     * Limit how many ProjectResources to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectResource upsert
   */
  export type ProjectResourceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectResource to update in case it exists.
     */
    where: ProjectResourceWhereUniqueInput
    /**
     * In case the ProjectResource found by the `where` argument doesn't exist, create a new ProjectResource with this data.
     */
    create: XOR<ProjectResourceCreateInput, ProjectResourceUncheckedCreateInput>
    /**
     * In case the ProjectResource was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectResourceUpdateInput, ProjectResourceUncheckedUpdateInput>
  }

  /**
   * ProjectResource delete
   */
  export type ProjectResourceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
    /**
     * Filter which ProjectResource to delete.
     */
    where: ProjectResourceWhereUniqueInput
  }

  /**
   * ProjectResource deleteMany
   */
  export type ProjectResourceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectResources to delete
     */
    where?: ProjectResourceWhereInput
    /**
     * Limit how many ProjectResources to delete.
     */
    limit?: number
  }

  /**
   * ProjectResource without action
   */
  export type ProjectResourceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectResource
     */
    select?: ProjectResourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectResource
     */
    omit?: ProjectResourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectResourceInclude<ExtArgs> | null
  }


  /**
   * Model ProjectSuggestion
   */

  export type AggregateProjectSuggestion = {
    _count: ProjectSuggestionCountAggregateOutputType | null
    _avg: ProjectSuggestionAvgAggregateOutputType | null
    _sum: ProjectSuggestionSumAggregateOutputType | null
    _min: ProjectSuggestionMinAggregateOutputType | null
    _max: ProjectSuggestionMaxAggregateOutputType | null
  }

  export type ProjectSuggestionAvgAggregateOutputType = {
    SuggestionId: number | null
    ProjectGroupId: number | null
    StaffId: number | null
  }

  export type ProjectSuggestionSumAggregateOutputType = {
    SuggestionId: number | null
    ProjectGroupId: number | null
    StaffId: number | null
  }

  export type ProjectSuggestionMinAggregateOutputType = {
    SuggestionId: number | null
    ProjectGroupId: number | null
    StaffId: number | null
    Content: string | null
    CreatedAt: Date | null
  }

  export type ProjectSuggestionMaxAggregateOutputType = {
    SuggestionId: number | null
    ProjectGroupId: number | null
    StaffId: number | null
    Content: string | null
    CreatedAt: Date | null
  }

  export type ProjectSuggestionCountAggregateOutputType = {
    SuggestionId: number
    ProjectGroupId: number
    StaffId: number
    Content: number
    CreatedAt: number
    _all: number
  }


  export type ProjectSuggestionAvgAggregateInputType = {
    SuggestionId?: true
    ProjectGroupId?: true
    StaffId?: true
  }

  export type ProjectSuggestionSumAggregateInputType = {
    SuggestionId?: true
    ProjectGroupId?: true
    StaffId?: true
  }

  export type ProjectSuggestionMinAggregateInputType = {
    SuggestionId?: true
    ProjectGroupId?: true
    StaffId?: true
    Content?: true
    CreatedAt?: true
  }

  export type ProjectSuggestionMaxAggregateInputType = {
    SuggestionId?: true
    ProjectGroupId?: true
    StaffId?: true
    Content?: true
    CreatedAt?: true
  }

  export type ProjectSuggestionCountAggregateInputType = {
    SuggestionId?: true
    ProjectGroupId?: true
    StaffId?: true
    Content?: true
    CreatedAt?: true
    _all?: true
  }

  export type ProjectSuggestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectSuggestion to aggregate.
     */
    where?: ProjectSuggestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSuggestions to fetch.
     */
    orderBy?: ProjectSuggestionOrderByWithRelationInput | ProjectSuggestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectSuggestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSuggestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSuggestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProjectSuggestions
    **/
    _count?: true | ProjectSuggestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectSuggestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectSuggestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectSuggestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectSuggestionMaxAggregateInputType
  }

  export type GetProjectSuggestionAggregateType<T extends ProjectSuggestionAggregateArgs> = {
        [P in keyof T & keyof AggregateProjectSuggestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProjectSuggestion[P]>
      : GetScalarType<T[P], AggregateProjectSuggestion[P]>
  }




  export type ProjectSuggestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectSuggestionWhereInput
    orderBy?: ProjectSuggestionOrderByWithAggregationInput | ProjectSuggestionOrderByWithAggregationInput[]
    by: ProjectSuggestionScalarFieldEnum[] | ProjectSuggestionScalarFieldEnum
    having?: ProjectSuggestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectSuggestionCountAggregateInputType | true
    _avg?: ProjectSuggestionAvgAggregateInputType
    _sum?: ProjectSuggestionSumAggregateInputType
    _min?: ProjectSuggestionMinAggregateInputType
    _max?: ProjectSuggestionMaxAggregateInputType
  }

  export type ProjectSuggestionGroupByOutputType = {
    SuggestionId: number
    ProjectGroupId: number
    StaffId: number
    Content: string
    CreatedAt: Date
    _count: ProjectSuggestionCountAggregateOutputType | null
    _avg: ProjectSuggestionAvgAggregateOutputType | null
    _sum: ProjectSuggestionSumAggregateOutputType | null
    _min: ProjectSuggestionMinAggregateOutputType | null
    _max: ProjectSuggestionMaxAggregateOutputType | null
  }

  type GetProjectSuggestionGroupByPayload<T extends ProjectSuggestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectSuggestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectSuggestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectSuggestionGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectSuggestionGroupByOutputType[P]>
        }
      >
    >


  export type ProjectSuggestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    SuggestionId?: boolean
    ProjectGroupId?: boolean
    StaffId?: boolean
    Content?: boolean
    CreatedAt?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Staff?: boolean | StaffDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectSuggestion"]>

  export type ProjectSuggestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    SuggestionId?: boolean
    ProjectGroupId?: boolean
    StaffId?: boolean
    Content?: boolean
    CreatedAt?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Staff?: boolean | StaffDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectSuggestion"]>

  export type ProjectSuggestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    SuggestionId?: boolean
    ProjectGroupId?: boolean
    StaffId?: boolean
    Content?: boolean
    CreatedAt?: boolean
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Staff?: boolean | StaffDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["projectSuggestion"]>

  export type ProjectSuggestionSelectScalar = {
    SuggestionId?: boolean
    ProjectGroupId?: boolean
    StaffId?: boolean
    Content?: boolean
    CreatedAt?: boolean
  }

  export type ProjectSuggestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"SuggestionId" | "ProjectGroupId" | "StaffId" | "Content" | "CreatedAt", ExtArgs["result"]["projectSuggestion"]>
  export type ProjectSuggestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Staff?: boolean | StaffDefaultArgs<ExtArgs>
  }
  export type ProjectSuggestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Staff?: boolean | StaffDefaultArgs<ExtArgs>
  }
  export type ProjectSuggestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ProjectGroup?: boolean | ProjectGroupDefaultArgs<ExtArgs>
    Staff?: boolean | StaffDefaultArgs<ExtArgs>
  }

  export type $ProjectSuggestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProjectSuggestion"
    objects: {
      ProjectGroup: Prisma.$ProjectGroupPayload<ExtArgs>
      Staff: Prisma.$StaffPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      SuggestionId: number
      ProjectGroupId: number
      StaffId: number
      Content: string
      CreatedAt: Date
    }, ExtArgs["result"]["projectSuggestion"]>
    composites: {}
  }

  type ProjectSuggestionGetPayload<S extends boolean | null | undefined | ProjectSuggestionDefaultArgs> = $Result.GetResult<Prisma.$ProjectSuggestionPayload, S>

  type ProjectSuggestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectSuggestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectSuggestionCountAggregateInputType | true
    }

  export interface ProjectSuggestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProjectSuggestion'], meta: { name: 'ProjectSuggestion' } }
    /**
     * Find zero or one ProjectSuggestion that matches the filter.
     * @param {ProjectSuggestionFindUniqueArgs} args - Arguments to find a ProjectSuggestion
     * @example
     * // Get one ProjectSuggestion
     * const projectSuggestion = await prisma.projectSuggestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectSuggestionFindUniqueArgs>(args: SelectSubset<T, ProjectSuggestionFindUniqueArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProjectSuggestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectSuggestionFindUniqueOrThrowArgs} args - Arguments to find a ProjectSuggestion
     * @example
     * // Get one ProjectSuggestion
     * const projectSuggestion = await prisma.projectSuggestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectSuggestionFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectSuggestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectSuggestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionFindFirstArgs} args - Arguments to find a ProjectSuggestion
     * @example
     * // Get one ProjectSuggestion
     * const projectSuggestion = await prisma.projectSuggestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectSuggestionFindFirstArgs>(args?: SelectSubset<T, ProjectSuggestionFindFirstArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProjectSuggestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionFindFirstOrThrowArgs} args - Arguments to find a ProjectSuggestion
     * @example
     * // Get one ProjectSuggestion
     * const projectSuggestion = await prisma.projectSuggestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectSuggestionFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectSuggestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProjectSuggestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProjectSuggestions
     * const projectSuggestions = await prisma.projectSuggestion.findMany()
     * 
     * // Get first 10 ProjectSuggestions
     * const projectSuggestions = await prisma.projectSuggestion.findMany({ take: 10 })
     * 
     * // Only select the `SuggestionId`
     * const projectSuggestionWithSuggestionIdOnly = await prisma.projectSuggestion.findMany({ select: { SuggestionId: true } })
     * 
     */
    findMany<T extends ProjectSuggestionFindManyArgs>(args?: SelectSubset<T, ProjectSuggestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProjectSuggestion.
     * @param {ProjectSuggestionCreateArgs} args - Arguments to create a ProjectSuggestion.
     * @example
     * // Create one ProjectSuggestion
     * const ProjectSuggestion = await prisma.projectSuggestion.create({
     *   data: {
     *     // ... data to create a ProjectSuggestion
     *   }
     * })
     * 
     */
    create<T extends ProjectSuggestionCreateArgs>(args: SelectSubset<T, ProjectSuggestionCreateArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProjectSuggestions.
     * @param {ProjectSuggestionCreateManyArgs} args - Arguments to create many ProjectSuggestions.
     * @example
     * // Create many ProjectSuggestions
     * const projectSuggestion = await prisma.projectSuggestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectSuggestionCreateManyArgs>(args?: SelectSubset<T, ProjectSuggestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProjectSuggestions and returns the data saved in the database.
     * @param {ProjectSuggestionCreateManyAndReturnArgs} args - Arguments to create many ProjectSuggestions.
     * @example
     * // Create many ProjectSuggestions
     * const projectSuggestion = await prisma.projectSuggestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProjectSuggestions and only return the `SuggestionId`
     * const projectSuggestionWithSuggestionIdOnly = await prisma.projectSuggestion.createManyAndReturn({
     *   select: { SuggestionId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectSuggestionCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectSuggestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProjectSuggestion.
     * @param {ProjectSuggestionDeleteArgs} args - Arguments to delete one ProjectSuggestion.
     * @example
     * // Delete one ProjectSuggestion
     * const ProjectSuggestion = await prisma.projectSuggestion.delete({
     *   where: {
     *     // ... filter to delete one ProjectSuggestion
     *   }
     * })
     * 
     */
    delete<T extends ProjectSuggestionDeleteArgs>(args: SelectSubset<T, ProjectSuggestionDeleteArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProjectSuggestion.
     * @param {ProjectSuggestionUpdateArgs} args - Arguments to update one ProjectSuggestion.
     * @example
     * // Update one ProjectSuggestion
     * const projectSuggestion = await prisma.projectSuggestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectSuggestionUpdateArgs>(args: SelectSubset<T, ProjectSuggestionUpdateArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProjectSuggestions.
     * @param {ProjectSuggestionDeleteManyArgs} args - Arguments to filter ProjectSuggestions to delete.
     * @example
     * // Delete a few ProjectSuggestions
     * const { count } = await prisma.projectSuggestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectSuggestionDeleteManyArgs>(args?: SelectSubset<T, ProjectSuggestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectSuggestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProjectSuggestions
     * const projectSuggestion = await prisma.projectSuggestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectSuggestionUpdateManyArgs>(args: SelectSubset<T, ProjectSuggestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProjectSuggestions and returns the data updated in the database.
     * @param {ProjectSuggestionUpdateManyAndReturnArgs} args - Arguments to update many ProjectSuggestions.
     * @example
     * // Update many ProjectSuggestions
     * const projectSuggestion = await prisma.projectSuggestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProjectSuggestions and only return the `SuggestionId`
     * const projectSuggestionWithSuggestionIdOnly = await prisma.projectSuggestion.updateManyAndReturn({
     *   select: { SuggestionId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProjectSuggestionUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectSuggestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProjectSuggestion.
     * @param {ProjectSuggestionUpsertArgs} args - Arguments to update or create a ProjectSuggestion.
     * @example
     * // Update or create a ProjectSuggestion
     * const projectSuggestion = await prisma.projectSuggestion.upsert({
     *   create: {
     *     // ... data to create a ProjectSuggestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProjectSuggestion we want to update
     *   }
     * })
     */
    upsert<T extends ProjectSuggestionUpsertArgs>(args: SelectSubset<T, ProjectSuggestionUpsertArgs<ExtArgs>>): Prisma__ProjectSuggestionClient<$Result.GetResult<Prisma.$ProjectSuggestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProjectSuggestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionCountArgs} args - Arguments to filter ProjectSuggestions to count.
     * @example
     * // Count the number of ProjectSuggestions
     * const count = await prisma.projectSuggestion.count({
     *   where: {
     *     // ... the filter for the ProjectSuggestions we want to count
     *   }
     * })
    **/
    count<T extends ProjectSuggestionCountArgs>(
      args?: Subset<T, ProjectSuggestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectSuggestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProjectSuggestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProjectSuggestionAggregateArgs>(args: Subset<T, ProjectSuggestionAggregateArgs>): Prisma.PrismaPromise<GetProjectSuggestionAggregateType<T>>

    /**
     * Group by ProjectSuggestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectSuggestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProjectSuggestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectSuggestionGroupByArgs['orderBy'] }
        : { orderBy?: ProjectSuggestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProjectSuggestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectSuggestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProjectSuggestion model
   */
  readonly fields: ProjectSuggestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProjectSuggestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectSuggestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ProjectGroup<T extends ProjectGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectGroupDefaultArgs<ExtArgs>>): Prisma__ProjectGroupClient<$Result.GetResult<Prisma.$ProjectGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Staff<T extends StaffDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StaffDefaultArgs<ExtArgs>>): Prisma__StaffClient<$Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProjectSuggestion model
   */
  interface ProjectSuggestionFieldRefs {
    readonly SuggestionId: FieldRef<"ProjectSuggestion", 'Int'>
    readonly ProjectGroupId: FieldRef<"ProjectSuggestion", 'Int'>
    readonly StaffId: FieldRef<"ProjectSuggestion", 'Int'>
    readonly Content: FieldRef<"ProjectSuggestion", 'String'>
    readonly CreatedAt: FieldRef<"ProjectSuggestion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProjectSuggestion findUnique
   */
  export type ProjectSuggestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSuggestion to fetch.
     */
    where: ProjectSuggestionWhereUniqueInput
  }

  /**
   * ProjectSuggestion findUniqueOrThrow
   */
  export type ProjectSuggestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSuggestion to fetch.
     */
    where: ProjectSuggestionWhereUniqueInput
  }

  /**
   * ProjectSuggestion findFirst
   */
  export type ProjectSuggestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSuggestion to fetch.
     */
    where?: ProjectSuggestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSuggestions to fetch.
     */
    orderBy?: ProjectSuggestionOrderByWithRelationInput | ProjectSuggestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectSuggestions.
     */
    cursor?: ProjectSuggestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSuggestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSuggestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectSuggestions.
     */
    distinct?: ProjectSuggestionScalarFieldEnum | ProjectSuggestionScalarFieldEnum[]
  }

  /**
   * ProjectSuggestion findFirstOrThrow
   */
  export type ProjectSuggestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSuggestion to fetch.
     */
    where?: ProjectSuggestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSuggestions to fetch.
     */
    orderBy?: ProjectSuggestionOrderByWithRelationInput | ProjectSuggestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProjectSuggestions.
     */
    cursor?: ProjectSuggestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSuggestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSuggestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProjectSuggestions.
     */
    distinct?: ProjectSuggestionScalarFieldEnum | ProjectSuggestionScalarFieldEnum[]
  }

  /**
   * ProjectSuggestion findMany
   */
  export type ProjectSuggestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * Filter, which ProjectSuggestions to fetch.
     */
    where?: ProjectSuggestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProjectSuggestions to fetch.
     */
    orderBy?: ProjectSuggestionOrderByWithRelationInput | ProjectSuggestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProjectSuggestions.
     */
    cursor?: ProjectSuggestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProjectSuggestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProjectSuggestions.
     */
    skip?: number
    distinct?: ProjectSuggestionScalarFieldEnum | ProjectSuggestionScalarFieldEnum[]
  }

  /**
   * ProjectSuggestion create
   */
  export type ProjectSuggestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * The data needed to create a ProjectSuggestion.
     */
    data: XOR<ProjectSuggestionCreateInput, ProjectSuggestionUncheckedCreateInput>
  }

  /**
   * ProjectSuggestion createMany
   */
  export type ProjectSuggestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProjectSuggestions.
     */
    data: ProjectSuggestionCreateManyInput | ProjectSuggestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProjectSuggestion createManyAndReturn
   */
  export type ProjectSuggestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * The data used to create many ProjectSuggestions.
     */
    data: ProjectSuggestionCreateManyInput | ProjectSuggestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectSuggestion update
   */
  export type ProjectSuggestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * The data needed to update a ProjectSuggestion.
     */
    data: XOR<ProjectSuggestionUpdateInput, ProjectSuggestionUncheckedUpdateInput>
    /**
     * Choose, which ProjectSuggestion to update.
     */
    where: ProjectSuggestionWhereUniqueInput
  }

  /**
   * ProjectSuggestion updateMany
   */
  export type ProjectSuggestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProjectSuggestions.
     */
    data: XOR<ProjectSuggestionUpdateManyMutationInput, ProjectSuggestionUncheckedUpdateManyInput>
    /**
     * Filter which ProjectSuggestions to update
     */
    where?: ProjectSuggestionWhereInput
    /**
     * Limit how many ProjectSuggestions to update.
     */
    limit?: number
  }

  /**
   * ProjectSuggestion updateManyAndReturn
   */
  export type ProjectSuggestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * The data used to update ProjectSuggestions.
     */
    data: XOR<ProjectSuggestionUpdateManyMutationInput, ProjectSuggestionUncheckedUpdateManyInput>
    /**
     * Filter which ProjectSuggestions to update
     */
    where?: ProjectSuggestionWhereInput
    /**
     * Limit how many ProjectSuggestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProjectSuggestion upsert
   */
  export type ProjectSuggestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * The filter to search for the ProjectSuggestion to update in case it exists.
     */
    where: ProjectSuggestionWhereUniqueInput
    /**
     * In case the ProjectSuggestion found by the `where` argument doesn't exist, create a new ProjectSuggestion with this data.
     */
    create: XOR<ProjectSuggestionCreateInput, ProjectSuggestionUncheckedCreateInput>
    /**
     * In case the ProjectSuggestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectSuggestionUpdateInput, ProjectSuggestionUncheckedUpdateInput>
  }

  /**
   * ProjectSuggestion delete
   */
  export type ProjectSuggestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
    /**
     * Filter which ProjectSuggestion to delete.
     */
    where: ProjectSuggestionWhereUniqueInput
  }

  /**
   * ProjectSuggestion deleteMany
   */
  export type ProjectSuggestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProjectSuggestions to delete
     */
    where?: ProjectSuggestionWhereInput
    /**
     * Limit how many ProjectSuggestions to delete.
     */
    limit?: number
  }

  /**
   * ProjectSuggestion without action
   */
  export type ProjectSuggestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectSuggestion
     */
    select?: ProjectSuggestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProjectSuggestion
     */
    omit?: ProjectSuggestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectSuggestionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ProjectTypeScalarFieldEnum: {
    ProjectTypeId: 'ProjectTypeId',
    Name: 'Name',
    Description: 'Description',
    CreatedAt: 'CreatedAt',
    UpdatedAt: 'UpdatedAt',
    isActive: 'isActive'
  };

  export type ProjectTypeScalarFieldEnum = (typeof ProjectTypeScalarFieldEnum)[keyof typeof ProjectTypeScalarFieldEnum]


  export const StaffScalarFieldEnum: {
    StaffId: 'StaffId',
    StaffName: 'StaffName',
    Email: 'Email',
    Phone: 'Phone',
    Password: 'Password',
    Role: 'Role',
    Description: 'Description',
    CreatedAt: 'CreatedAt',
    UpdatedAt: 'UpdatedAt',
    isActive: 'isActive'
  };

  export type StaffScalarFieldEnum = (typeof StaffScalarFieldEnum)[keyof typeof StaffScalarFieldEnum]


  export const StudentScalarFieldEnum: {
    StudentId: 'StudentId',
    StudentName: 'StudentName',
    Email: 'Email',
    Phone: 'Phone',
    Password: 'Password',
    Description: 'Description',
    CreatedAt: 'CreatedAt',
    UpdatedAt: 'UpdatedAt',
    isActive: 'isActive'
  };

  export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum]


  export const AdminScalarFieldEnum: {
    adminId: 'adminId',
    name: 'name',
    email: 'email',
    password: 'password',
    createdAt: 'createdAt',
    isActive: 'isActive'
  };

  export type AdminScalarFieldEnum = (typeof AdminScalarFieldEnum)[keyof typeof AdminScalarFieldEnum]


  export const ProjectGroupScalarFieldEnum: {
    ProjectGroupId: 'ProjectGroupId',
    ProjectGroupName: 'ProjectGroupName',
    ProjectTypeId: 'ProjectTypeId',
    GuideStaffName: 'GuideStaffName',
    GuideStaffId: 'GuideStaffId',
    ProjectTitle: 'ProjectTitle',
    ProjectArea: 'ProjectArea',
    ProjectDescription: 'ProjectDescription',
    AverageCPI: 'AverageCPI',
    ConvenerStaffId: 'ConvenerStaffId',
    ExpertStaffId: 'ExpertStaffId',
    Status: 'Status',
    Description: 'Description',
    Created: 'Created',
    Modified: 'Modified'
  };

  export type ProjectGroupScalarFieldEnum = (typeof ProjectGroupScalarFieldEnum)[keyof typeof ProjectGroupScalarFieldEnum]


  export const ProjectGroupMemberScalarFieldEnum: {
    ProjectGroupMemberId: 'ProjectGroupMemberId',
    ProjectGroupId: 'ProjectGroupId',
    StudentId: 'StudentId',
    IsGroupLeader: 'IsGroupLeader',
    StudentCGPA: 'StudentCGPA',
    Description: 'Description',
    Created: 'Created',
    Modified: 'Modified'
  };

  export type ProjectGroupMemberScalarFieldEnum = (typeof ProjectGroupMemberScalarFieldEnum)[keyof typeof ProjectGroupMemberScalarFieldEnum]


  export const ProjectMeetingScalarFieldEnum: {
    ProjectMeetingId: 'ProjectMeetingId',
    ProjectGroupId: 'ProjectGroupId',
    GuideStaffId: 'GuideStaffId',
    MeetingDateTime: 'MeetingDateTime',
    MeetingPurpose: 'MeetingPurpose',
    MeetingLocation: 'MeetingLocation',
    MeetingNotes: 'MeetingNotes',
    MeetingStatus: 'MeetingStatus',
    MeetingStatusDescription: 'MeetingStatusDescription',
    MeetingStatusDatetime: 'MeetingStatusDatetime',
    Description: 'Description',
    Created: 'Created',
    Modified: 'Modified'
  };

  export type ProjectMeetingScalarFieldEnum = (typeof ProjectMeetingScalarFieldEnum)[keyof typeof ProjectMeetingScalarFieldEnum]


  export const ProjectMeetingAttendanceScalarFieldEnum: {
    ProjectMeetingAttendanceId: 'ProjectMeetingAttendanceId',
    ProjectMeetingId: 'ProjectMeetingId',
    StudentId: 'StudentId',
    IsPresent: 'IsPresent',
    AttendanceRemarks: 'AttendanceRemarks',
    Description: 'Description',
    Created: 'Created',
    Modified: 'Modified'
  };

  export type ProjectMeetingAttendanceScalarFieldEnum = (typeof ProjectMeetingAttendanceScalarFieldEnum)[keyof typeof ProjectMeetingAttendanceScalarFieldEnum]


  export const ProjectResourceScalarFieldEnum: {
    ResourceId: 'ResourceId',
    ProjectGroupId: 'ProjectGroupId',
    Title: 'Title',
    Link: 'Link',
    Type: 'Type',
    CreatedAt: 'CreatedAt'
  };

  export type ProjectResourceScalarFieldEnum = (typeof ProjectResourceScalarFieldEnum)[keyof typeof ProjectResourceScalarFieldEnum]


  export const ProjectSuggestionScalarFieldEnum: {
    SuggestionId: 'SuggestionId',
    ProjectGroupId: 'ProjectGroupId',
    StaffId: 'StaffId',
    Content: 'Content',
    CreatedAt: 'CreatedAt'
  };

  export type ProjectSuggestionScalarFieldEnum = (typeof ProjectSuggestionScalarFieldEnum)[keyof typeof ProjectSuggestionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ProjectTypeWhereInput = {
    AND?: ProjectTypeWhereInput | ProjectTypeWhereInput[]
    OR?: ProjectTypeWhereInput[]
    NOT?: ProjectTypeWhereInput | ProjectTypeWhereInput[]
    ProjectTypeId?: IntFilter<"ProjectType"> | number
    Name?: StringFilter<"ProjectType"> | string
    Description?: StringNullableFilter<"ProjectType"> | string | null
    CreatedAt?: DateTimeFilter<"ProjectType"> | Date | string
    UpdatedAt?: DateTimeFilter<"ProjectType"> | Date | string
    isActive?: BoolFilter<"ProjectType"> | boolean
    ProjectGroups?: ProjectGroupListRelationFilter
  }

  export type ProjectTypeOrderByWithRelationInput = {
    ProjectTypeId?: SortOrder
    Name?: SortOrder
    Description?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
    ProjectGroups?: ProjectGroupOrderByRelationAggregateInput
  }

  export type ProjectTypeWhereUniqueInput = Prisma.AtLeast<{
    ProjectTypeId?: number
    AND?: ProjectTypeWhereInput | ProjectTypeWhereInput[]
    OR?: ProjectTypeWhereInput[]
    NOT?: ProjectTypeWhereInput | ProjectTypeWhereInput[]
    Name?: StringFilter<"ProjectType"> | string
    Description?: StringNullableFilter<"ProjectType"> | string | null
    CreatedAt?: DateTimeFilter<"ProjectType"> | Date | string
    UpdatedAt?: DateTimeFilter<"ProjectType"> | Date | string
    isActive?: BoolFilter<"ProjectType"> | boolean
    ProjectGroups?: ProjectGroupListRelationFilter
  }, "ProjectTypeId">

  export type ProjectTypeOrderByWithAggregationInput = {
    ProjectTypeId?: SortOrder
    Name?: SortOrder
    Description?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
    _count?: ProjectTypeCountOrderByAggregateInput
    _avg?: ProjectTypeAvgOrderByAggregateInput
    _max?: ProjectTypeMaxOrderByAggregateInput
    _min?: ProjectTypeMinOrderByAggregateInput
    _sum?: ProjectTypeSumOrderByAggregateInput
  }

  export type ProjectTypeScalarWhereWithAggregatesInput = {
    AND?: ProjectTypeScalarWhereWithAggregatesInput | ProjectTypeScalarWhereWithAggregatesInput[]
    OR?: ProjectTypeScalarWhereWithAggregatesInput[]
    NOT?: ProjectTypeScalarWhereWithAggregatesInput | ProjectTypeScalarWhereWithAggregatesInput[]
    ProjectTypeId?: IntWithAggregatesFilter<"ProjectType"> | number
    Name?: StringWithAggregatesFilter<"ProjectType"> | string
    Description?: StringNullableWithAggregatesFilter<"ProjectType"> | string | null
    CreatedAt?: DateTimeWithAggregatesFilter<"ProjectType"> | Date | string
    UpdatedAt?: DateTimeWithAggregatesFilter<"ProjectType"> | Date | string
    isActive?: BoolWithAggregatesFilter<"ProjectType"> | boolean
  }

  export type StaffWhereInput = {
    AND?: StaffWhereInput | StaffWhereInput[]
    OR?: StaffWhereInput[]
    NOT?: StaffWhereInput | StaffWhereInput[]
    StaffId?: IntFilter<"Staff"> | number
    StaffName?: StringFilter<"Staff"> | string
    Email?: StringFilter<"Staff"> | string
    Phone?: StringFilter<"Staff"> | string
    Password?: StringFilter<"Staff"> | string
    Role?: StringFilter<"Staff"> | string
    Description?: StringNullableFilter<"Staff"> | string | null
    CreatedAt?: DateTimeFilter<"Staff"> | Date | string
    UpdatedAt?: DateTimeFilter<"Staff"> | Date | string
    isActive?: BoolFilter<"Staff"> | boolean
    ConvenerGroups?: ProjectGroupListRelationFilter
    ExpertGroups?: ProjectGroupListRelationFilter
    GuideGroups?: ProjectGroupListRelationFilter
    GuideMeetings?: ProjectMeetingListRelationFilter
    Suggestions?: ProjectSuggestionListRelationFilter
  }

  export type StaffOrderByWithRelationInput = {
    StaffId?: SortOrder
    StaffName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Role?: SortOrder
    Description?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
    ConvenerGroups?: ProjectGroupOrderByRelationAggregateInput
    ExpertGroups?: ProjectGroupOrderByRelationAggregateInput
    GuideGroups?: ProjectGroupOrderByRelationAggregateInput
    GuideMeetings?: ProjectMeetingOrderByRelationAggregateInput
    Suggestions?: ProjectSuggestionOrderByRelationAggregateInput
  }

  export type StaffWhereUniqueInput = Prisma.AtLeast<{
    StaffId?: number
    Email?: string
    Phone?: string
    AND?: StaffWhereInput | StaffWhereInput[]
    OR?: StaffWhereInput[]
    NOT?: StaffWhereInput | StaffWhereInput[]
    StaffName?: StringFilter<"Staff"> | string
    Password?: StringFilter<"Staff"> | string
    Role?: StringFilter<"Staff"> | string
    Description?: StringNullableFilter<"Staff"> | string | null
    CreatedAt?: DateTimeFilter<"Staff"> | Date | string
    UpdatedAt?: DateTimeFilter<"Staff"> | Date | string
    isActive?: BoolFilter<"Staff"> | boolean
    ConvenerGroups?: ProjectGroupListRelationFilter
    ExpertGroups?: ProjectGroupListRelationFilter
    GuideGroups?: ProjectGroupListRelationFilter
    GuideMeetings?: ProjectMeetingListRelationFilter
    Suggestions?: ProjectSuggestionListRelationFilter
  }, "StaffId" | "Email" | "Phone">

  export type StaffOrderByWithAggregationInput = {
    StaffId?: SortOrder
    StaffName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Role?: SortOrder
    Description?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
    _count?: StaffCountOrderByAggregateInput
    _avg?: StaffAvgOrderByAggregateInput
    _max?: StaffMaxOrderByAggregateInput
    _min?: StaffMinOrderByAggregateInput
    _sum?: StaffSumOrderByAggregateInput
  }

  export type StaffScalarWhereWithAggregatesInput = {
    AND?: StaffScalarWhereWithAggregatesInput | StaffScalarWhereWithAggregatesInput[]
    OR?: StaffScalarWhereWithAggregatesInput[]
    NOT?: StaffScalarWhereWithAggregatesInput | StaffScalarWhereWithAggregatesInput[]
    StaffId?: IntWithAggregatesFilter<"Staff"> | number
    StaffName?: StringWithAggregatesFilter<"Staff"> | string
    Email?: StringWithAggregatesFilter<"Staff"> | string
    Phone?: StringWithAggregatesFilter<"Staff"> | string
    Password?: StringWithAggregatesFilter<"Staff"> | string
    Role?: StringWithAggregatesFilter<"Staff"> | string
    Description?: StringNullableWithAggregatesFilter<"Staff"> | string | null
    CreatedAt?: DateTimeWithAggregatesFilter<"Staff"> | Date | string
    UpdatedAt?: DateTimeWithAggregatesFilter<"Staff"> | Date | string
    isActive?: BoolWithAggregatesFilter<"Staff"> | boolean
  }

  export type StudentWhereInput = {
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    StudentId?: IntFilter<"Student"> | number
    StudentName?: StringFilter<"Student"> | string
    Email?: StringFilter<"Student"> | string
    Phone?: StringFilter<"Student"> | string
    Password?: StringFilter<"Student"> | string
    Description?: StringNullableFilter<"Student"> | string | null
    CreatedAt?: DateTimeFilter<"Student"> | Date | string
    UpdatedAt?: DateTimeFilter<"Student"> | Date | string
    isActive?: BoolFilter<"Student"> | boolean
    GroupMemberships?: ProjectGroupMemberListRelationFilter
    Attendances?: ProjectMeetingAttendanceListRelationFilter
  }

  export type StudentOrderByWithRelationInput = {
    StudentId?: SortOrder
    StudentName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Description?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
    GroupMemberships?: ProjectGroupMemberOrderByRelationAggregateInput
    Attendances?: ProjectMeetingAttendanceOrderByRelationAggregateInput
  }

  export type StudentWhereUniqueInput = Prisma.AtLeast<{
    StudentId?: number
    Email?: string
    Phone?: string
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    StudentName?: StringFilter<"Student"> | string
    Password?: StringFilter<"Student"> | string
    Description?: StringNullableFilter<"Student"> | string | null
    CreatedAt?: DateTimeFilter<"Student"> | Date | string
    UpdatedAt?: DateTimeFilter<"Student"> | Date | string
    isActive?: BoolFilter<"Student"> | boolean
    GroupMemberships?: ProjectGroupMemberListRelationFilter
    Attendances?: ProjectMeetingAttendanceListRelationFilter
  }, "StudentId" | "Email" | "Phone">

  export type StudentOrderByWithAggregationInput = {
    StudentId?: SortOrder
    StudentName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Description?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
    _count?: StudentCountOrderByAggregateInput
    _avg?: StudentAvgOrderByAggregateInput
    _max?: StudentMaxOrderByAggregateInput
    _min?: StudentMinOrderByAggregateInput
    _sum?: StudentSumOrderByAggregateInput
  }

  export type StudentScalarWhereWithAggregatesInput = {
    AND?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    OR?: StudentScalarWhereWithAggregatesInput[]
    NOT?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    StudentId?: IntWithAggregatesFilter<"Student"> | number
    StudentName?: StringWithAggregatesFilter<"Student"> | string
    Email?: StringWithAggregatesFilter<"Student"> | string
    Phone?: StringWithAggregatesFilter<"Student"> | string
    Password?: StringWithAggregatesFilter<"Student"> | string
    Description?: StringNullableWithAggregatesFilter<"Student"> | string | null
    CreatedAt?: DateTimeWithAggregatesFilter<"Student"> | Date | string
    UpdatedAt?: DateTimeWithAggregatesFilter<"Student"> | Date | string
    isActive?: BoolWithAggregatesFilter<"Student"> | boolean
  }

  export type AdminWhereInput = {
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    adminId?: IntFilter<"Admin"> | number
    name?: StringFilter<"Admin"> | string
    email?: StringFilter<"Admin"> | string
    password?: StringFilter<"Admin"> | string
    createdAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    isActive?: BoolFilter<"Admin"> | boolean
  }

  export type AdminOrderByWithRelationInput = {
    adminId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    isActive?: SortOrder
  }

  export type AdminWhereUniqueInput = Prisma.AtLeast<{
    adminId?: number
    email?: string
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    name?: StringFilter<"Admin"> | string
    password?: StringFilter<"Admin"> | string
    createdAt?: DateTimeNullableFilter<"Admin"> | Date | string | null
    isActive?: BoolFilter<"Admin"> | boolean
  }, "adminId" | "email">

  export type AdminOrderByWithAggregationInput = {
    adminId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    isActive?: SortOrder
    _count?: AdminCountOrderByAggregateInput
    _avg?: AdminAvgOrderByAggregateInput
    _max?: AdminMaxOrderByAggregateInput
    _min?: AdminMinOrderByAggregateInput
    _sum?: AdminSumOrderByAggregateInput
  }

  export type AdminScalarWhereWithAggregatesInput = {
    AND?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    OR?: AdminScalarWhereWithAggregatesInput[]
    NOT?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    adminId?: IntWithAggregatesFilter<"Admin"> | number
    name?: StringWithAggregatesFilter<"Admin"> | string
    email?: StringWithAggregatesFilter<"Admin"> | string
    password?: StringWithAggregatesFilter<"Admin"> | string
    createdAt?: DateTimeNullableWithAggregatesFilter<"Admin"> | Date | string | null
    isActive?: BoolWithAggregatesFilter<"Admin"> | boolean
  }

  export type ProjectGroupWhereInput = {
    AND?: ProjectGroupWhereInput | ProjectGroupWhereInput[]
    OR?: ProjectGroupWhereInput[]
    NOT?: ProjectGroupWhereInput | ProjectGroupWhereInput[]
    ProjectGroupId?: IntFilter<"ProjectGroup"> | number
    ProjectGroupName?: StringFilter<"ProjectGroup"> | string
    ProjectTypeId?: IntFilter<"ProjectGroup"> | number
    GuideStaffName?: StringNullableFilter<"ProjectGroup"> | string | null
    GuideStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    ProjectTitle?: StringFilter<"ProjectGroup"> | string
    ProjectArea?: StringFilter<"ProjectGroup"> | string
    ProjectDescription?: StringNullableFilter<"ProjectGroup"> | string | null
    AverageCPI?: FloatNullableFilter<"ProjectGroup"> | number | null
    ConvenerStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    ExpertStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    Status?: StringFilter<"ProjectGroup"> | string
    Description?: StringNullableFilter<"ProjectGroup"> | string | null
    Created?: DateTimeFilter<"ProjectGroup"> | Date | string
    Modified?: DateTimeFilter<"ProjectGroup"> | Date | string
    ConvenerStaff?: XOR<StaffNullableScalarRelationFilter, StaffWhereInput> | null
    ExpertStaff?: XOR<StaffNullableScalarRelationFilter, StaffWhereInput> | null
    GuideStaff?: XOR<StaffNullableScalarRelationFilter, StaffWhereInput> | null
    ProjectType?: XOR<ProjectTypeScalarRelationFilter, ProjectTypeWhereInput>
    Members?: ProjectGroupMemberListRelationFilter
    Meetings?: ProjectMeetingListRelationFilter
    Resources?: ProjectResourceListRelationFilter
    Suggestions?: ProjectSuggestionListRelationFilter
  }

  export type ProjectGroupOrderByWithRelationInput = {
    ProjectGroupId?: SortOrder
    ProjectGroupName?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffName?: SortOrderInput | SortOrder
    GuideStaffId?: SortOrderInput | SortOrder
    ProjectTitle?: SortOrder
    ProjectArea?: SortOrder
    ProjectDescription?: SortOrderInput | SortOrder
    AverageCPI?: SortOrderInput | SortOrder
    ConvenerStaffId?: SortOrderInput | SortOrder
    ExpertStaffId?: SortOrderInput | SortOrder
    Status?: SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    ConvenerStaff?: StaffOrderByWithRelationInput
    ExpertStaff?: StaffOrderByWithRelationInput
    GuideStaff?: StaffOrderByWithRelationInput
    ProjectType?: ProjectTypeOrderByWithRelationInput
    Members?: ProjectGroupMemberOrderByRelationAggregateInput
    Meetings?: ProjectMeetingOrderByRelationAggregateInput
    Resources?: ProjectResourceOrderByRelationAggregateInput
    Suggestions?: ProjectSuggestionOrderByRelationAggregateInput
  }

  export type ProjectGroupWhereUniqueInput = Prisma.AtLeast<{
    ProjectGroupId?: number
    AND?: ProjectGroupWhereInput | ProjectGroupWhereInput[]
    OR?: ProjectGroupWhereInput[]
    NOT?: ProjectGroupWhereInput | ProjectGroupWhereInput[]
    ProjectGroupName?: StringFilter<"ProjectGroup"> | string
    ProjectTypeId?: IntFilter<"ProjectGroup"> | number
    GuideStaffName?: StringNullableFilter<"ProjectGroup"> | string | null
    GuideStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    ProjectTitle?: StringFilter<"ProjectGroup"> | string
    ProjectArea?: StringFilter<"ProjectGroup"> | string
    ProjectDescription?: StringNullableFilter<"ProjectGroup"> | string | null
    AverageCPI?: FloatNullableFilter<"ProjectGroup"> | number | null
    ConvenerStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    ExpertStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    Status?: StringFilter<"ProjectGroup"> | string
    Description?: StringNullableFilter<"ProjectGroup"> | string | null
    Created?: DateTimeFilter<"ProjectGroup"> | Date | string
    Modified?: DateTimeFilter<"ProjectGroup"> | Date | string
    ConvenerStaff?: XOR<StaffNullableScalarRelationFilter, StaffWhereInput> | null
    ExpertStaff?: XOR<StaffNullableScalarRelationFilter, StaffWhereInput> | null
    GuideStaff?: XOR<StaffNullableScalarRelationFilter, StaffWhereInput> | null
    ProjectType?: XOR<ProjectTypeScalarRelationFilter, ProjectTypeWhereInput>
    Members?: ProjectGroupMemberListRelationFilter
    Meetings?: ProjectMeetingListRelationFilter
    Resources?: ProjectResourceListRelationFilter
    Suggestions?: ProjectSuggestionListRelationFilter
  }, "ProjectGroupId">

  export type ProjectGroupOrderByWithAggregationInput = {
    ProjectGroupId?: SortOrder
    ProjectGroupName?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffName?: SortOrderInput | SortOrder
    GuideStaffId?: SortOrderInput | SortOrder
    ProjectTitle?: SortOrder
    ProjectArea?: SortOrder
    ProjectDescription?: SortOrderInput | SortOrder
    AverageCPI?: SortOrderInput | SortOrder
    ConvenerStaffId?: SortOrderInput | SortOrder
    ExpertStaffId?: SortOrderInput | SortOrder
    Status?: SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    _count?: ProjectGroupCountOrderByAggregateInput
    _avg?: ProjectGroupAvgOrderByAggregateInput
    _max?: ProjectGroupMaxOrderByAggregateInput
    _min?: ProjectGroupMinOrderByAggregateInput
    _sum?: ProjectGroupSumOrderByAggregateInput
  }

  export type ProjectGroupScalarWhereWithAggregatesInput = {
    AND?: ProjectGroupScalarWhereWithAggregatesInput | ProjectGroupScalarWhereWithAggregatesInput[]
    OR?: ProjectGroupScalarWhereWithAggregatesInput[]
    NOT?: ProjectGroupScalarWhereWithAggregatesInput | ProjectGroupScalarWhereWithAggregatesInput[]
    ProjectGroupId?: IntWithAggregatesFilter<"ProjectGroup"> | number
    ProjectGroupName?: StringWithAggregatesFilter<"ProjectGroup"> | string
    ProjectTypeId?: IntWithAggregatesFilter<"ProjectGroup"> | number
    GuideStaffName?: StringNullableWithAggregatesFilter<"ProjectGroup"> | string | null
    GuideStaffId?: IntNullableWithAggregatesFilter<"ProjectGroup"> | number | null
    ProjectTitle?: StringWithAggregatesFilter<"ProjectGroup"> | string
    ProjectArea?: StringWithAggregatesFilter<"ProjectGroup"> | string
    ProjectDescription?: StringNullableWithAggregatesFilter<"ProjectGroup"> | string | null
    AverageCPI?: FloatNullableWithAggregatesFilter<"ProjectGroup"> | number | null
    ConvenerStaffId?: IntNullableWithAggregatesFilter<"ProjectGroup"> | number | null
    ExpertStaffId?: IntNullableWithAggregatesFilter<"ProjectGroup"> | number | null
    Status?: StringWithAggregatesFilter<"ProjectGroup"> | string
    Description?: StringNullableWithAggregatesFilter<"ProjectGroup"> | string | null
    Created?: DateTimeWithAggregatesFilter<"ProjectGroup"> | Date | string
    Modified?: DateTimeWithAggregatesFilter<"ProjectGroup"> | Date | string
  }

  export type ProjectGroupMemberWhereInput = {
    AND?: ProjectGroupMemberWhereInput | ProjectGroupMemberWhereInput[]
    OR?: ProjectGroupMemberWhereInput[]
    NOT?: ProjectGroupMemberWhereInput | ProjectGroupMemberWhereInput[]
    ProjectGroupMemberId?: IntFilter<"ProjectGroupMember"> | number
    ProjectGroupId?: IntFilter<"ProjectGroupMember"> | number
    StudentId?: IntFilter<"ProjectGroupMember"> | number
    IsGroupLeader?: BoolFilter<"ProjectGroupMember"> | boolean
    StudentCGPA?: FloatNullableFilter<"ProjectGroupMember"> | number | null
    Description?: StringNullableFilter<"ProjectGroupMember"> | string | null
    Created?: DateTimeFilter<"ProjectGroupMember"> | Date | string
    Modified?: DateTimeFilter<"ProjectGroupMember"> | Date | string
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
    Student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
  }

  export type ProjectGroupMemberOrderByWithRelationInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    IsGroupLeader?: SortOrder
    StudentCGPA?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    ProjectGroup?: ProjectGroupOrderByWithRelationInput
    Student?: StudentOrderByWithRelationInput
  }

  export type ProjectGroupMemberWhereUniqueInput = Prisma.AtLeast<{
    ProjectGroupMemberId?: number
    AND?: ProjectGroupMemberWhereInput | ProjectGroupMemberWhereInput[]
    OR?: ProjectGroupMemberWhereInput[]
    NOT?: ProjectGroupMemberWhereInput | ProjectGroupMemberWhereInput[]
    ProjectGroupId?: IntFilter<"ProjectGroupMember"> | number
    StudentId?: IntFilter<"ProjectGroupMember"> | number
    IsGroupLeader?: BoolFilter<"ProjectGroupMember"> | boolean
    StudentCGPA?: FloatNullableFilter<"ProjectGroupMember"> | number | null
    Description?: StringNullableFilter<"ProjectGroupMember"> | string | null
    Created?: DateTimeFilter<"ProjectGroupMember"> | Date | string
    Modified?: DateTimeFilter<"ProjectGroupMember"> | Date | string
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
    Student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
  }, "ProjectGroupMemberId">

  export type ProjectGroupMemberOrderByWithAggregationInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    IsGroupLeader?: SortOrder
    StudentCGPA?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    _count?: ProjectGroupMemberCountOrderByAggregateInput
    _avg?: ProjectGroupMemberAvgOrderByAggregateInput
    _max?: ProjectGroupMemberMaxOrderByAggregateInput
    _min?: ProjectGroupMemberMinOrderByAggregateInput
    _sum?: ProjectGroupMemberSumOrderByAggregateInput
  }

  export type ProjectGroupMemberScalarWhereWithAggregatesInput = {
    AND?: ProjectGroupMemberScalarWhereWithAggregatesInput | ProjectGroupMemberScalarWhereWithAggregatesInput[]
    OR?: ProjectGroupMemberScalarWhereWithAggregatesInput[]
    NOT?: ProjectGroupMemberScalarWhereWithAggregatesInput | ProjectGroupMemberScalarWhereWithAggregatesInput[]
    ProjectGroupMemberId?: IntWithAggregatesFilter<"ProjectGroupMember"> | number
    ProjectGroupId?: IntWithAggregatesFilter<"ProjectGroupMember"> | number
    StudentId?: IntWithAggregatesFilter<"ProjectGroupMember"> | number
    IsGroupLeader?: BoolWithAggregatesFilter<"ProjectGroupMember"> | boolean
    StudentCGPA?: FloatNullableWithAggregatesFilter<"ProjectGroupMember"> | number | null
    Description?: StringNullableWithAggregatesFilter<"ProjectGroupMember"> | string | null
    Created?: DateTimeWithAggregatesFilter<"ProjectGroupMember"> | Date | string
    Modified?: DateTimeWithAggregatesFilter<"ProjectGroupMember"> | Date | string
  }

  export type ProjectMeetingWhereInput = {
    AND?: ProjectMeetingWhereInput | ProjectMeetingWhereInput[]
    OR?: ProjectMeetingWhereInput[]
    NOT?: ProjectMeetingWhereInput | ProjectMeetingWhereInput[]
    ProjectMeetingId?: IntFilter<"ProjectMeeting"> | number
    ProjectGroupId?: IntFilter<"ProjectMeeting"> | number
    GuideStaffId?: IntFilter<"ProjectMeeting"> | number
    MeetingDateTime?: DateTimeFilter<"ProjectMeeting"> | Date | string
    MeetingPurpose?: StringFilter<"ProjectMeeting"> | string
    MeetingLocation?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingNotes?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingStatus?: StringFilter<"ProjectMeeting"> | string
    MeetingStatusDescription?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingStatusDatetime?: DateTimeNullableFilter<"ProjectMeeting"> | Date | string | null
    Description?: StringNullableFilter<"ProjectMeeting"> | string | null
    Created?: DateTimeFilter<"ProjectMeeting"> | Date | string
    Modified?: DateTimeFilter<"ProjectMeeting"> | Date | string
    GuideStaff?: XOR<StaffScalarRelationFilter, StaffWhereInput>
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
    Attendances?: ProjectMeetingAttendanceListRelationFilter
  }

  export type ProjectMeetingOrderByWithRelationInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
    MeetingDateTime?: SortOrder
    MeetingPurpose?: SortOrder
    MeetingLocation?: SortOrderInput | SortOrder
    MeetingNotes?: SortOrderInput | SortOrder
    MeetingStatus?: SortOrder
    MeetingStatusDescription?: SortOrderInput | SortOrder
    MeetingStatusDatetime?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    GuideStaff?: StaffOrderByWithRelationInput
    ProjectGroup?: ProjectGroupOrderByWithRelationInput
    Attendances?: ProjectMeetingAttendanceOrderByRelationAggregateInput
  }

  export type ProjectMeetingWhereUniqueInput = Prisma.AtLeast<{
    ProjectMeetingId?: number
    AND?: ProjectMeetingWhereInput | ProjectMeetingWhereInput[]
    OR?: ProjectMeetingWhereInput[]
    NOT?: ProjectMeetingWhereInput | ProjectMeetingWhereInput[]
    ProjectGroupId?: IntFilter<"ProjectMeeting"> | number
    GuideStaffId?: IntFilter<"ProjectMeeting"> | number
    MeetingDateTime?: DateTimeFilter<"ProjectMeeting"> | Date | string
    MeetingPurpose?: StringFilter<"ProjectMeeting"> | string
    MeetingLocation?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingNotes?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingStatus?: StringFilter<"ProjectMeeting"> | string
    MeetingStatusDescription?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingStatusDatetime?: DateTimeNullableFilter<"ProjectMeeting"> | Date | string | null
    Description?: StringNullableFilter<"ProjectMeeting"> | string | null
    Created?: DateTimeFilter<"ProjectMeeting"> | Date | string
    Modified?: DateTimeFilter<"ProjectMeeting"> | Date | string
    GuideStaff?: XOR<StaffScalarRelationFilter, StaffWhereInput>
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
    Attendances?: ProjectMeetingAttendanceListRelationFilter
  }, "ProjectMeetingId">

  export type ProjectMeetingOrderByWithAggregationInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
    MeetingDateTime?: SortOrder
    MeetingPurpose?: SortOrder
    MeetingLocation?: SortOrderInput | SortOrder
    MeetingNotes?: SortOrderInput | SortOrder
    MeetingStatus?: SortOrder
    MeetingStatusDescription?: SortOrderInput | SortOrder
    MeetingStatusDatetime?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    _count?: ProjectMeetingCountOrderByAggregateInput
    _avg?: ProjectMeetingAvgOrderByAggregateInput
    _max?: ProjectMeetingMaxOrderByAggregateInput
    _min?: ProjectMeetingMinOrderByAggregateInput
    _sum?: ProjectMeetingSumOrderByAggregateInput
  }

  export type ProjectMeetingScalarWhereWithAggregatesInput = {
    AND?: ProjectMeetingScalarWhereWithAggregatesInput | ProjectMeetingScalarWhereWithAggregatesInput[]
    OR?: ProjectMeetingScalarWhereWithAggregatesInput[]
    NOT?: ProjectMeetingScalarWhereWithAggregatesInput | ProjectMeetingScalarWhereWithAggregatesInput[]
    ProjectMeetingId?: IntWithAggregatesFilter<"ProjectMeeting"> | number
    ProjectGroupId?: IntWithAggregatesFilter<"ProjectMeeting"> | number
    GuideStaffId?: IntWithAggregatesFilter<"ProjectMeeting"> | number
    MeetingDateTime?: DateTimeWithAggregatesFilter<"ProjectMeeting"> | Date | string
    MeetingPurpose?: StringWithAggregatesFilter<"ProjectMeeting"> | string
    MeetingLocation?: StringNullableWithAggregatesFilter<"ProjectMeeting"> | string | null
    MeetingNotes?: StringNullableWithAggregatesFilter<"ProjectMeeting"> | string | null
    MeetingStatus?: StringWithAggregatesFilter<"ProjectMeeting"> | string
    MeetingStatusDescription?: StringNullableWithAggregatesFilter<"ProjectMeeting"> | string | null
    MeetingStatusDatetime?: DateTimeNullableWithAggregatesFilter<"ProjectMeeting"> | Date | string | null
    Description?: StringNullableWithAggregatesFilter<"ProjectMeeting"> | string | null
    Created?: DateTimeWithAggregatesFilter<"ProjectMeeting"> | Date | string
    Modified?: DateTimeWithAggregatesFilter<"ProjectMeeting"> | Date | string
  }

  export type ProjectMeetingAttendanceWhereInput = {
    AND?: ProjectMeetingAttendanceWhereInput | ProjectMeetingAttendanceWhereInput[]
    OR?: ProjectMeetingAttendanceWhereInput[]
    NOT?: ProjectMeetingAttendanceWhereInput | ProjectMeetingAttendanceWhereInput[]
    ProjectMeetingAttendanceId?: IntFilter<"ProjectMeetingAttendance"> | number
    ProjectMeetingId?: IntFilter<"ProjectMeetingAttendance"> | number
    StudentId?: IntFilter<"ProjectMeetingAttendance"> | number
    IsPresent?: BoolFilter<"ProjectMeetingAttendance"> | boolean
    AttendanceRemarks?: StringNullableFilter<"ProjectMeetingAttendance"> | string | null
    Description?: StringNullableFilter<"ProjectMeetingAttendance"> | string | null
    Created?: DateTimeFilter<"ProjectMeetingAttendance"> | Date | string
    Modified?: DateTimeFilter<"ProjectMeetingAttendance"> | Date | string
    ProjectMeeting?: XOR<ProjectMeetingScalarRelationFilter, ProjectMeetingWhereInput>
    Student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
  }

  export type ProjectMeetingAttendanceOrderByWithRelationInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
    IsPresent?: SortOrder
    AttendanceRemarks?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    ProjectMeeting?: ProjectMeetingOrderByWithRelationInput
    Student?: StudentOrderByWithRelationInput
  }

  export type ProjectMeetingAttendanceWhereUniqueInput = Prisma.AtLeast<{
    ProjectMeetingAttendanceId?: number
    ProjectMeetingId_StudentId?: ProjectMeetingAttendanceProjectMeetingIdStudentIdCompoundUniqueInput
    AND?: ProjectMeetingAttendanceWhereInput | ProjectMeetingAttendanceWhereInput[]
    OR?: ProjectMeetingAttendanceWhereInput[]
    NOT?: ProjectMeetingAttendanceWhereInput | ProjectMeetingAttendanceWhereInput[]
    ProjectMeetingId?: IntFilter<"ProjectMeetingAttendance"> | number
    StudentId?: IntFilter<"ProjectMeetingAttendance"> | number
    IsPresent?: BoolFilter<"ProjectMeetingAttendance"> | boolean
    AttendanceRemarks?: StringNullableFilter<"ProjectMeetingAttendance"> | string | null
    Description?: StringNullableFilter<"ProjectMeetingAttendance"> | string | null
    Created?: DateTimeFilter<"ProjectMeetingAttendance"> | Date | string
    Modified?: DateTimeFilter<"ProjectMeetingAttendance"> | Date | string
    ProjectMeeting?: XOR<ProjectMeetingScalarRelationFilter, ProjectMeetingWhereInput>
    Student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
  }, "ProjectMeetingAttendanceId" | "ProjectMeetingId_StudentId">

  export type ProjectMeetingAttendanceOrderByWithAggregationInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
    IsPresent?: SortOrder
    AttendanceRemarks?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    Created?: SortOrder
    Modified?: SortOrder
    _count?: ProjectMeetingAttendanceCountOrderByAggregateInput
    _avg?: ProjectMeetingAttendanceAvgOrderByAggregateInput
    _max?: ProjectMeetingAttendanceMaxOrderByAggregateInput
    _min?: ProjectMeetingAttendanceMinOrderByAggregateInput
    _sum?: ProjectMeetingAttendanceSumOrderByAggregateInput
  }

  export type ProjectMeetingAttendanceScalarWhereWithAggregatesInput = {
    AND?: ProjectMeetingAttendanceScalarWhereWithAggregatesInput | ProjectMeetingAttendanceScalarWhereWithAggregatesInput[]
    OR?: ProjectMeetingAttendanceScalarWhereWithAggregatesInput[]
    NOT?: ProjectMeetingAttendanceScalarWhereWithAggregatesInput | ProjectMeetingAttendanceScalarWhereWithAggregatesInput[]
    ProjectMeetingAttendanceId?: IntWithAggregatesFilter<"ProjectMeetingAttendance"> | number
    ProjectMeetingId?: IntWithAggregatesFilter<"ProjectMeetingAttendance"> | number
    StudentId?: IntWithAggregatesFilter<"ProjectMeetingAttendance"> | number
    IsPresent?: BoolWithAggregatesFilter<"ProjectMeetingAttendance"> | boolean
    AttendanceRemarks?: StringNullableWithAggregatesFilter<"ProjectMeetingAttendance"> | string | null
    Description?: StringNullableWithAggregatesFilter<"ProjectMeetingAttendance"> | string | null
    Created?: DateTimeWithAggregatesFilter<"ProjectMeetingAttendance"> | Date | string
    Modified?: DateTimeWithAggregatesFilter<"ProjectMeetingAttendance"> | Date | string
  }

  export type ProjectResourceWhereInput = {
    AND?: ProjectResourceWhereInput | ProjectResourceWhereInput[]
    OR?: ProjectResourceWhereInput[]
    NOT?: ProjectResourceWhereInput | ProjectResourceWhereInput[]
    ResourceId?: IntFilter<"ProjectResource"> | number
    ProjectGroupId?: IntFilter<"ProjectResource"> | number
    Title?: StringFilter<"ProjectResource"> | string
    Link?: StringFilter<"ProjectResource"> | string
    Type?: StringNullableFilter<"ProjectResource"> | string | null
    CreatedAt?: DateTimeFilter<"ProjectResource"> | Date | string
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
  }

  export type ProjectResourceOrderByWithRelationInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
    Title?: SortOrder
    Link?: SortOrder
    Type?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    ProjectGroup?: ProjectGroupOrderByWithRelationInput
  }

  export type ProjectResourceWhereUniqueInput = Prisma.AtLeast<{
    ResourceId?: number
    AND?: ProjectResourceWhereInput | ProjectResourceWhereInput[]
    OR?: ProjectResourceWhereInput[]
    NOT?: ProjectResourceWhereInput | ProjectResourceWhereInput[]
    ProjectGroupId?: IntFilter<"ProjectResource"> | number
    Title?: StringFilter<"ProjectResource"> | string
    Link?: StringFilter<"ProjectResource"> | string
    Type?: StringNullableFilter<"ProjectResource"> | string | null
    CreatedAt?: DateTimeFilter<"ProjectResource"> | Date | string
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
  }, "ResourceId">

  export type ProjectResourceOrderByWithAggregationInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
    Title?: SortOrder
    Link?: SortOrder
    Type?: SortOrderInput | SortOrder
    CreatedAt?: SortOrder
    _count?: ProjectResourceCountOrderByAggregateInput
    _avg?: ProjectResourceAvgOrderByAggregateInput
    _max?: ProjectResourceMaxOrderByAggregateInput
    _min?: ProjectResourceMinOrderByAggregateInput
    _sum?: ProjectResourceSumOrderByAggregateInput
  }

  export type ProjectResourceScalarWhereWithAggregatesInput = {
    AND?: ProjectResourceScalarWhereWithAggregatesInput | ProjectResourceScalarWhereWithAggregatesInput[]
    OR?: ProjectResourceScalarWhereWithAggregatesInput[]
    NOT?: ProjectResourceScalarWhereWithAggregatesInput | ProjectResourceScalarWhereWithAggregatesInput[]
    ResourceId?: IntWithAggregatesFilter<"ProjectResource"> | number
    ProjectGroupId?: IntWithAggregatesFilter<"ProjectResource"> | number
    Title?: StringWithAggregatesFilter<"ProjectResource"> | string
    Link?: StringWithAggregatesFilter<"ProjectResource"> | string
    Type?: StringNullableWithAggregatesFilter<"ProjectResource"> | string | null
    CreatedAt?: DateTimeWithAggregatesFilter<"ProjectResource"> | Date | string
  }

  export type ProjectSuggestionWhereInput = {
    AND?: ProjectSuggestionWhereInput | ProjectSuggestionWhereInput[]
    OR?: ProjectSuggestionWhereInput[]
    NOT?: ProjectSuggestionWhereInput | ProjectSuggestionWhereInput[]
    SuggestionId?: IntFilter<"ProjectSuggestion"> | number
    ProjectGroupId?: IntFilter<"ProjectSuggestion"> | number
    StaffId?: IntFilter<"ProjectSuggestion"> | number
    Content?: StringFilter<"ProjectSuggestion"> | string
    CreatedAt?: DateTimeFilter<"ProjectSuggestion"> | Date | string
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
    Staff?: XOR<StaffScalarRelationFilter, StaffWhereInput>
  }

  export type ProjectSuggestionOrderByWithRelationInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
    Content?: SortOrder
    CreatedAt?: SortOrder
    ProjectGroup?: ProjectGroupOrderByWithRelationInput
    Staff?: StaffOrderByWithRelationInput
  }

  export type ProjectSuggestionWhereUniqueInput = Prisma.AtLeast<{
    SuggestionId?: number
    AND?: ProjectSuggestionWhereInput | ProjectSuggestionWhereInput[]
    OR?: ProjectSuggestionWhereInput[]
    NOT?: ProjectSuggestionWhereInput | ProjectSuggestionWhereInput[]
    ProjectGroupId?: IntFilter<"ProjectSuggestion"> | number
    StaffId?: IntFilter<"ProjectSuggestion"> | number
    Content?: StringFilter<"ProjectSuggestion"> | string
    CreatedAt?: DateTimeFilter<"ProjectSuggestion"> | Date | string
    ProjectGroup?: XOR<ProjectGroupScalarRelationFilter, ProjectGroupWhereInput>
    Staff?: XOR<StaffScalarRelationFilter, StaffWhereInput>
  }, "SuggestionId">

  export type ProjectSuggestionOrderByWithAggregationInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
    Content?: SortOrder
    CreatedAt?: SortOrder
    _count?: ProjectSuggestionCountOrderByAggregateInput
    _avg?: ProjectSuggestionAvgOrderByAggregateInput
    _max?: ProjectSuggestionMaxOrderByAggregateInput
    _min?: ProjectSuggestionMinOrderByAggregateInput
    _sum?: ProjectSuggestionSumOrderByAggregateInput
  }

  export type ProjectSuggestionScalarWhereWithAggregatesInput = {
    AND?: ProjectSuggestionScalarWhereWithAggregatesInput | ProjectSuggestionScalarWhereWithAggregatesInput[]
    OR?: ProjectSuggestionScalarWhereWithAggregatesInput[]
    NOT?: ProjectSuggestionScalarWhereWithAggregatesInput | ProjectSuggestionScalarWhereWithAggregatesInput[]
    SuggestionId?: IntWithAggregatesFilter<"ProjectSuggestion"> | number
    ProjectGroupId?: IntWithAggregatesFilter<"ProjectSuggestion"> | number
    StaffId?: IntWithAggregatesFilter<"ProjectSuggestion"> | number
    Content?: StringWithAggregatesFilter<"ProjectSuggestion"> | string
    CreatedAt?: DateTimeWithAggregatesFilter<"ProjectSuggestion"> | Date | string
  }

  export type ProjectTypeCreateInput = {
    Name: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ProjectGroups?: ProjectGroupCreateNestedManyWithoutProjectTypeInput
  }

  export type ProjectTypeUncheckedCreateInput = {
    ProjectTypeId?: number
    Name: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ProjectGroups?: ProjectGroupUncheckedCreateNestedManyWithoutProjectTypeInput
  }

  export type ProjectTypeUpdateInput = {
    Name?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ProjectGroups?: ProjectGroupUpdateManyWithoutProjectTypeNestedInput
  }

  export type ProjectTypeUncheckedUpdateInput = {
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    Name?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ProjectGroups?: ProjectGroupUncheckedUpdateManyWithoutProjectTypeNestedInput
  }

  export type ProjectTypeCreateManyInput = {
    ProjectTypeId?: number
    Name: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
  }

  export type ProjectTypeUpdateManyMutationInput = {
    Name?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProjectTypeUncheckedUpdateManyInput = {
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    Name?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type StaffCreateInput = {
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutStaffInput
  }

  export type StaffUncheckedCreateInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupUncheckedCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupUncheckedCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupUncheckedCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingUncheckedCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutStaffInput
  }

  export type StaffUpdateInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutStaffNestedInput
  }

  export type StaffUncheckedUpdateInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUncheckedUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUncheckedUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUncheckedUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUncheckedUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutStaffNestedInput
  }

  export type StaffCreateManyInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
  }

  export type StaffUpdateManyMutationInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type StaffUncheckedUpdateManyInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type StudentCreateInput = {
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    GroupMemberships?: ProjectGroupMemberCreateNestedManyWithoutStudentInput
    Attendances?: ProjectMeetingAttendanceCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateInput = {
    StudentId?: number
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    GroupMemberships?: ProjectGroupMemberUncheckedCreateNestedManyWithoutStudentInput
    Attendances?: ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentUpdateInput = {
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    GroupMemberships?: ProjectGroupMemberUpdateManyWithoutStudentNestedInput
    Attendances?: ProjectMeetingAttendanceUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateInput = {
    StudentId?: IntFieldUpdateOperationsInput | number
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    GroupMemberships?: ProjectGroupMemberUncheckedUpdateManyWithoutStudentNestedInput
    Attendances?: ProjectMeetingAttendanceUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateManyInput = {
    StudentId?: number
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
  }

  export type StudentUpdateManyMutationInput = {
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type StudentUncheckedUpdateManyInput = {
    StudentId?: IntFieldUpdateOperationsInput | number
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AdminCreateInput = {
    name: string
    email: string
    password: string
    createdAt?: Date | string | null
    isActive?: boolean
  }

  export type AdminUncheckedCreateInput = {
    adminId?: number
    name: string
    email: string
    password: string
    createdAt?: Date | string | null
    isActive?: boolean
  }

  export type AdminUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AdminUncheckedUpdateInput = {
    adminId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AdminCreateManyInput = {
    adminId?: number
    name: string
    email: string
    password: string
    createdAt?: Date | string | null
    isActive?: boolean
  }

  export type AdminUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AdminUncheckedUpdateManyInput = {
    adminId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProjectGroupCreateInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUpdateInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupCreateManyInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupUpdateManyMutationInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupUncheckedUpdateManyInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberCreateInput = {
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ProjectGroup: ProjectGroupCreateNestedOneWithoutMembersInput
    Student: StudentCreateNestedOneWithoutGroupMembershipsInput
  }

  export type ProjectGroupMemberUncheckedCreateInput = {
    ProjectGroupMemberId?: number
    ProjectGroupId: number
    StudentId: number
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupMemberUpdateInput = {
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutMembersNestedInput
    Student?: StudentUpdateOneRequiredWithoutGroupMembershipsNestedInput
  }

  export type ProjectGroupMemberUncheckedUpdateInput = {
    ProjectGroupMemberId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberCreateManyInput = {
    ProjectGroupMemberId?: number
    ProjectGroupId: number
    StudentId: number
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupMemberUpdateManyMutationInput = {
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberUncheckedUpdateManyInput = {
    ProjectGroupMemberId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingCreateInput = {
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    GuideStaff: StaffCreateNestedOneWithoutGuideMeetingsInput
    ProjectGroup: ProjectGroupCreateNestedOneWithoutMeetingsInput
    Attendances?: ProjectMeetingAttendanceCreateNestedManyWithoutProjectMeetingInput
  }

  export type ProjectMeetingUncheckedCreateInput = {
    ProjectMeetingId?: number
    ProjectGroupId: number
    GuideStaffId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Attendances?: ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutProjectMeetingInput
  }

  export type ProjectMeetingUpdateInput = {
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    GuideStaff?: StaffUpdateOneRequiredWithoutGuideMeetingsNestedInput
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutMeetingsNestedInput
    Attendances?: ProjectMeetingAttendanceUpdateManyWithoutProjectMeetingNestedInput
  }

  export type ProjectMeetingUncheckedUpdateInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    GuideStaffId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Attendances?: ProjectMeetingAttendanceUncheckedUpdateManyWithoutProjectMeetingNestedInput
  }

  export type ProjectMeetingCreateManyInput = {
    ProjectMeetingId?: number
    ProjectGroupId: number
    GuideStaffId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingUpdateManyMutationInput = {
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingUncheckedUpdateManyInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    GuideStaffId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceCreateInput = {
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ProjectMeeting: ProjectMeetingCreateNestedOneWithoutAttendancesInput
    Student: StudentCreateNestedOneWithoutAttendancesInput
  }

  export type ProjectMeetingAttendanceUncheckedCreateInput = {
    ProjectMeetingAttendanceId?: number
    ProjectMeetingId: number
    StudentId: number
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingAttendanceUpdateInput = {
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectMeeting?: ProjectMeetingUpdateOneRequiredWithoutAttendancesNestedInput
    Student?: StudentUpdateOneRequiredWithoutAttendancesNestedInput
  }

  export type ProjectMeetingAttendanceUncheckedUpdateInput = {
    ProjectMeetingAttendanceId?: IntFieldUpdateOperationsInput | number
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceCreateManyInput = {
    ProjectMeetingAttendanceId?: number
    ProjectMeetingId: number
    StudentId: number
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingAttendanceUpdateManyMutationInput = {
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceUncheckedUpdateManyInput = {
    ProjectMeetingAttendanceId?: IntFieldUpdateOperationsInput | number
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectResourceCreateInput = {
    Title: string
    Link: string
    Type?: string | null
    CreatedAt?: Date | string
    ProjectGroup: ProjectGroupCreateNestedOneWithoutResourcesInput
  }

  export type ProjectResourceUncheckedCreateInput = {
    ResourceId?: number
    ProjectGroupId: number
    Title: string
    Link: string
    Type?: string | null
    CreatedAt?: Date | string
  }

  export type ProjectResourceUpdateInput = {
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutResourcesNestedInput
  }

  export type ProjectResourceUncheckedUpdateInput = {
    ResourceId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectResourceCreateManyInput = {
    ResourceId?: number
    ProjectGroupId: number
    Title: string
    Link: string
    Type?: string | null
    CreatedAt?: Date | string
  }

  export type ProjectResourceUpdateManyMutationInput = {
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectResourceUncheckedUpdateManyInput = {
    ResourceId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionCreateInput = {
    Content: string
    CreatedAt?: Date | string
    ProjectGroup: ProjectGroupCreateNestedOneWithoutSuggestionsInput
    Staff: StaffCreateNestedOneWithoutSuggestionsInput
  }

  export type ProjectSuggestionUncheckedCreateInput = {
    SuggestionId?: number
    ProjectGroupId: number
    StaffId: number
    Content: string
    CreatedAt?: Date | string
  }

  export type ProjectSuggestionUpdateInput = {
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutSuggestionsNestedInput
    Staff?: StaffUpdateOneRequiredWithoutSuggestionsNestedInput
  }

  export type ProjectSuggestionUncheckedUpdateInput = {
    SuggestionId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    StaffId?: IntFieldUpdateOperationsInput | number
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionCreateManyInput = {
    SuggestionId?: number
    ProjectGroupId: number
    StaffId: number
    Content: string
    CreatedAt?: Date | string
  }

  export type ProjectSuggestionUpdateManyMutationInput = {
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionUncheckedUpdateManyInput = {
    SuggestionId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    StaffId?: IntFieldUpdateOperationsInput | number
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ProjectGroupListRelationFilter = {
    every?: ProjectGroupWhereInput
    some?: ProjectGroupWhereInput
    none?: ProjectGroupWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ProjectGroupOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectTypeCountOrderByAggregateInput = {
    ProjectTypeId?: SortOrder
    Name?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type ProjectTypeAvgOrderByAggregateInput = {
    ProjectTypeId?: SortOrder
  }

  export type ProjectTypeMaxOrderByAggregateInput = {
    ProjectTypeId?: SortOrder
    Name?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type ProjectTypeMinOrderByAggregateInput = {
    ProjectTypeId?: SortOrder
    Name?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type ProjectTypeSumOrderByAggregateInput = {
    ProjectTypeId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ProjectMeetingListRelationFilter = {
    every?: ProjectMeetingWhereInput
    some?: ProjectMeetingWhereInput
    none?: ProjectMeetingWhereInput
  }

  export type ProjectSuggestionListRelationFilter = {
    every?: ProjectSuggestionWhereInput
    some?: ProjectSuggestionWhereInput
    none?: ProjectSuggestionWhereInput
  }

  export type ProjectMeetingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectSuggestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StaffCountOrderByAggregateInput = {
    StaffId?: SortOrder
    StaffName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Role?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type StaffAvgOrderByAggregateInput = {
    StaffId?: SortOrder
  }

  export type StaffMaxOrderByAggregateInput = {
    StaffId?: SortOrder
    StaffName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Role?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type StaffMinOrderByAggregateInput = {
    StaffId?: SortOrder
    StaffName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Role?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type StaffSumOrderByAggregateInput = {
    StaffId?: SortOrder
  }

  export type ProjectGroupMemberListRelationFilter = {
    every?: ProjectGroupMemberWhereInput
    some?: ProjectGroupMemberWhereInput
    none?: ProjectGroupMemberWhereInput
  }

  export type ProjectMeetingAttendanceListRelationFilter = {
    every?: ProjectMeetingAttendanceWhereInput
    some?: ProjectMeetingAttendanceWhereInput
    none?: ProjectMeetingAttendanceWhereInput
  }

  export type ProjectGroupMemberOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectMeetingAttendanceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentCountOrderByAggregateInput = {
    StudentId?: SortOrder
    StudentName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type StudentAvgOrderByAggregateInput = {
    StudentId?: SortOrder
  }

  export type StudentMaxOrderByAggregateInput = {
    StudentId?: SortOrder
    StudentName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type StudentMinOrderByAggregateInput = {
    StudentId?: SortOrder
    StudentName?: SortOrder
    Email?: SortOrder
    Phone?: SortOrder
    Password?: SortOrder
    Description?: SortOrder
    CreatedAt?: SortOrder
    UpdatedAt?: SortOrder
    isActive?: SortOrder
  }

  export type StudentSumOrderByAggregateInput = {
    StudentId?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type AdminCountOrderByAggregateInput = {
    adminId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    isActive?: SortOrder
  }

  export type AdminAvgOrderByAggregateInput = {
    adminId?: SortOrder
  }

  export type AdminMaxOrderByAggregateInput = {
    adminId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    isActive?: SortOrder
  }

  export type AdminMinOrderByAggregateInput = {
    adminId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    isActive?: SortOrder
  }

  export type AdminSumOrderByAggregateInput = {
    adminId?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type StaffNullableScalarRelationFilter = {
    is?: StaffWhereInput | null
    isNot?: StaffWhereInput | null
  }

  export type ProjectTypeScalarRelationFilter = {
    is?: ProjectTypeWhereInput
    isNot?: ProjectTypeWhereInput
  }

  export type ProjectResourceListRelationFilter = {
    every?: ProjectResourceWhereInput
    some?: ProjectResourceWhereInput
    none?: ProjectResourceWhereInput
  }

  export type ProjectResourceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectGroupCountOrderByAggregateInput = {
    ProjectGroupId?: SortOrder
    ProjectGroupName?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffName?: SortOrder
    GuideStaffId?: SortOrder
    ProjectTitle?: SortOrder
    ProjectArea?: SortOrder
    ProjectDescription?: SortOrder
    AverageCPI?: SortOrder
    ConvenerStaffId?: SortOrder
    ExpertStaffId?: SortOrder
    Status?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectGroupAvgOrderByAggregateInput = {
    ProjectGroupId?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffId?: SortOrder
    AverageCPI?: SortOrder
    ConvenerStaffId?: SortOrder
    ExpertStaffId?: SortOrder
  }

  export type ProjectGroupMaxOrderByAggregateInput = {
    ProjectGroupId?: SortOrder
    ProjectGroupName?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffName?: SortOrder
    GuideStaffId?: SortOrder
    ProjectTitle?: SortOrder
    ProjectArea?: SortOrder
    ProjectDescription?: SortOrder
    AverageCPI?: SortOrder
    ConvenerStaffId?: SortOrder
    ExpertStaffId?: SortOrder
    Status?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectGroupMinOrderByAggregateInput = {
    ProjectGroupId?: SortOrder
    ProjectGroupName?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffName?: SortOrder
    GuideStaffId?: SortOrder
    ProjectTitle?: SortOrder
    ProjectArea?: SortOrder
    ProjectDescription?: SortOrder
    AverageCPI?: SortOrder
    ConvenerStaffId?: SortOrder
    ExpertStaffId?: SortOrder
    Status?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectGroupSumOrderByAggregateInput = {
    ProjectGroupId?: SortOrder
    ProjectTypeId?: SortOrder
    GuideStaffId?: SortOrder
    AverageCPI?: SortOrder
    ConvenerStaffId?: SortOrder
    ExpertStaffId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ProjectGroupScalarRelationFilter = {
    is?: ProjectGroupWhereInput
    isNot?: ProjectGroupWhereInput
  }

  export type StudentScalarRelationFilter = {
    is?: StudentWhereInput
    isNot?: StudentWhereInput
  }

  export type ProjectGroupMemberCountOrderByAggregateInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    IsGroupLeader?: SortOrder
    StudentCGPA?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectGroupMemberAvgOrderByAggregateInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    StudentCGPA?: SortOrder
  }

  export type ProjectGroupMemberMaxOrderByAggregateInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    IsGroupLeader?: SortOrder
    StudentCGPA?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectGroupMemberMinOrderByAggregateInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    IsGroupLeader?: SortOrder
    StudentCGPA?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectGroupMemberSumOrderByAggregateInput = {
    ProjectGroupMemberId?: SortOrder
    ProjectGroupId?: SortOrder
    StudentId?: SortOrder
    StudentCGPA?: SortOrder
  }

  export type StaffScalarRelationFilter = {
    is?: StaffWhereInput
    isNot?: StaffWhereInput
  }

  export type ProjectMeetingCountOrderByAggregateInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
    MeetingDateTime?: SortOrder
    MeetingPurpose?: SortOrder
    MeetingLocation?: SortOrder
    MeetingNotes?: SortOrder
    MeetingStatus?: SortOrder
    MeetingStatusDescription?: SortOrder
    MeetingStatusDatetime?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectMeetingAvgOrderByAggregateInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
  }

  export type ProjectMeetingMaxOrderByAggregateInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
    MeetingDateTime?: SortOrder
    MeetingPurpose?: SortOrder
    MeetingLocation?: SortOrder
    MeetingNotes?: SortOrder
    MeetingStatus?: SortOrder
    MeetingStatusDescription?: SortOrder
    MeetingStatusDatetime?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectMeetingMinOrderByAggregateInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
    MeetingDateTime?: SortOrder
    MeetingPurpose?: SortOrder
    MeetingLocation?: SortOrder
    MeetingNotes?: SortOrder
    MeetingStatus?: SortOrder
    MeetingStatusDescription?: SortOrder
    MeetingStatusDatetime?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectMeetingSumOrderByAggregateInput = {
    ProjectMeetingId?: SortOrder
    ProjectGroupId?: SortOrder
    GuideStaffId?: SortOrder
  }

  export type ProjectMeetingScalarRelationFilter = {
    is?: ProjectMeetingWhereInput
    isNot?: ProjectMeetingWhereInput
  }

  export type ProjectMeetingAttendanceProjectMeetingIdStudentIdCompoundUniqueInput = {
    ProjectMeetingId: number
    StudentId: number
  }

  export type ProjectMeetingAttendanceCountOrderByAggregateInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
    IsPresent?: SortOrder
    AttendanceRemarks?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectMeetingAttendanceAvgOrderByAggregateInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
  }

  export type ProjectMeetingAttendanceMaxOrderByAggregateInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
    IsPresent?: SortOrder
    AttendanceRemarks?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectMeetingAttendanceMinOrderByAggregateInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
    IsPresent?: SortOrder
    AttendanceRemarks?: SortOrder
    Description?: SortOrder
    Created?: SortOrder
    Modified?: SortOrder
  }

  export type ProjectMeetingAttendanceSumOrderByAggregateInput = {
    ProjectMeetingAttendanceId?: SortOrder
    ProjectMeetingId?: SortOrder
    StudentId?: SortOrder
  }

  export type ProjectResourceCountOrderByAggregateInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
    Title?: SortOrder
    Link?: SortOrder
    Type?: SortOrder
    CreatedAt?: SortOrder
  }

  export type ProjectResourceAvgOrderByAggregateInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
  }

  export type ProjectResourceMaxOrderByAggregateInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
    Title?: SortOrder
    Link?: SortOrder
    Type?: SortOrder
    CreatedAt?: SortOrder
  }

  export type ProjectResourceMinOrderByAggregateInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
    Title?: SortOrder
    Link?: SortOrder
    Type?: SortOrder
    CreatedAt?: SortOrder
  }

  export type ProjectResourceSumOrderByAggregateInput = {
    ResourceId?: SortOrder
    ProjectGroupId?: SortOrder
  }

  export type ProjectSuggestionCountOrderByAggregateInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
    Content?: SortOrder
    CreatedAt?: SortOrder
  }

  export type ProjectSuggestionAvgOrderByAggregateInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
  }

  export type ProjectSuggestionMaxOrderByAggregateInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
    Content?: SortOrder
    CreatedAt?: SortOrder
  }

  export type ProjectSuggestionMinOrderByAggregateInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
    Content?: SortOrder
    CreatedAt?: SortOrder
  }

  export type ProjectSuggestionSumOrderByAggregateInput = {
    SuggestionId?: SortOrder
    ProjectGroupId?: SortOrder
    StaffId?: SortOrder
  }

  export type ProjectGroupCreateNestedManyWithoutProjectTypeInput = {
    create?: XOR<ProjectGroupCreateWithoutProjectTypeInput, ProjectGroupUncheckedCreateWithoutProjectTypeInput> | ProjectGroupCreateWithoutProjectTypeInput[] | ProjectGroupUncheckedCreateWithoutProjectTypeInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutProjectTypeInput | ProjectGroupCreateOrConnectWithoutProjectTypeInput[]
    createMany?: ProjectGroupCreateManyProjectTypeInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectGroupUncheckedCreateNestedManyWithoutProjectTypeInput = {
    create?: XOR<ProjectGroupCreateWithoutProjectTypeInput, ProjectGroupUncheckedCreateWithoutProjectTypeInput> | ProjectGroupCreateWithoutProjectTypeInput[] | ProjectGroupUncheckedCreateWithoutProjectTypeInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutProjectTypeInput | ProjectGroupCreateOrConnectWithoutProjectTypeInput[]
    createMany?: ProjectGroupCreateManyProjectTypeInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ProjectGroupUpdateManyWithoutProjectTypeNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutProjectTypeInput, ProjectGroupUncheckedCreateWithoutProjectTypeInput> | ProjectGroupCreateWithoutProjectTypeInput[] | ProjectGroupUncheckedCreateWithoutProjectTypeInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutProjectTypeInput | ProjectGroupCreateOrConnectWithoutProjectTypeInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutProjectTypeInput | ProjectGroupUpsertWithWhereUniqueWithoutProjectTypeInput[]
    createMany?: ProjectGroupCreateManyProjectTypeInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutProjectTypeInput | ProjectGroupUpdateWithWhereUniqueWithoutProjectTypeInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutProjectTypeInput | ProjectGroupUpdateManyWithWhereWithoutProjectTypeInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectGroupUncheckedUpdateManyWithoutProjectTypeNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutProjectTypeInput, ProjectGroupUncheckedCreateWithoutProjectTypeInput> | ProjectGroupCreateWithoutProjectTypeInput[] | ProjectGroupUncheckedCreateWithoutProjectTypeInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutProjectTypeInput | ProjectGroupCreateOrConnectWithoutProjectTypeInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutProjectTypeInput | ProjectGroupUpsertWithWhereUniqueWithoutProjectTypeInput[]
    createMany?: ProjectGroupCreateManyProjectTypeInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutProjectTypeInput | ProjectGroupUpdateWithWhereUniqueWithoutProjectTypeInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutProjectTypeInput | ProjectGroupUpdateManyWithWhereWithoutProjectTypeInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectGroupCreateNestedManyWithoutConvenerStaffInput = {
    create?: XOR<ProjectGroupCreateWithoutConvenerStaffInput, ProjectGroupUncheckedCreateWithoutConvenerStaffInput> | ProjectGroupCreateWithoutConvenerStaffInput[] | ProjectGroupUncheckedCreateWithoutConvenerStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutConvenerStaffInput | ProjectGroupCreateOrConnectWithoutConvenerStaffInput[]
    createMany?: ProjectGroupCreateManyConvenerStaffInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectGroupCreateNestedManyWithoutExpertStaffInput = {
    create?: XOR<ProjectGroupCreateWithoutExpertStaffInput, ProjectGroupUncheckedCreateWithoutExpertStaffInput> | ProjectGroupCreateWithoutExpertStaffInput[] | ProjectGroupUncheckedCreateWithoutExpertStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutExpertStaffInput | ProjectGroupCreateOrConnectWithoutExpertStaffInput[]
    createMany?: ProjectGroupCreateManyExpertStaffInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectGroupCreateNestedManyWithoutGuideStaffInput = {
    create?: XOR<ProjectGroupCreateWithoutGuideStaffInput, ProjectGroupUncheckedCreateWithoutGuideStaffInput> | ProjectGroupCreateWithoutGuideStaffInput[] | ProjectGroupUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutGuideStaffInput | ProjectGroupCreateOrConnectWithoutGuideStaffInput[]
    createMany?: ProjectGroupCreateManyGuideStaffInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectMeetingCreateNestedManyWithoutGuideStaffInput = {
    create?: XOR<ProjectMeetingCreateWithoutGuideStaffInput, ProjectMeetingUncheckedCreateWithoutGuideStaffInput> | ProjectMeetingCreateWithoutGuideStaffInput[] | ProjectMeetingUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutGuideStaffInput | ProjectMeetingCreateOrConnectWithoutGuideStaffInput[]
    createMany?: ProjectMeetingCreateManyGuideStaffInputEnvelope
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
  }

  export type ProjectSuggestionCreateNestedManyWithoutStaffInput = {
    create?: XOR<ProjectSuggestionCreateWithoutStaffInput, ProjectSuggestionUncheckedCreateWithoutStaffInput> | ProjectSuggestionCreateWithoutStaffInput[] | ProjectSuggestionUncheckedCreateWithoutStaffInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutStaffInput | ProjectSuggestionCreateOrConnectWithoutStaffInput[]
    createMany?: ProjectSuggestionCreateManyStaffInputEnvelope
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
  }

  export type ProjectGroupUncheckedCreateNestedManyWithoutConvenerStaffInput = {
    create?: XOR<ProjectGroupCreateWithoutConvenerStaffInput, ProjectGroupUncheckedCreateWithoutConvenerStaffInput> | ProjectGroupCreateWithoutConvenerStaffInput[] | ProjectGroupUncheckedCreateWithoutConvenerStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutConvenerStaffInput | ProjectGroupCreateOrConnectWithoutConvenerStaffInput[]
    createMany?: ProjectGroupCreateManyConvenerStaffInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectGroupUncheckedCreateNestedManyWithoutExpertStaffInput = {
    create?: XOR<ProjectGroupCreateWithoutExpertStaffInput, ProjectGroupUncheckedCreateWithoutExpertStaffInput> | ProjectGroupCreateWithoutExpertStaffInput[] | ProjectGroupUncheckedCreateWithoutExpertStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutExpertStaffInput | ProjectGroupCreateOrConnectWithoutExpertStaffInput[]
    createMany?: ProjectGroupCreateManyExpertStaffInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectGroupUncheckedCreateNestedManyWithoutGuideStaffInput = {
    create?: XOR<ProjectGroupCreateWithoutGuideStaffInput, ProjectGroupUncheckedCreateWithoutGuideStaffInput> | ProjectGroupCreateWithoutGuideStaffInput[] | ProjectGroupUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutGuideStaffInput | ProjectGroupCreateOrConnectWithoutGuideStaffInput[]
    createMany?: ProjectGroupCreateManyGuideStaffInputEnvelope
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
  }

  export type ProjectMeetingUncheckedCreateNestedManyWithoutGuideStaffInput = {
    create?: XOR<ProjectMeetingCreateWithoutGuideStaffInput, ProjectMeetingUncheckedCreateWithoutGuideStaffInput> | ProjectMeetingCreateWithoutGuideStaffInput[] | ProjectMeetingUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutGuideStaffInput | ProjectMeetingCreateOrConnectWithoutGuideStaffInput[]
    createMany?: ProjectMeetingCreateManyGuideStaffInputEnvelope
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
  }

  export type ProjectSuggestionUncheckedCreateNestedManyWithoutStaffInput = {
    create?: XOR<ProjectSuggestionCreateWithoutStaffInput, ProjectSuggestionUncheckedCreateWithoutStaffInput> | ProjectSuggestionCreateWithoutStaffInput[] | ProjectSuggestionUncheckedCreateWithoutStaffInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutStaffInput | ProjectSuggestionCreateOrConnectWithoutStaffInput[]
    createMany?: ProjectSuggestionCreateManyStaffInputEnvelope
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
  }

  export type ProjectGroupUpdateManyWithoutConvenerStaffNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutConvenerStaffInput, ProjectGroupUncheckedCreateWithoutConvenerStaffInput> | ProjectGroupCreateWithoutConvenerStaffInput[] | ProjectGroupUncheckedCreateWithoutConvenerStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutConvenerStaffInput | ProjectGroupCreateOrConnectWithoutConvenerStaffInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutConvenerStaffInput | ProjectGroupUpsertWithWhereUniqueWithoutConvenerStaffInput[]
    createMany?: ProjectGroupCreateManyConvenerStaffInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutConvenerStaffInput | ProjectGroupUpdateWithWhereUniqueWithoutConvenerStaffInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutConvenerStaffInput | ProjectGroupUpdateManyWithWhereWithoutConvenerStaffInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectGroupUpdateManyWithoutExpertStaffNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutExpertStaffInput, ProjectGroupUncheckedCreateWithoutExpertStaffInput> | ProjectGroupCreateWithoutExpertStaffInput[] | ProjectGroupUncheckedCreateWithoutExpertStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutExpertStaffInput | ProjectGroupCreateOrConnectWithoutExpertStaffInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutExpertStaffInput | ProjectGroupUpsertWithWhereUniqueWithoutExpertStaffInput[]
    createMany?: ProjectGroupCreateManyExpertStaffInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutExpertStaffInput | ProjectGroupUpdateWithWhereUniqueWithoutExpertStaffInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutExpertStaffInput | ProjectGroupUpdateManyWithWhereWithoutExpertStaffInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectGroupUpdateManyWithoutGuideStaffNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutGuideStaffInput, ProjectGroupUncheckedCreateWithoutGuideStaffInput> | ProjectGroupCreateWithoutGuideStaffInput[] | ProjectGroupUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutGuideStaffInput | ProjectGroupCreateOrConnectWithoutGuideStaffInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutGuideStaffInput | ProjectGroupUpsertWithWhereUniqueWithoutGuideStaffInput[]
    createMany?: ProjectGroupCreateManyGuideStaffInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutGuideStaffInput | ProjectGroupUpdateWithWhereUniqueWithoutGuideStaffInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutGuideStaffInput | ProjectGroupUpdateManyWithWhereWithoutGuideStaffInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectMeetingUpdateManyWithoutGuideStaffNestedInput = {
    create?: XOR<ProjectMeetingCreateWithoutGuideStaffInput, ProjectMeetingUncheckedCreateWithoutGuideStaffInput> | ProjectMeetingCreateWithoutGuideStaffInput[] | ProjectMeetingUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutGuideStaffInput | ProjectMeetingCreateOrConnectWithoutGuideStaffInput[]
    upsert?: ProjectMeetingUpsertWithWhereUniqueWithoutGuideStaffInput | ProjectMeetingUpsertWithWhereUniqueWithoutGuideStaffInput[]
    createMany?: ProjectMeetingCreateManyGuideStaffInputEnvelope
    set?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    disconnect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    delete?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    update?: ProjectMeetingUpdateWithWhereUniqueWithoutGuideStaffInput | ProjectMeetingUpdateWithWhereUniqueWithoutGuideStaffInput[]
    updateMany?: ProjectMeetingUpdateManyWithWhereWithoutGuideStaffInput | ProjectMeetingUpdateManyWithWhereWithoutGuideStaffInput[]
    deleteMany?: ProjectMeetingScalarWhereInput | ProjectMeetingScalarWhereInput[]
  }

  export type ProjectSuggestionUpdateManyWithoutStaffNestedInput = {
    create?: XOR<ProjectSuggestionCreateWithoutStaffInput, ProjectSuggestionUncheckedCreateWithoutStaffInput> | ProjectSuggestionCreateWithoutStaffInput[] | ProjectSuggestionUncheckedCreateWithoutStaffInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutStaffInput | ProjectSuggestionCreateOrConnectWithoutStaffInput[]
    upsert?: ProjectSuggestionUpsertWithWhereUniqueWithoutStaffInput | ProjectSuggestionUpsertWithWhereUniqueWithoutStaffInput[]
    createMany?: ProjectSuggestionCreateManyStaffInputEnvelope
    set?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    disconnect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    delete?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    update?: ProjectSuggestionUpdateWithWhereUniqueWithoutStaffInput | ProjectSuggestionUpdateWithWhereUniqueWithoutStaffInput[]
    updateMany?: ProjectSuggestionUpdateManyWithWhereWithoutStaffInput | ProjectSuggestionUpdateManyWithWhereWithoutStaffInput[]
    deleteMany?: ProjectSuggestionScalarWhereInput | ProjectSuggestionScalarWhereInput[]
  }

  export type ProjectGroupUncheckedUpdateManyWithoutConvenerStaffNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutConvenerStaffInput, ProjectGroupUncheckedCreateWithoutConvenerStaffInput> | ProjectGroupCreateWithoutConvenerStaffInput[] | ProjectGroupUncheckedCreateWithoutConvenerStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutConvenerStaffInput | ProjectGroupCreateOrConnectWithoutConvenerStaffInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutConvenerStaffInput | ProjectGroupUpsertWithWhereUniqueWithoutConvenerStaffInput[]
    createMany?: ProjectGroupCreateManyConvenerStaffInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutConvenerStaffInput | ProjectGroupUpdateWithWhereUniqueWithoutConvenerStaffInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutConvenerStaffInput | ProjectGroupUpdateManyWithWhereWithoutConvenerStaffInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectGroupUncheckedUpdateManyWithoutExpertStaffNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutExpertStaffInput, ProjectGroupUncheckedCreateWithoutExpertStaffInput> | ProjectGroupCreateWithoutExpertStaffInput[] | ProjectGroupUncheckedCreateWithoutExpertStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutExpertStaffInput | ProjectGroupCreateOrConnectWithoutExpertStaffInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutExpertStaffInput | ProjectGroupUpsertWithWhereUniqueWithoutExpertStaffInput[]
    createMany?: ProjectGroupCreateManyExpertStaffInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutExpertStaffInput | ProjectGroupUpdateWithWhereUniqueWithoutExpertStaffInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutExpertStaffInput | ProjectGroupUpdateManyWithWhereWithoutExpertStaffInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectGroupUncheckedUpdateManyWithoutGuideStaffNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutGuideStaffInput, ProjectGroupUncheckedCreateWithoutGuideStaffInput> | ProjectGroupCreateWithoutGuideStaffInput[] | ProjectGroupUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutGuideStaffInput | ProjectGroupCreateOrConnectWithoutGuideStaffInput[]
    upsert?: ProjectGroupUpsertWithWhereUniqueWithoutGuideStaffInput | ProjectGroupUpsertWithWhereUniqueWithoutGuideStaffInput[]
    createMany?: ProjectGroupCreateManyGuideStaffInputEnvelope
    set?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    disconnect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    delete?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    connect?: ProjectGroupWhereUniqueInput | ProjectGroupWhereUniqueInput[]
    update?: ProjectGroupUpdateWithWhereUniqueWithoutGuideStaffInput | ProjectGroupUpdateWithWhereUniqueWithoutGuideStaffInput[]
    updateMany?: ProjectGroupUpdateManyWithWhereWithoutGuideStaffInput | ProjectGroupUpdateManyWithWhereWithoutGuideStaffInput[]
    deleteMany?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
  }

  export type ProjectMeetingUncheckedUpdateManyWithoutGuideStaffNestedInput = {
    create?: XOR<ProjectMeetingCreateWithoutGuideStaffInput, ProjectMeetingUncheckedCreateWithoutGuideStaffInput> | ProjectMeetingCreateWithoutGuideStaffInput[] | ProjectMeetingUncheckedCreateWithoutGuideStaffInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutGuideStaffInput | ProjectMeetingCreateOrConnectWithoutGuideStaffInput[]
    upsert?: ProjectMeetingUpsertWithWhereUniqueWithoutGuideStaffInput | ProjectMeetingUpsertWithWhereUniqueWithoutGuideStaffInput[]
    createMany?: ProjectMeetingCreateManyGuideStaffInputEnvelope
    set?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    disconnect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    delete?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    update?: ProjectMeetingUpdateWithWhereUniqueWithoutGuideStaffInput | ProjectMeetingUpdateWithWhereUniqueWithoutGuideStaffInput[]
    updateMany?: ProjectMeetingUpdateManyWithWhereWithoutGuideStaffInput | ProjectMeetingUpdateManyWithWhereWithoutGuideStaffInput[]
    deleteMany?: ProjectMeetingScalarWhereInput | ProjectMeetingScalarWhereInput[]
  }

  export type ProjectSuggestionUncheckedUpdateManyWithoutStaffNestedInput = {
    create?: XOR<ProjectSuggestionCreateWithoutStaffInput, ProjectSuggestionUncheckedCreateWithoutStaffInput> | ProjectSuggestionCreateWithoutStaffInput[] | ProjectSuggestionUncheckedCreateWithoutStaffInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutStaffInput | ProjectSuggestionCreateOrConnectWithoutStaffInput[]
    upsert?: ProjectSuggestionUpsertWithWhereUniqueWithoutStaffInput | ProjectSuggestionUpsertWithWhereUniqueWithoutStaffInput[]
    createMany?: ProjectSuggestionCreateManyStaffInputEnvelope
    set?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    disconnect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    delete?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    update?: ProjectSuggestionUpdateWithWhereUniqueWithoutStaffInput | ProjectSuggestionUpdateWithWhereUniqueWithoutStaffInput[]
    updateMany?: ProjectSuggestionUpdateManyWithWhereWithoutStaffInput | ProjectSuggestionUpdateManyWithWhereWithoutStaffInput[]
    deleteMany?: ProjectSuggestionScalarWhereInput | ProjectSuggestionScalarWhereInput[]
  }

  export type ProjectGroupMemberCreateNestedManyWithoutStudentInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutStudentInput, ProjectGroupMemberUncheckedCreateWithoutStudentInput> | ProjectGroupMemberCreateWithoutStudentInput[] | ProjectGroupMemberUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutStudentInput | ProjectGroupMemberCreateOrConnectWithoutStudentInput[]
    createMany?: ProjectGroupMemberCreateManyStudentInputEnvelope
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
  }

  export type ProjectMeetingAttendanceCreateNestedManyWithoutStudentInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutStudentInput, ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput> | ProjectMeetingAttendanceCreateWithoutStudentInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput | ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput[]
    createMany?: ProjectMeetingAttendanceCreateManyStudentInputEnvelope
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
  }

  export type ProjectGroupMemberUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutStudentInput, ProjectGroupMemberUncheckedCreateWithoutStudentInput> | ProjectGroupMemberCreateWithoutStudentInput[] | ProjectGroupMemberUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutStudentInput | ProjectGroupMemberCreateOrConnectWithoutStudentInput[]
    createMany?: ProjectGroupMemberCreateManyStudentInputEnvelope
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
  }

  export type ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutStudentInput, ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput> | ProjectMeetingAttendanceCreateWithoutStudentInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput | ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput[]
    createMany?: ProjectMeetingAttendanceCreateManyStudentInputEnvelope
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
  }

  export type ProjectGroupMemberUpdateManyWithoutStudentNestedInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutStudentInput, ProjectGroupMemberUncheckedCreateWithoutStudentInput> | ProjectGroupMemberCreateWithoutStudentInput[] | ProjectGroupMemberUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutStudentInput | ProjectGroupMemberCreateOrConnectWithoutStudentInput[]
    upsert?: ProjectGroupMemberUpsertWithWhereUniqueWithoutStudentInput | ProjectGroupMemberUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: ProjectGroupMemberCreateManyStudentInputEnvelope
    set?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    disconnect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    delete?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    update?: ProjectGroupMemberUpdateWithWhereUniqueWithoutStudentInput | ProjectGroupMemberUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: ProjectGroupMemberUpdateManyWithWhereWithoutStudentInput | ProjectGroupMemberUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: ProjectGroupMemberScalarWhereInput | ProjectGroupMemberScalarWhereInput[]
  }

  export type ProjectMeetingAttendanceUpdateManyWithoutStudentNestedInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutStudentInput, ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput> | ProjectMeetingAttendanceCreateWithoutStudentInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput | ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput[]
    upsert?: ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutStudentInput | ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: ProjectMeetingAttendanceCreateManyStudentInputEnvelope
    set?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    disconnect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    delete?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    update?: ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutStudentInput | ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: ProjectMeetingAttendanceUpdateManyWithWhereWithoutStudentInput | ProjectMeetingAttendanceUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: ProjectMeetingAttendanceScalarWhereInput | ProjectMeetingAttendanceScalarWhereInput[]
  }

  export type ProjectGroupMemberUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutStudentInput, ProjectGroupMemberUncheckedCreateWithoutStudentInput> | ProjectGroupMemberCreateWithoutStudentInput[] | ProjectGroupMemberUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutStudentInput | ProjectGroupMemberCreateOrConnectWithoutStudentInput[]
    upsert?: ProjectGroupMemberUpsertWithWhereUniqueWithoutStudentInput | ProjectGroupMemberUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: ProjectGroupMemberCreateManyStudentInputEnvelope
    set?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    disconnect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    delete?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    update?: ProjectGroupMemberUpdateWithWhereUniqueWithoutStudentInput | ProjectGroupMemberUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: ProjectGroupMemberUpdateManyWithWhereWithoutStudentInput | ProjectGroupMemberUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: ProjectGroupMemberScalarWhereInput | ProjectGroupMemberScalarWhereInput[]
  }

  export type ProjectMeetingAttendanceUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutStudentInput, ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput> | ProjectMeetingAttendanceCreateWithoutStudentInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput | ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput[]
    upsert?: ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutStudentInput | ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: ProjectMeetingAttendanceCreateManyStudentInputEnvelope
    set?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    disconnect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    delete?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    update?: ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutStudentInput | ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: ProjectMeetingAttendanceUpdateManyWithWhereWithoutStudentInput | ProjectMeetingAttendanceUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: ProjectMeetingAttendanceScalarWhereInput | ProjectMeetingAttendanceScalarWhereInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type StaffCreateNestedOneWithoutConvenerGroupsInput = {
    create?: XOR<StaffCreateWithoutConvenerGroupsInput, StaffUncheckedCreateWithoutConvenerGroupsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutConvenerGroupsInput
    connect?: StaffWhereUniqueInput
  }

  export type StaffCreateNestedOneWithoutExpertGroupsInput = {
    create?: XOR<StaffCreateWithoutExpertGroupsInput, StaffUncheckedCreateWithoutExpertGroupsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutExpertGroupsInput
    connect?: StaffWhereUniqueInput
  }

  export type StaffCreateNestedOneWithoutGuideGroupsInput = {
    create?: XOR<StaffCreateWithoutGuideGroupsInput, StaffUncheckedCreateWithoutGuideGroupsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutGuideGroupsInput
    connect?: StaffWhereUniqueInput
  }

  export type ProjectTypeCreateNestedOneWithoutProjectGroupsInput = {
    create?: XOR<ProjectTypeCreateWithoutProjectGroupsInput, ProjectTypeUncheckedCreateWithoutProjectGroupsInput>
    connectOrCreate?: ProjectTypeCreateOrConnectWithoutProjectGroupsInput
    connect?: ProjectTypeWhereUniqueInput
  }

  export type ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutProjectGroupInput, ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput> | ProjectGroupMemberCreateWithoutProjectGroupInput[] | ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput | ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectGroupMemberCreateManyProjectGroupInputEnvelope
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
  }

  export type ProjectMeetingCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectMeetingCreateWithoutProjectGroupInput, ProjectMeetingUncheckedCreateWithoutProjectGroupInput> | ProjectMeetingCreateWithoutProjectGroupInput[] | ProjectMeetingUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutProjectGroupInput | ProjectMeetingCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectMeetingCreateManyProjectGroupInputEnvelope
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
  }

  export type ProjectResourceCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectResourceCreateWithoutProjectGroupInput, ProjectResourceUncheckedCreateWithoutProjectGroupInput> | ProjectResourceCreateWithoutProjectGroupInput[] | ProjectResourceUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectResourceCreateOrConnectWithoutProjectGroupInput | ProjectResourceCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectResourceCreateManyProjectGroupInputEnvelope
    connect?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
  }

  export type ProjectSuggestionCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectSuggestionCreateWithoutProjectGroupInput, ProjectSuggestionUncheckedCreateWithoutProjectGroupInput> | ProjectSuggestionCreateWithoutProjectGroupInput[] | ProjectSuggestionUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutProjectGroupInput | ProjectSuggestionCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectSuggestionCreateManyProjectGroupInputEnvelope
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
  }

  export type ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutProjectGroupInput, ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput> | ProjectGroupMemberCreateWithoutProjectGroupInput[] | ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput | ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectGroupMemberCreateManyProjectGroupInputEnvelope
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
  }

  export type ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectMeetingCreateWithoutProjectGroupInput, ProjectMeetingUncheckedCreateWithoutProjectGroupInput> | ProjectMeetingCreateWithoutProjectGroupInput[] | ProjectMeetingUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutProjectGroupInput | ProjectMeetingCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectMeetingCreateManyProjectGroupInputEnvelope
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
  }

  export type ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectResourceCreateWithoutProjectGroupInput, ProjectResourceUncheckedCreateWithoutProjectGroupInput> | ProjectResourceCreateWithoutProjectGroupInput[] | ProjectResourceUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectResourceCreateOrConnectWithoutProjectGroupInput | ProjectResourceCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectResourceCreateManyProjectGroupInputEnvelope
    connect?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
  }

  export type ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput = {
    create?: XOR<ProjectSuggestionCreateWithoutProjectGroupInput, ProjectSuggestionUncheckedCreateWithoutProjectGroupInput> | ProjectSuggestionCreateWithoutProjectGroupInput[] | ProjectSuggestionUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutProjectGroupInput | ProjectSuggestionCreateOrConnectWithoutProjectGroupInput[]
    createMany?: ProjectSuggestionCreateManyProjectGroupInputEnvelope
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StaffUpdateOneWithoutConvenerGroupsNestedInput = {
    create?: XOR<StaffCreateWithoutConvenerGroupsInput, StaffUncheckedCreateWithoutConvenerGroupsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutConvenerGroupsInput
    upsert?: StaffUpsertWithoutConvenerGroupsInput
    disconnect?: StaffWhereInput | boolean
    delete?: StaffWhereInput | boolean
    connect?: StaffWhereUniqueInput
    update?: XOR<XOR<StaffUpdateToOneWithWhereWithoutConvenerGroupsInput, StaffUpdateWithoutConvenerGroupsInput>, StaffUncheckedUpdateWithoutConvenerGroupsInput>
  }

  export type StaffUpdateOneWithoutExpertGroupsNestedInput = {
    create?: XOR<StaffCreateWithoutExpertGroupsInput, StaffUncheckedCreateWithoutExpertGroupsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutExpertGroupsInput
    upsert?: StaffUpsertWithoutExpertGroupsInput
    disconnect?: StaffWhereInput | boolean
    delete?: StaffWhereInput | boolean
    connect?: StaffWhereUniqueInput
    update?: XOR<XOR<StaffUpdateToOneWithWhereWithoutExpertGroupsInput, StaffUpdateWithoutExpertGroupsInput>, StaffUncheckedUpdateWithoutExpertGroupsInput>
  }

  export type StaffUpdateOneWithoutGuideGroupsNestedInput = {
    create?: XOR<StaffCreateWithoutGuideGroupsInput, StaffUncheckedCreateWithoutGuideGroupsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutGuideGroupsInput
    upsert?: StaffUpsertWithoutGuideGroupsInput
    disconnect?: StaffWhereInput | boolean
    delete?: StaffWhereInput | boolean
    connect?: StaffWhereUniqueInput
    update?: XOR<XOR<StaffUpdateToOneWithWhereWithoutGuideGroupsInput, StaffUpdateWithoutGuideGroupsInput>, StaffUncheckedUpdateWithoutGuideGroupsInput>
  }

  export type ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput = {
    create?: XOR<ProjectTypeCreateWithoutProjectGroupsInput, ProjectTypeUncheckedCreateWithoutProjectGroupsInput>
    connectOrCreate?: ProjectTypeCreateOrConnectWithoutProjectGroupsInput
    upsert?: ProjectTypeUpsertWithoutProjectGroupsInput
    connect?: ProjectTypeWhereUniqueInput
    update?: XOR<XOR<ProjectTypeUpdateToOneWithWhereWithoutProjectGroupsInput, ProjectTypeUpdateWithoutProjectGroupsInput>, ProjectTypeUncheckedUpdateWithoutProjectGroupsInput>
  }

  export type ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutProjectGroupInput, ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput> | ProjectGroupMemberCreateWithoutProjectGroupInput[] | ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput | ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectGroupMemberUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectGroupMemberUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectGroupMemberCreateManyProjectGroupInputEnvelope
    set?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    disconnect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    delete?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    update?: ProjectGroupMemberUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectGroupMemberUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectGroupMemberUpdateManyWithWhereWithoutProjectGroupInput | ProjectGroupMemberUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectGroupMemberScalarWhereInput | ProjectGroupMemberScalarWhereInput[]
  }

  export type ProjectMeetingUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectMeetingCreateWithoutProjectGroupInput, ProjectMeetingUncheckedCreateWithoutProjectGroupInput> | ProjectMeetingCreateWithoutProjectGroupInput[] | ProjectMeetingUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutProjectGroupInput | ProjectMeetingCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectMeetingUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectMeetingUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectMeetingCreateManyProjectGroupInputEnvelope
    set?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    disconnect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    delete?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    update?: ProjectMeetingUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectMeetingUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectMeetingUpdateManyWithWhereWithoutProjectGroupInput | ProjectMeetingUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectMeetingScalarWhereInput | ProjectMeetingScalarWhereInput[]
  }

  export type ProjectResourceUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectResourceCreateWithoutProjectGroupInput, ProjectResourceUncheckedCreateWithoutProjectGroupInput> | ProjectResourceCreateWithoutProjectGroupInput[] | ProjectResourceUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectResourceCreateOrConnectWithoutProjectGroupInput | ProjectResourceCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectResourceUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectResourceUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectResourceCreateManyProjectGroupInputEnvelope
    set?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    disconnect?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    delete?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    connect?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    update?: ProjectResourceUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectResourceUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectResourceUpdateManyWithWhereWithoutProjectGroupInput | ProjectResourceUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectResourceScalarWhereInput | ProjectResourceScalarWhereInput[]
  }

  export type ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectSuggestionCreateWithoutProjectGroupInput, ProjectSuggestionUncheckedCreateWithoutProjectGroupInput> | ProjectSuggestionCreateWithoutProjectGroupInput[] | ProjectSuggestionUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutProjectGroupInput | ProjectSuggestionCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectSuggestionUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectSuggestionUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectSuggestionCreateManyProjectGroupInputEnvelope
    set?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    disconnect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    delete?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    update?: ProjectSuggestionUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectSuggestionUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectSuggestionUpdateManyWithWhereWithoutProjectGroupInput | ProjectSuggestionUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectSuggestionScalarWhereInput | ProjectSuggestionScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectGroupMemberCreateWithoutProjectGroupInput, ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput> | ProjectGroupMemberCreateWithoutProjectGroupInput[] | ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput | ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectGroupMemberUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectGroupMemberUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectGroupMemberCreateManyProjectGroupInputEnvelope
    set?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    disconnect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    delete?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    connect?: ProjectGroupMemberWhereUniqueInput | ProjectGroupMemberWhereUniqueInput[]
    update?: ProjectGroupMemberUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectGroupMemberUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectGroupMemberUpdateManyWithWhereWithoutProjectGroupInput | ProjectGroupMemberUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectGroupMemberScalarWhereInput | ProjectGroupMemberScalarWhereInput[]
  }

  export type ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectMeetingCreateWithoutProjectGroupInput, ProjectMeetingUncheckedCreateWithoutProjectGroupInput> | ProjectMeetingCreateWithoutProjectGroupInput[] | ProjectMeetingUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutProjectGroupInput | ProjectMeetingCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectMeetingUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectMeetingUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectMeetingCreateManyProjectGroupInputEnvelope
    set?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    disconnect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    delete?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    connect?: ProjectMeetingWhereUniqueInput | ProjectMeetingWhereUniqueInput[]
    update?: ProjectMeetingUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectMeetingUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectMeetingUpdateManyWithWhereWithoutProjectGroupInput | ProjectMeetingUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectMeetingScalarWhereInput | ProjectMeetingScalarWhereInput[]
  }

  export type ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectResourceCreateWithoutProjectGroupInput, ProjectResourceUncheckedCreateWithoutProjectGroupInput> | ProjectResourceCreateWithoutProjectGroupInput[] | ProjectResourceUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectResourceCreateOrConnectWithoutProjectGroupInput | ProjectResourceCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectResourceUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectResourceUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectResourceCreateManyProjectGroupInputEnvelope
    set?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    disconnect?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    delete?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    connect?: ProjectResourceWhereUniqueInput | ProjectResourceWhereUniqueInput[]
    update?: ProjectResourceUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectResourceUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectResourceUpdateManyWithWhereWithoutProjectGroupInput | ProjectResourceUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectResourceScalarWhereInput | ProjectResourceScalarWhereInput[]
  }

  export type ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput = {
    create?: XOR<ProjectSuggestionCreateWithoutProjectGroupInput, ProjectSuggestionUncheckedCreateWithoutProjectGroupInput> | ProjectSuggestionCreateWithoutProjectGroupInput[] | ProjectSuggestionUncheckedCreateWithoutProjectGroupInput[]
    connectOrCreate?: ProjectSuggestionCreateOrConnectWithoutProjectGroupInput | ProjectSuggestionCreateOrConnectWithoutProjectGroupInput[]
    upsert?: ProjectSuggestionUpsertWithWhereUniqueWithoutProjectGroupInput | ProjectSuggestionUpsertWithWhereUniqueWithoutProjectGroupInput[]
    createMany?: ProjectSuggestionCreateManyProjectGroupInputEnvelope
    set?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    disconnect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    delete?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    connect?: ProjectSuggestionWhereUniqueInput | ProjectSuggestionWhereUniqueInput[]
    update?: ProjectSuggestionUpdateWithWhereUniqueWithoutProjectGroupInput | ProjectSuggestionUpdateWithWhereUniqueWithoutProjectGroupInput[]
    updateMany?: ProjectSuggestionUpdateManyWithWhereWithoutProjectGroupInput | ProjectSuggestionUpdateManyWithWhereWithoutProjectGroupInput[]
    deleteMany?: ProjectSuggestionScalarWhereInput | ProjectSuggestionScalarWhereInput[]
  }

  export type ProjectGroupCreateNestedOneWithoutMembersInput = {
    create?: XOR<ProjectGroupCreateWithoutMembersInput, ProjectGroupUncheckedCreateWithoutMembersInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutMembersInput
    connect?: ProjectGroupWhereUniqueInput
  }

  export type StudentCreateNestedOneWithoutGroupMembershipsInput = {
    create?: XOR<StudentCreateWithoutGroupMembershipsInput, StudentUncheckedCreateWithoutGroupMembershipsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutGroupMembershipsInput
    connect?: StudentWhereUniqueInput
  }

  export type ProjectGroupUpdateOneRequiredWithoutMembersNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutMembersInput, ProjectGroupUncheckedCreateWithoutMembersInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutMembersInput
    upsert?: ProjectGroupUpsertWithoutMembersInput
    connect?: ProjectGroupWhereUniqueInput
    update?: XOR<XOR<ProjectGroupUpdateToOneWithWhereWithoutMembersInput, ProjectGroupUpdateWithoutMembersInput>, ProjectGroupUncheckedUpdateWithoutMembersInput>
  }

  export type StudentUpdateOneRequiredWithoutGroupMembershipsNestedInput = {
    create?: XOR<StudentCreateWithoutGroupMembershipsInput, StudentUncheckedCreateWithoutGroupMembershipsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutGroupMembershipsInput
    upsert?: StudentUpsertWithoutGroupMembershipsInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutGroupMembershipsInput, StudentUpdateWithoutGroupMembershipsInput>, StudentUncheckedUpdateWithoutGroupMembershipsInput>
  }

  export type StaffCreateNestedOneWithoutGuideMeetingsInput = {
    create?: XOR<StaffCreateWithoutGuideMeetingsInput, StaffUncheckedCreateWithoutGuideMeetingsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutGuideMeetingsInput
    connect?: StaffWhereUniqueInput
  }

  export type ProjectGroupCreateNestedOneWithoutMeetingsInput = {
    create?: XOR<ProjectGroupCreateWithoutMeetingsInput, ProjectGroupUncheckedCreateWithoutMeetingsInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutMeetingsInput
    connect?: ProjectGroupWhereUniqueInput
  }

  export type ProjectMeetingAttendanceCreateNestedManyWithoutProjectMeetingInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput> | ProjectMeetingAttendanceCreateWithoutProjectMeetingInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput | ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput[]
    createMany?: ProjectMeetingAttendanceCreateManyProjectMeetingInputEnvelope
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
  }

  export type ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutProjectMeetingInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput> | ProjectMeetingAttendanceCreateWithoutProjectMeetingInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput | ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput[]
    createMany?: ProjectMeetingAttendanceCreateManyProjectMeetingInputEnvelope
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
  }

  export type StaffUpdateOneRequiredWithoutGuideMeetingsNestedInput = {
    create?: XOR<StaffCreateWithoutGuideMeetingsInput, StaffUncheckedCreateWithoutGuideMeetingsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutGuideMeetingsInput
    upsert?: StaffUpsertWithoutGuideMeetingsInput
    connect?: StaffWhereUniqueInput
    update?: XOR<XOR<StaffUpdateToOneWithWhereWithoutGuideMeetingsInput, StaffUpdateWithoutGuideMeetingsInput>, StaffUncheckedUpdateWithoutGuideMeetingsInput>
  }

  export type ProjectGroupUpdateOneRequiredWithoutMeetingsNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutMeetingsInput, ProjectGroupUncheckedCreateWithoutMeetingsInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutMeetingsInput
    upsert?: ProjectGroupUpsertWithoutMeetingsInput
    connect?: ProjectGroupWhereUniqueInput
    update?: XOR<XOR<ProjectGroupUpdateToOneWithWhereWithoutMeetingsInput, ProjectGroupUpdateWithoutMeetingsInput>, ProjectGroupUncheckedUpdateWithoutMeetingsInput>
  }

  export type ProjectMeetingAttendanceUpdateManyWithoutProjectMeetingNestedInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput> | ProjectMeetingAttendanceCreateWithoutProjectMeetingInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput | ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput[]
    upsert?: ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutProjectMeetingInput | ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutProjectMeetingInput[]
    createMany?: ProjectMeetingAttendanceCreateManyProjectMeetingInputEnvelope
    set?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    disconnect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    delete?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    update?: ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutProjectMeetingInput | ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutProjectMeetingInput[]
    updateMany?: ProjectMeetingAttendanceUpdateManyWithWhereWithoutProjectMeetingInput | ProjectMeetingAttendanceUpdateManyWithWhereWithoutProjectMeetingInput[]
    deleteMany?: ProjectMeetingAttendanceScalarWhereInput | ProjectMeetingAttendanceScalarWhereInput[]
  }

  export type ProjectMeetingAttendanceUncheckedUpdateManyWithoutProjectMeetingNestedInput = {
    create?: XOR<ProjectMeetingAttendanceCreateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput> | ProjectMeetingAttendanceCreateWithoutProjectMeetingInput[] | ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput[]
    connectOrCreate?: ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput | ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput[]
    upsert?: ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutProjectMeetingInput | ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutProjectMeetingInput[]
    createMany?: ProjectMeetingAttendanceCreateManyProjectMeetingInputEnvelope
    set?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    disconnect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    delete?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    connect?: ProjectMeetingAttendanceWhereUniqueInput | ProjectMeetingAttendanceWhereUniqueInput[]
    update?: ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutProjectMeetingInput | ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutProjectMeetingInput[]
    updateMany?: ProjectMeetingAttendanceUpdateManyWithWhereWithoutProjectMeetingInput | ProjectMeetingAttendanceUpdateManyWithWhereWithoutProjectMeetingInput[]
    deleteMany?: ProjectMeetingAttendanceScalarWhereInput | ProjectMeetingAttendanceScalarWhereInput[]
  }

  export type ProjectMeetingCreateNestedOneWithoutAttendancesInput = {
    create?: XOR<ProjectMeetingCreateWithoutAttendancesInput, ProjectMeetingUncheckedCreateWithoutAttendancesInput>
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutAttendancesInput
    connect?: ProjectMeetingWhereUniqueInput
  }

  export type StudentCreateNestedOneWithoutAttendancesInput = {
    create?: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAttendancesInput
    connect?: StudentWhereUniqueInput
  }

  export type ProjectMeetingUpdateOneRequiredWithoutAttendancesNestedInput = {
    create?: XOR<ProjectMeetingCreateWithoutAttendancesInput, ProjectMeetingUncheckedCreateWithoutAttendancesInput>
    connectOrCreate?: ProjectMeetingCreateOrConnectWithoutAttendancesInput
    upsert?: ProjectMeetingUpsertWithoutAttendancesInput
    connect?: ProjectMeetingWhereUniqueInput
    update?: XOR<XOR<ProjectMeetingUpdateToOneWithWhereWithoutAttendancesInput, ProjectMeetingUpdateWithoutAttendancesInput>, ProjectMeetingUncheckedUpdateWithoutAttendancesInput>
  }

  export type StudentUpdateOneRequiredWithoutAttendancesNestedInput = {
    create?: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAttendancesInput
    upsert?: StudentUpsertWithoutAttendancesInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutAttendancesInput, StudentUpdateWithoutAttendancesInput>, StudentUncheckedUpdateWithoutAttendancesInput>
  }

  export type ProjectGroupCreateNestedOneWithoutResourcesInput = {
    create?: XOR<ProjectGroupCreateWithoutResourcesInput, ProjectGroupUncheckedCreateWithoutResourcesInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutResourcesInput
    connect?: ProjectGroupWhereUniqueInput
  }

  export type ProjectGroupUpdateOneRequiredWithoutResourcesNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutResourcesInput, ProjectGroupUncheckedCreateWithoutResourcesInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutResourcesInput
    upsert?: ProjectGroupUpsertWithoutResourcesInput
    connect?: ProjectGroupWhereUniqueInput
    update?: XOR<XOR<ProjectGroupUpdateToOneWithWhereWithoutResourcesInput, ProjectGroupUpdateWithoutResourcesInput>, ProjectGroupUncheckedUpdateWithoutResourcesInput>
  }

  export type ProjectGroupCreateNestedOneWithoutSuggestionsInput = {
    create?: XOR<ProjectGroupCreateWithoutSuggestionsInput, ProjectGroupUncheckedCreateWithoutSuggestionsInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutSuggestionsInput
    connect?: ProjectGroupWhereUniqueInput
  }

  export type StaffCreateNestedOneWithoutSuggestionsInput = {
    create?: XOR<StaffCreateWithoutSuggestionsInput, StaffUncheckedCreateWithoutSuggestionsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutSuggestionsInput
    connect?: StaffWhereUniqueInput
  }

  export type ProjectGroupUpdateOneRequiredWithoutSuggestionsNestedInput = {
    create?: XOR<ProjectGroupCreateWithoutSuggestionsInput, ProjectGroupUncheckedCreateWithoutSuggestionsInput>
    connectOrCreate?: ProjectGroupCreateOrConnectWithoutSuggestionsInput
    upsert?: ProjectGroupUpsertWithoutSuggestionsInput
    connect?: ProjectGroupWhereUniqueInput
    update?: XOR<XOR<ProjectGroupUpdateToOneWithWhereWithoutSuggestionsInput, ProjectGroupUpdateWithoutSuggestionsInput>, ProjectGroupUncheckedUpdateWithoutSuggestionsInput>
  }

  export type StaffUpdateOneRequiredWithoutSuggestionsNestedInput = {
    create?: XOR<StaffCreateWithoutSuggestionsInput, StaffUncheckedCreateWithoutSuggestionsInput>
    connectOrCreate?: StaffCreateOrConnectWithoutSuggestionsInput
    upsert?: StaffUpsertWithoutSuggestionsInput
    connect?: StaffWhereUniqueInput
    update?: XOR<XOR<StaffUpdateToOneWithWhereWithoutSuggestionsInput, StaffUpdateWithoutSuggestionsInput>, StaffUncheckedUpdateWithoutSuggestionsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ProjectGroupCreateWithoutProjectTypeInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutProjectTypeInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutProjectTypeInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutProjectTypeInput, ProjectGroupUncheckedCreateWithoutProjectTypeInput>
  }

  export type ProjectGroupCreateManyProjectTypeInputEnvelope = {
    data: ProjectGroupCreateManyProjectTypeInput | ProjectGroupCreateManyProjectTypeInput[]
    skipDuplicates?: boolean
  }

  export type ProjectGroupUpsertWithWhereUniqueWithoutProjectTypeInput = {
    where: ProjectGroupWhereUniqueInput
    update: XOR<ProjectGroupUpdateWithoutProjectTypeInput, ProjectGroupUncheckedUpdateWithoutProjectTypeInput>
    create: XOR<ProjectGroupCreateWithoutProjectTypeInput, ProjectGroupUncheckedCreateWithoutProjectTypeInput>
  }

  export type ProjectGroupUpdateWithWhereUniqueWithoutProjectTypeInput = {
    where: ProjectGroupWhereUniqueInput
    data: XOR<ProjectGroupUpdateWithoutProjectTypeInput, ProjectGroupUncheckedUpdateWithoutProjectTypeInput>
  }

  export type ProjectGroupUpdateManyWithWhereWithoutProjectTypeInput = {
    where: ProjectGroupScalarWhereInput
    data: XOR<ProjectGroupUpdateManyMutationInput, ProjectGroupUncheckedUpdateManyWithoutProjectTypeInput>
  }

  export type ProjectGroupScalarWhereInput = {
    AND?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
    OR?: ProjectGroupScalarWhereInput[]
    NOT?: ProjectGroupScalarWhereInput | ProjectGroupScalarWhereInput[]
    ProjectGroupId?: IntFilter<"ProjectGroup"> | number
    ProjectGroupName?: StringFilter<"ProjectGroup"> | string
    ProjectTypeId?: IntFilter<"ProjectGroup"> | number
    GuideStaffName?: StringNullableFilter<"ProjectGroup"> | string | null
    GuideStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    ProjectTitle?: StringFilter<"ProjectGroup"> | string
    ProjectArea?: StringFilter<"ProjectGroup"> | string
    ProjectDescription?: StringNullableFilter<"ProjectGroup"> | string | null
    AverageCPI?: FloatNullableFilter<"ProjectGroup"> | number | null
    ConvenerStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    ExpertStaffId?: IntNullableFilter<"ProjectGroup"> | number | null
    Status?: StringFilter<"ProjectGroup"> | string
    Description?: StringNullableFilter<"ProjectGroup"> | string | null
    Created?: DateTimeFilter<"ProjectGroup"> | Date | string
    Modified?: DateTimeFilter<"ProjectGroup"> | Date | string
  }

  export type ProjectGroupCreateWithoutConvenerStaffInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutConvenerStaffInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutConvenerStaffInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutConvenerStaffInput, ProjectGroupUncheckedCreateWithoutConvenerStaffInput>
  }

  export type ProjectGroupCreateManyConvenerStaffInputEnvelope = {
    data: ProjectGroupCreateManyConvenerStaffInput | ProjectGroupCreateManyConvenerStaffInput[]
    skipDuplicates?: boolean
  }

  export type ProjectGroupCreateWithoutExpertStaffInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutExpertStaffInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutExpertStaffInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutExpertStaffInput, ProjectGroupUncheckedCreateWithoutExpertStaffInput>
  }

  export type ProjectGroupCreateManyExpertStaffInputEnvelope = {
    data: ProjectGroupCreateManyExpertStaffInput | ProjectGroupCreateManyExpertStaffInput[]
    skipDuplicates?: boolean
  }

  export type ProjectGroupCreateWithoutGuideStaffInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutGuideStaffInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutGuideStaffInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutGuideStaffInput, ProjectGroupUncheckedCreateWithoutGuideStaffInput>
  }

  export type ProjectGroupCreateManyGuideStaffInputEnvelope = {
    data: ProjectGroupCreateManyGuideStaffInput | ProjectGroupCreateManyGuideStaffInput[]
    skipDuplicates?: boolean
  }

  export type ProjectMeetingCreateWithoutGuideStaffInput = {
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ProjectGroup: ProjectGroupCreateNestedOneWithoutMeetingsInput
    Attendances?: ProjectMeetingAttendanceCreateNestedManyWithoutProjectMeetingInput
  }

  export type ProjectMeetingUncheckedCreateWithoutGuideStaffInput = {
    ProjectMeetingId?: number
    ProjectGroupId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Attendances?: ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutProjectMeetingInput
  }

  export type ProjectMeetingCreateOrConnectWithoutGuideStaffInput = {
    where: ProjectMeetingWhereUniqueInput
    create: XOR<ProjectMeetingCreateWithoutGuideStaffInput, ProjectMeetingUncheckedCreateWithoutGuideStaffInput>
  }

  export type ProjectMeetingCreateManyGuideStaffInputEnvelope = {
    data: ProjectMeetingCreateManyGuideStaffInput | ProjectMeetingCreateManyGuideStaffInput[]
    skipDuplicates?: boolean
  }

  export type ProjectSuggestionCreateWithoutStaffInput = {
    Content: string
    CreatedAt?: Date | string
    ProjectGroup: ProjectGroupCreateNestedOneWithoutSuggestionsInput
  }

  export type ProjectSuggestionUncheckedCreateWithoutStaffInput = {
    SuggestionId?: number
    ProjectGroupId: number
    Content: string
    CreatedAt?: Date | string
  }

  export type ProjectSuggestionCreateOrConnectWithoutStaffInput = {
    where: ProjectSuggestionWhereUniqueInput
    create: XOR<ProjectSuggestionCreateWithoutStaffInput, ProjectSuggestionUncheckedCreateWithoutStaffInput>
  }

  export type ProjectSuggestionCreateManyStaffInputEnvelope = {
    data: ProjectSuggestionCreateManyStaffInput | ProjectSuggestionCreateManyStaffInput[]
    skipDuplicates?: boolean
  }

  export type ProjectGroupUpsertWithWhereUniqueWithoutConvenerStaffInput = {
    where: ProjectGroupWhereUniqueInput
    update: XOR<ProjectGroupUpdateWithoutConvenerStaffInput, ProjectGroupUncheckedUpdateWithoutConvenerStaffInput>
    create: XOR<ProjectGroupCreateWithoutConvenerStaffInput, ProjectGroupUncheckedCreateWithoutConvenerStaffInput>
  }

  export type ProjectGroupUpdateWithWhereUniqueWithoutConvenerStaffInput = {
    where: ProjectGroupWhereUniqueInput
    data: XOR<ProjectGroupUpdateWithoutConvenerStaffInput, ProjectGroupUncheckedUpdateWithoutConvenerStaffInput>
  }

  export type ProjectGroupUpdateManyWithWhereWithoutConvenerStaffInput = {
    where: ProjectGroupScalarWhereInput
    data: XOR<ProjectGroupUpdateManyMutationInput, ProjectGroupUncheckedUpdateManyWithoutConvenerStaffInput>
  }

  export type ProjectGroupUpsertWithWhereUniqueWithoutExpertStaffInput = {
    where: ProjectGroupWhereUniqueInput
    update: XOR<ProjectGroupUpdateWithoutExpertStaffInput, ProjectGroupUncheckedUpdateWithoutExpertStaffInput>
    create: XOR<ProjectGroupCreateWithoutExpertStaffInput, ProjectGroupUncheckedCreateWithoutExpertStaffInput>
  }

  export type ProjectGroupUpdateWithWhereUniqueWithoutExpertStaffInput = {
    where: ProjectGroupWhereUniqueInput
    data: XOR<ProjectGroupUpdateWithoutExpertStaffInput, ProjectGroupUncheckedUpdateWithoutExpertStaffInput>
  }

  export type ProjectGroupUpdateManyWithWhereWithoutExpertStaffInput = {
    where: ProjectGroupScalarWhereInput
    data: XOR<ProjectGroupUpdateManyMutationInput, ProjectGroupUncheckedUpdateManyWithoutExpertStaffInput>
  }

  export type ProjectGroupUpsertWithWhereUniqueWithoutGuideStaffInput = {
    where: ProjectGroupWhereUniqueInput
    update: XOR<ProjectGroupUpdateWithoutGuideStaffInput, ProjectGroupUncheckedUpdateWithoutGuideStaffInput>
    create: XOR<ProjectGroupCreateWithoutGuideStaffInput, ProjectGroupUncheckedCreateWithoutGuideStaffInput>
  }

  export type ProjectGroupUpdateWithWhereUniqueWithoutGuideStaffInput = {
    where: ProjectGroupWhereUniqueInput
    data: XOR<ProjectGroupUpdateWithoutGuideStaffInput, ProjectGroupUncheckedUpdateWithoutGuideStaffInput>
  }

  export type ProjectGroupUpdateManyWithWhereWithoutGuideStaffInput = {
    where: ProjectGroupScalarWhereInput
    data: XOR<ProjectGroupUpdateManyMutationInput, ProjectGroupUncheckedUpdateManyWithoutGuideStaffInput>
  }

  export type ProjectMeetingUpsertWithWhereUniqueWithoutGuideStaffInput = {
    where: ProjectMeetingWhereUniqueInput
    update: XOR<ProjectMeetingUpdateWithoutGuideStaffInput, ProjectMeetingUncheckedUpdateWithoutGuideStaffInput>
    create: XOR<ProjectMeetingCreateWithoutGuideStaffInput, ProjectMeetingUncheckedCreateWithoutGuideStaffInput>
  }

  export type ProjectMeetingUpdateWithWhereUniqueWithoutGuideStaffInput = {
    where: ProjectMeetingWhereUniqueInput
    data: XOR<ProjectMeetingUpdateWithoutGuideStaffInput, ProjectMeetingUncheckedUpdateWithoutGuideStaffInput>
  }

  export type ProjectMeetingUpdateManyWithWhereWithoutGuideStaffInput = {
    where: ProjectMeetingScalarWhereInput
    data: XOR<ProjectMeetingUpdateManyMutationInput, ProjectMeetingUncheckedUpdateManyWithoutGuideStaffInput>
  }

  export type ProjectMeetingScalarWhereInput = {
    AND?: ProjectMeetingScalarWhereInput | ProjectMeetingScalarWhereInput[]
    OR?: ProjectMeetingScalarWhereInput[]
    NOT?: ProjectMeetingScalarWhereInput | ProjectMeetingScalarWhereInput[]
    ProjectMeetingId?: IntFilter<"ProjectMeeting"> | number
    ProjectGroupId?: IntFilter<"ProjectMeeting"> | number
    GuideStaffId?: IntFilter<"ProjectMeeting"> | number
    MeetingDateTime?: DateTimeFilter<"ProjectMeeting"> | Date | string
    MeetingPurpose?: StringFilter<"ProjectMeeting"> | string
    MeetingLocation?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingNotes?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingStatus?: StringFilter<"ProjectMeeting"> | string
    MeetingStatusDescription?: StringNullableFilter<"ProjectMeeting"> | string | null
    MeetingStatusDatetime?: DateTimeNullableFilter<"ProjectMeeting"> | Date | string | null
    Description?: StringNullableFilter<"ProjectMeeting"> | string | null
    Created?: DateTimeFilter<"ProjectMeeting"> | Date | string
    Modified?: DateTimeFilter<"ProjectMeeting"> | Date | string
  }

  export type ProjectSuggestionUpsertWithWhereUniqueWithoutStaffInput = {
    where: ProjectSuggestionWhereUniqueInput
    update: XOR<ProjectSuggestionUpdateWithoutStaffInput, ProjectSuggestionUncheckedUpdateWithoutStaffInput>
    create: XOR<ProjectSuggestionCreateWithoutStaffInput, ProjectSuggestionUncheckedCreateWithoutStaffInput>
  }

  export type ProjectSuggestionUpdateWithWhereUniqueWithoutStaffInput = {
    where: ProjectSuggestionWhereUniqueInput
    data: XOR<ProjectSuggestionUpdateWithoutStaffInput, ProjectSuggestionUncheckedUpdateWithoutStaffInput>
  }

  export type ProjectSuggestionUpdateManyWithWhereWithoutStaffInput = {
    where: ProjectSuggestionScalarWhereInput
    data: XOR<ProjectSuggestionUpdateManyMutationInput, ProjectSuggestionUncheckedUpdateManyWithoutStaffInput>
  }

  export type ProjectSuggestionScalarWhereInput = {
    AND?: ProjectSuggestionScalarWhereInput | ProjectSuggestionScalarWhereInput[]
    OR?: ProjectSuggestionScalarWhereInput[]
    NOT?: ProjectSuggestionScalarWhereInput | ProjectSuggestionScalarWhereInput[]
    SuggestionId?: IntFilter<"ProjectSuggestion"> | number
    ProjectGroupId?: IntFilter<"ProjectSuggestion"> | number
    StaffId?: IntFilter<"ProjectSuggestion"> | number
    Content?: StringFilter<"ProjectSuggestion"> | string
    CreatedAt?: DateTimeFilter<"ProjectSuggestion"> | Date | string
  }

  export type ProjectGroupMemberCreateWithoutStudentInput = {
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ProjectGroup: ProjectGroupCreateNestedOneWithoutMembersInput
  }

  export type ProjectGroupMemberUncheckedCreateWithoutStudentInput = {
    ProjectGroupMemberId?: number
    ProjectGroupId: number
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupMemberCreateOrConnectWithoutStudentInput = {
    where: ProjectGroupMemberWhereUniqueInput
    create: XOR<ProjectGroupMemberCreateWithoutStudentInput, ProjectGroupMemberUncheckedCreateWithoutStudentInput>
  }

  export type ProjectGroupMemberCreateManyStudentInputEnvelope = {
    data: ProjectGroupMemberCreateManyStudentInput | ProjectGroupMemberCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type ProjectMeetingAttendanceCreateWithoutStudentInput = {
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ProjectMeeting: ProjectMeetingCreateNestedOneWithoutAttendancesInput
  }

  export type ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput = {
    ProjectMeetingAttendanceId?: number
    ProjectMeetingId: number
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingAttendanceCreateOrConnectWithoutStudentInput = {
    where: ProjectMeetingAttendanceWhereUniqueInput
    create: XOR<ProjectMeetingAttendanceCreateWithoutStudentInput, ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput>
  }

  export type ProjectMeetingAttendanceCreateManyStudentInputEnvelope = {
    data: ProjectMeetingAttendanceCreateManyStudentInput | ProjectMeetingAttendanceCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type ProjectGroupMemberUpsertWithWhereUniqueWithoutStudentInput = {
    where: ProjectGroupMemberWhereUniqueInput
    update: XOR<ProjectGroupMemberUpdateWithoutStudentInput, ProjectGroupMemberUncheckedUpdateWithoutStudentInput>
    create: XOR<ProjectGroupMemberCreateWithoutStudentInput, ProjectGroupMemberUncheckedCreateWithoutStudentInput>
  }

  export type ProjectGroupMemberUpdateWithWhereUniqueWithoutStudentInput = {
    where: ProjectGroupMemberWhereUniqueInput
    data: XOR<ProjectGroupMemberUpdateWithoutStudentInput, ProjectGroupMemberUncheckedUpdateWithoutStudentInput>
  }

  export type ProjectGroupMemberUpdateManyWithWhereWithoutStudentInput = {
    where: ProjectGroupMemberScalarWhereInput
    data: XOR<ProjectGroupMemberUpdateManyMutationInput, ProjectGroupMemberUncheckedUpdateManyWithoutStudentInput>
  }

  export type ProjectGroupMemberScalarWhereInput = {
    AND?: ProjectGroupMemberScalarWhereInput | ProjectGroupMemberScalarWhereInput[]
    OR?: ProjectGroupMemberScalarWhereInput[]
    NOT?: ProjectGroupMemberScalarWhereInput | ProjectGroupMemberScalarWhereInput[]
    ProjectGroupMemberId?: IntFilter<"ProjectGroupMember"> | number
    ProjectGroupId?: IntFilter<"ProjectGroupMember"> | number
    StudentId?: IntFilter<"ProjectGroupMember"> | number
    IsGroupLeader?: BoolFilter<"ProjectGroupMember"> | boolean
    StudentCGPA?: FloatNullableFilter<"ProjectGroupMember"> | number | null
    Description?: StringNullableFilter<"ProjectGroupMember"> | string | null
    Created?: DateTimeFilter<"ProjectGroupMember"> | Date | string
    Modified?: DateTimeFilter<"ProjectGroupMember"> | Date | string
  }

  export type ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutStudentInput = {
    where: ProjectMeetingAttendanceWhereUniqueInput
    update: XOR<ProjectMeetingAttendanceUpdateWithoutStudentInput, ProjectMeetingAttendanceUncheckedUpdateWithoutStudentInput>
    create: XOR<ProjectMeetingAttendanceCreateWithoutStudentInput, ProjectMeetingAttendanceUncheckedCreateWithoutStudentInput>
  }

  export type ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutStudentInput = {
    where: ProjectMeetingAttendanceWhereUniqueInput
    data: XOR<ProjectMeetingAttendanceUpdateWithoutStudentInput, ProjectMeetingAttendanceUncheckedUpdateWithoutStudentInput>
  }

  export type ProjectMeetingAttendanceUpdateManyWithWhereWithoutStudentInput = {
    where: ProjectMeetingAttendanceScalarWhereInput
    data: XOR<ProjectMeetingAttendanceUpdateManyMutationInput, ProjectMeetingAttendanceUncheckedUpdateManyWithoutStudentInput>
  }

  export type ProjectMeetingAttendanceScalarWhereInput = {
    AND?: ProjectMeetingAttendanceScalarWhereInput | ProjectMeetingAttendanceScalarWhereInput[]
    OR?: ProjectMeetingAttendanceScalarWhereInput[]
    NOT?: ProjectMeetingAttendanceScalarWhereInput | ProjectMeetingAttendanceScalarWhereInput[]
    ProjectMeetingAttendanceId?: IntFilter<"ProjectMeetingAttendance"> | number
    ProjectMeetingId?: IntFilter<"ProjectMeetingAttendance"> | number
    StudentId?: IntFilter<"ProjectMeetingAttendance"> | number
    IsPresent?: BoolFilter<"ProjectMeetingAttendance"> | boolean
    AttendanceRemarks?: StringNullableFilter<"ProjectMeetingAttendance"> | string | null
    Description?: StringNullableFilter<"ProjectMeetingAttendance"> | string | null
    Created?: DateTimeFilter<"ProjectMeetingAttendance"> | Date | string
    Modified?: DateTimeFilter<"ProjectMeetingAttendance"> | Date | string
  }

  export type StaffCreateWithoutConvenerGroupsInput = {
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ExpertGroups?: ProjectGroupCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutStaffInput
  }

  export type StaffUncheckedCreateWithoutConvenerGroupsInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ExpertGroups?: ProjectGroupUncheckedCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupUncheckedCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingUncheckedCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutStaffInput
  }

  export type StaffCreateOrConnectWithoutConvenerGroupsInput = {
    where: StaffWhereUniqueInput
    create: XOR<StaffCreateWithoutConvenerGroupsInput, StaffUncheckedCreateWithoutConvenerGroupsInput>
  }

  export type StaffCreateWithoutExpertGroupsInput = {
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupCreateNestedManyWithoutConvenerStaffInput
    GuideGroups?: ProjectGroupCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutStaffInput
  }

  export type StaffUncheckedCreateWithoutExpertGroupsInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupUncheckedCreateNestedManyWithoutConvenerStaffInput
    GuideGroups?: ProjectGroupUncheckedCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingUncheckedCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutStaffInput
  }

  export type StaffCreateOrConnectWithoutExpertGroupsInput = {
    where: StaffWhereUniqueInput
    create: XOR<StaffCreateWithoutExpertGroupsInput, StaffUncheckedCreateWithoutExpertGroupsInput>
  }

  export type StaffCreateWithoutGuideGroupsInput = {
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupCreateNestedManyWithoutExpertStaffInput
    GuideMeetings?: ProjectMeetingCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutStaffInput
  }

  export type StaffUncheckedCreateWithoutGuideGroupsInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupUncheckedCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupUncheckedCreateNestedManyWithoutExpertStaffInput
    GuideMeetings?: ProjectMeetingUncheckedCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutStaffInput
  }

  export type StaffCreateOrConnectWithoutGuideGroupsInput = {
    where: StaffWhereUniqueInput
    create: XOR<StaffCreateWithoutGuideGroupsInput, StaffUncheckedCreateWithoutGuideGroupsInput>
  }

  export type ProjectTypeCreateWithoutProjectGroupsInput = {
    Name: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
  }

  export type ProjectTypeUncheckedCreateWithoutProjectGroupsInput = {
    ProjectTypeId?: number
    Name: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
  }

  export type ProjectTypeCreateOrConnectWithoutProjectGroupsInput = {
    where: ProjectTypeWhereUniqueInput
    create: XOR<ProjectTypeCreateWithoutProjectGroupsInput, ProjectTypeUncheckedCreateWithoutProjectGroupsInput>
  }

  export type ProjectGroupMemberCreateWithoutProjectGroupInput = {
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Student: StudentCreateNestedOneWithoutGroupMembershipsInput
  }

  export type ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput = {
    ProjectGroupMemberId?: number
    StudentId: number
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupMemberCreateOrConnectWithoutProjectGroupInput = {
    where: ProjectGroupMemberWhereUniqueInput
    create: XOR<ProjectGroupMemberCreateWithoutProjectGroupInput, ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectGroupMemberCreateManyProjectGroupInputEnvelope = {
    data: ProjectGroupMemberCreateManyProjectGroupInput | ProjectGroupMemberCreateManyProjectGroupInput[]
    skipDuplicates?: boolean
  }

  export type ProjectMeetingCreateWithoutProjectGroupInput = {
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    GuideStaff: StaffCreateNestedOneWithoutGuideMeetingsInput
    Attendances?: ProjectMeetingAttendanceCreateNestedManyWithoutProjectMeetingInput
  }

  export type ProjectMeetingUncheckedCreateWithoutProjectGroupInput = {
    ProjectMeetingId?: number
    GuideStaffId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Attendances?: ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutProjectMeetingInput
  }

  export type ProjectMeetingCreateOrConnectWithoutProjectGroupInput = {
    where: ProjectMeetingWhereUniqueInput
    create: XOR<ProjectMeetingCreateWithoutProjectGroupInput, ProjectMeetingUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectMeetingCreateManyProjectGroupInputEnvelope = {
    data: ProjectMeetingCreateManyProjectGroupInput | ProjectMeetingCreateManyProjectGroupInput[]
    skipDuplicates?: boolean
  }

  export type ProjectResourceCreateWithoutProjectGroupInput = {
    Title: string
    Link: string
    Type?: string | null
    CreatedAt?: Date | string
  }

  export type ProjectResourceUncheckedCreateWithoutProjectGroupInput = {
    ResourceId?: number
    Title: string
    Link: string
    Type?: string | null
    CreatedAt?: Date | string
  }

  export type ProjectResourceCreateOrConnectWithoutProjectGroupInput = {
    where: ProjectResourceWhereUniqueInput
    create: XOR<ProjectResourceCreateWithoutProjectGroupInput, ProjectResourceUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectResourceCreateManyProjectGroupInputEnvelope = {
    data: ProjectResourceCreateManyProjectGroupInput | ProjectResourceCreateManyProjectGroupInput[]
    skipDuplicates?: boolean
  }

  export type ProjectSuggestionCreateWithoutProjectGroupInput = {
    Content: string
    CreatedAt?: Date | string
    Staff: StaffCreateNestedOneWithoutSuggestionsInput
  }

  export type ProjectSuggestionUncheckedCreateWithoutProjectGroupInput = {
    SuggestionId?: number
    StaffId: number
    Content: string
    CreatedAt?: Date | string
  }

  export type ProjectSuggestionCreateOrConnectWithoutProjectGroupInput = {
    where: ProjectSuggestionWhereUniqueInput
    create: XOR<ProjectSuggestionCreateWithoutProjectGroupInput, ProjectSuggestionUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectSuggestionCreateManyProjectGroupInputEnvelope = {
    data: ProjectSuggestionCreateManyProjectGroupInput | ProjectSuggestionCreateManyProjectGroupInput[]
    skipDuplicates?: boolean
  }

  export type StaffUpsertWithoutConvenerGroupsInput = {
    update: XOR<StaffUpdateWithoutConvenerGroupsInput, StaffUncheckedUpdateWithoutConvenerGroupsInput>
    create: XOR<StaffCreateWithoutConvenerGroupsInput, StaffUncheckedCreateWithoutConvenerGroupsInput>
    where?: StaffWhereInput
  }

  export type StaffUpdateToOneWithWhereWithoutConvenerGroupsInput = {
    where?: StaffWhereInput
    data: XOR<StaffUpdateWithoutConvenerGroupsInput, StaffUncheckedUpdateWithoutConvenerGroupsInput>
  }

  export type StaffUpdateWithoutConvenerGroupsInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ExpertGroups?: ProjectGroupUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutStaffNestedInput
  }

  export type StaffUncheckedUpdateWithoutConvenerGroupsInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ExpertGroups?: ProjectGroupUncheckedUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUncheckedUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUncheckedUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutStaffNestedInput
  }

  export type StaffUpsertWithoutExpertGroupsInput = {
    update: XOR<StaffUpdateWithoutExpertGroupsInput, StaffUncheckedUpdateWithoutExpertGroupsInput>
    create: XOR<StaffCreateWithoutExpertGroupsInput, StaffUncheckedCreateWithoutExpertGroupsInput>
    where?: StaffWhereInput
  }

  export type StaffUpdateToOneWithWhereWithoutExpertGroupsInput = {
    where?: StaffWhereInput
    data: XOR<StaffUpdateWithoutExpertGroupsInput, StaffUncheckedUpdateWithoutExpertGroupsInput>
  }

  export type StaffUpdateWithoutExpertGroupsInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUpdateManyWithoutConvenerStaffNestedInput
    GuideGroups?: ProjectGroupUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutStaffNestedInput
  }

  export type StaffUncheckedUpdateWithoutExpertGroupsInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUncheckedUpdateManyWithoutConvenerStaffNestedInput
    GuideGroups?: ProjectGroupUncheckedUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUncheckedUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutStaffNestedInput
  }

  export type StaffUpsertWithoutGuideGroupsInput = {
    update: XOR<StaffUpdateWithoutGuideGroupsInput, StaffUncheckedUpdateWithoutGuideGroupsInput>
    create: XOR<StaffCreateWithoutGuideGroupsInput, StaffUncheckedCreateWithoutGuideGroupsInput>
    where?: StaffWhereInput
  }

  export type StaffUpdateToOneWithWhereWithoutGuideGroupsInput = {
    where?: StaffWhereInput
    data: XOR<StaffUpdateWithoutGuideGroupsInput, StaffUncheckedUpdateWithoutGuideGroupsInput>
  }

  export type StaffUpdateWithoutGuideGroupsInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUpdateManyWithoutExpertStaffNestedInput
    GuideMeetings?: ProjectMeetingUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutStaffNestedInput
  }

  export type StaffUncheckedUpdateWithoutGuideGroupsInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUncheckedUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUncheckedUpdateManyWithoutExpertStaffNestedInput
    GuideMeetings?: ProjectMeetingUncheckedUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutStaffNestedInput
  }

  export type ProjectTypeUpsertWithoutProjectGroupsInput = {
    update: XOR<ProjectTypeUpdateWithoutProjectGroupsInput, ProjectTypeUncheckedUpdateWithoutProjectGroupsInput>
    create: XOR<ProjectTypeCreateWithoutProjectGroupsInput, ProjectTypeUncheckedCreateWithoutProjectGroupsInput>
    where?: ProjectTypeWhereInput
  }

  export type ProjectTypeUpdateToOneWithWhereWithoutProjectGroupsInput = {
    where?: ProjectTypeWhereInput
    data: XOR<ProjectTypeUpdateWithoutProjectGroupsInput, ProjectTypeUncheckedUpdateWithoutProjectGroupsInput>
  }

  export type ProjectTypeUpdateWithoutProjectGroupsInput = {
    Name?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProjectTypeUncheckedUpdateWithoutProjectGroupsInput = {
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    Name?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProjectGroupMemberUpsertWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectGroupMemberWhereUniqueInput
    update: XOR<ProjectGroupMemberUpdateWithoutProjectGroupInput, ProjectGroupMemberUncheckedUpdateWithoutProjectGroupInput>
    create: XOR<ProjectGroupMemberCreateWithoutProjectGroupInput, ProjectGroupMemberUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectGroupMemberUpdateWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectGroupMemberWhereUniqueInput
    data: XOR<ProjectGroupMemberUpdateWithoutProjectGroupInput, ProjectGroupMemberUncheckedUpdateWithoutProjectGroupInput>
  }

  export type ProjectGroupMemberUpdateManyWithWhereWithoutProjectGroupInput = {
    where: ProjectGroupMemberScalarWhereInput
    data: XOR<ProjectGroupMemberUpdateManyMutationInput, ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupInput>
  }

  export type ProjectMeetingUpsertWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectMeetingWhereUniqueInput
    update: XOR<ProjectMeetingUpdateWithoutProjectGroupInput, ProjectMeetingUncheckedUpdateWithoutProjectGroupInput>
    create: XOR<ProjectMeetingCreateWithoutProjectGroupInput, ProjectMeetingUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectMeetingUpdateWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectMeetingWhereUniqueInput
    data: XOR<ProjectMeetingUpdateWithoutProjectGroupInput, ProjectMeetingUncheckedUpdateWithoutProjectGroupInput>
  }

  export type ProjectMeetingUpdateManyWithWhereWithoutProjectGroupInput = {
    where: ProjectMeetingScalarWhereInput
    data: XOR<ProjectMeetingUpdateManyMutationInput, ProjectMeetingUncheckedUpdateManyWithoutProjectGroupInput>
  }

  export type ProjectResourceUpsertWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectResourceWhereUniqueInput
    update: XOR<ProjectResourceUpdateWithoutProjectGroupInput, ProjectResourceUncheckedUpdateWithoutProjectGroupInput>
    create: XOR<ProjectResourceCreateWithoutProjectGroupInput, ProjectResourceUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectResourceUpdateWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectResourceWhereUniqueInput
    data: XOR<ProjectResourceUpdateWithoutProjectGroupInput, ProjectResourceUncheckedUpdateWithoutProjectGroupInput>
  }

  export type ProjectResourceUpdateManyWithWhereWithoutProjectGroupInput = {
    where: ProjectResourceScalarWhereInput
    data: XOR<ProjectResourceUpdateManyMutationInput, ProjectResourceUncheckedUpdateManyWithoutProjectGroupInput>
  }

  export type ProjectResourceScalarWhereInput = {
    AND?: ProjectResourceScalarWhereInput | ProjectResourceScalarWhereInput[]
    OR?: ProjectResourceScalarWhereInput[]
    NOT?: ProjectResourceScalarWhereInput | ProjectResourceScalarWhereInput[]
    ResourceId?: IntFilter<"ProjectResource"> | number
    ProjectGroupId?: IntFilter<"ProjectResource"> | number
    Title?: StringFilter<"ProjectResource"> | string
    Link?: StringFilter<"ProjectResource"> | string
    Type?: StringNullableFilter<"ProjectResource"> | string | null
    CreatedAt?: DateTimeFilter<"ProjectResource"> | Date | string
  }

  export type ProjectSuggestionUpsertWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectSuggestionWhereUniqueInput
    update: XOR<ProjectSuggestionUpdateWithoutProjectGroupInput, ProjectSuggestionUncheckedUpdateWithoutProjectGroupInput>
    create: XOR<ProjectSuggestionCreateWithoutProjectGroupInput, ProjectSuggestionUncheckedCreateWithoutProjectGroupInput>
  }

  export type ProjectSuggestionUpdateWithWhereUniqueWithoutProjectGroupInput = {
    where: ProjectSuggestionWhereUniqueInput
    data: XOR<ProjectSuggestionUpdateWithoutProjectGroupInput, ProjectSuggestionUncheckedUpdateWithoutProjectGroupInput>
  }

  export type ProjectSuggestionUpdateManyWithWhereWithoutProjectGroupInput = {
    where: ProjectSuggestionScalarWhereInput
    data: XOR<ProjectSuggestionUpdateManyMutationInput, ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupInput>
  }

  export type ProjectGroupCreateWithoutMembersInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutMembersInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutMembersInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutMembersInput, ProjectGroupUncheckedCreateWithoutMembersInput>
  }

  export type StudentCreateWithoutGroupMembershipsInput = {
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    Attendances?: ProjectMeetingAttendanceCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutGroupMembershipsInput = {
    StudentId?: number
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    Attendances?: ProjectMeetingAttendanceUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutGroupMembershipsInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutGroupMembershipsInput, StudentUncheckedCreateWithoutGroupMembershipsInput>
  }

  export type ProjectGroupUpsertWithoutMembersInput = {
    update: XOR<ProjectGroupUpdateWithoutMembersInput, ProjectGroupUncheckedUpdateWithoutMembersInput>
    create: XOR<ProjectGroupCreateWithoutMembersInput, ProjectGroupUncheckedCreateWithoutMembersInput>
    where?: ProjectGroupWhereInput
  }

  export type ProjectGroupUpdateToOneWithWhereWithoutMembersInput = {
    where?: ProjectGroupWhereInput
    data: XOR<ProjectGroupUpdateWithoutMembersInput, ProjectGroupUncheckedUpdateWithoutMembersInput>
  }

  export type ProjectGroupUpdateWithoutMembersInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutMembersInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type StudentUpsertWithoutGroupMembershipsInput = {
    update: XOR<StudentUpdateWithoutGroupMembershipsInput, StudentUncheckedUpdateWithoutGroupMembershipsInput>
    create: XOR<StudentCreateWithoutGroupMembershipsInput, StudentUncheckedCreateWithoutGroupMembershipsInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutGroupMembershipsInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutGroupMembershipsInput, StudentUncheckedUpdateWithoutGroupMembershipsInput>
  }

  export type StudentUpdateWithoutGroupMembershipsInput = {
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    Attendances?: ProjectMeetingAttendanceUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutGroupMembershipsInput = {
    StudentId?: IntFieldUpdateOperationsInput | number
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    Attendances?: ProjectMeetingAttendanceUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StaffCreateWithoutGuideMeetingsInput = {
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutStaffInput
  }

  export type StaffUncheckedCreateWithoutGuideMeetingsInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupUncheckedCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupUncheckedCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupUncheckedCreateNestedManyWithoutGuideStaffInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutStaffInput
  }

  export type StaffCreateOrConnectWithoutGuideMeetingsInput = {
    where: StaffWhereUniqueInput
    create: XOR<StaffCreateWithoutGuideMeetingsInput, StaffUncheckedCreateWithoutGuideMeetingsInput>
  }

  export type ProjectGroupCreateWithoutMeetingsInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutMeetingsInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutMeetingsInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutMeetingsInput, ProjectGroupUncheckedCreateWithoutMeetingsInput>
  }

  export type ProjectMeetingAttendanceCreateWithoutProjectMeetingInput = {
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Student: StudentCreateNestedOneWithoutAttendancesInput
  }

  export type ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput = {
    ProjectMeetingAttendanceId?: number
    StudentId: number
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingAttendanceCreateOrConnectWithoutProjectMeetingInput = {
    where: ProjectMeetingAttendanceWhereUniqueInput
    create: XOR<ProjectMeetingAttendanceCreateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput>
  }

  export type ProjectMeetingAttendanceCreateManyProjectMeetingInputEnvelope = {
    data: ProjectMeetingAttendanceCreateManyProjectMeetingInput | ProjectMeetingAttendanceCreateManyProjectMeetingInput[]
    skipDuplicates?: boolean
  }

  export type StaffUpsertWithoutGuideMeetingsInput = {
    update: XOR<StaffUpdateWithoutGuideMeetingsInput, StaffUncheckedUpdateWithoutGuideMeetingsInput>
    create: XOR<StaffCreateWithoutGuideMeetingsInput, StaffUncheckedCreateWithoutGuideMeetingsInput>
    where?: StaffWhereInput
  }

  export type StaffUpdateToOneWithWhereWithoutGuideMeetingsInput = {
    where?: StaffWhereInput
    data: XOR<StaffUpdateWithoutGuideMeetingsInput, StaffUncheckedUpdateWithoutGuideMeetingsInput>
  }

  export type StaffUpdateWithoutGuideMeetingsInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutStaffNestedInput
  }

  export type StaffUncheckedUpdateWithoutGuideMeetingsInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUncheckedUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUncheckedUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUncheckedUpdateManyWithoutGuideStaffNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutStaffNestedInput
  }

  export type ProjectGroupUpsertWithoutMeetingsInput = {
    update: XOR<ProjectGroupUpdateWithoutMeetingsInput, ProjectGroupUncheckedUpdateWithoutMeetingsInput>
    create: XOR<ProjectGroupCreateWithoutMeetingsInput, ProjectGroupUncheckedCreateWithoutMeetingsInput>
    where?: ProjectGroupWhereInput
  }

  export type ProjectGroupUpdateToOneWithWhereWithoutMeetingsInput = {
    where?: ProjectGroupWhereInput
    data: XOR<ProjectGroupUpdateWithoutMeetingsInput, ProjectGroupUncheckedUpdateWithoutMeetingsInput>
  }

  export type ProjectGroupUpdateWithoutMeetingsInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutMeetingsInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectMeetingAttendanceUpsertWithWhereUniqueWithoutProjectMeetingInput = {
    where: ProjectMeetingAttendanceWhereUniqueInput
    update: XOR<ProjectMeetingAttendanceUpdateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedUpdateWithoutProjectMeetingInput>
    create: XOR<ProjectMeetingAttendanceCreateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedCreateWithoutProjectMeetingInput>
  }

  export type ProjectMeetingAttendanceUpdateWithWhereUniqueWithoutProjectMeetingInput = {
    where: ProjectMeetingAttendanceWhereUniqueInput
    data: XOR<ProjectMeetingAttendanceUpdateWithoutProjectMeetingInput, ProjectMeetingAttendanceUncheckedUpdateWithoutProjectMeetingInput>
  }

  export type ProjectMeetingAttendanceUpdateManyWithWhereWithoutProjectMeetingInput = {
    where: ProjectMeetingAttendanceScalarWhereInput
    data: XOR<ProjectMeetingAttendanceUpdateManyMutationInput, ProjectMeetingAttendanceUncheckedUpdateManyWithoutProjectMeetingInput>
  }

  export type ProjectMeetingCreateWithoutAttendancesInput = {
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    GuideStaff: StaffCreateNestedOneWithoutGuideMeetingsInput
    ProjectGroup: ProjectGroupCreateNestedOneWithoutMeetingsInput
  }

  export type ProjectMeetingUncheckedCreateWithoutAttendancesInput = {
    ProjectMeetingId?: number
    ProjectGroupId: number
    GuideStaffId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingCreateOrConnectWithoutAttendancesInput = {
    where: ProjectMeetingWhereUniqueInput
    create: XOR<ProjectMeetingCreateWithoutAttendancesInput, ProjectMeetingUncheckedCreateWithoutAttendancesInput>
  }

  export type StudentCreateWithoutAttendancesInput = {
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    GroupMemberships?: ProjectGroupMemberCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutAttendancesInput = {
    StudentId?: number
    StudentName: string
    Email: string
    Phone: string
    Password: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    GroupMemberships?: ProjectGroupMemberUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutAttendancesInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
  }

  export type ProjectMeetingUpsertWithoutAttendancesInput = {
    update: XOR<ProjectMeetingUpdateWithoutAttendancesInput, ProjectMeetingUncheckedUpdateWithoutAttendancesInput>
    create: XOR<ProjectMeetingCreateWithoutAttendancesInput, ProjectMeetingUncheckedCreateWithoutAttendancesInput>
    where?: ProjectMeetingWhereInput
  }

  export type ProjectMeetingUpdateToOneWithWhereWithoutAttendancesInput = {
    where?: ProjectMeetingWhereInput
    data: XOR<ProjectMeetingUpdateWithoutAttendancesInput, ProjectMeetingUncheckedUpdateWithoutAttendancesInput>
  }

  export type ProjectMeetingUpdateWithoutAttendancesInput = {
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    GuideStaff?: StaffUpdateOneRequiredWithoutGuideMeetingsNestedInput
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutMeetingsNestedInput
  }

  export type ProjectMeetingUncheckedUpdateWithoutAttendancesInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    GuideStaffId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentUpsertWithoutAttendancesInput = {
    update: XOR<StudentUpdateWithoutAttendancesInput, StudentUncheckedUpdateWithoutAttendancesInput>
    create: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutAttendancesInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutAttendancesInput, StudentUncheckedUpdateWithoutAttendancesInput>
  }

  export type StudentUpdateWithoutAttendancesInput = {
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    GroupMemberships?: ProjectGroupMemberUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutAttendancesInput = {
    StudentId?: IntFieldUpdateOperationsInput | number
    StudentName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    GroupMemberships?: ProjectGroupMemberUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type ProjectGroupCreateWithoutResourcesInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutResourcesInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Suggestions?: ProjectSuggestionUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutResourcesInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutResourcesInput, ProjectGroupUncheckedCreateWithoutResourcesInput>
  }

  export type ProjectGroupUpsertWithoutResourcesInput = {
    update: XOR<ProjectGroupUpdateWithoutResourcesInput, ProjectGroupUncheckedUpdateWithoutResourcesInput>
    create: XOR<ProjectGroupCreateWithoutResourcesInput, ProjectGroupUncheckedCreateWithoutResourcesInput>
    where?: ProjectGroupWhereInput
  }

  export type ProjectGroupUpdateToOneWithWhereWithoutResourcesInput = {
    where?: ProjectGroupWhereInput
    data: XOR<ProjectGroupUpdateWithoutResourcesInput, ProjectGroupUncheckedUpdateWithoutResourcesInput>
  }

  export type ProjectGroupUpdateWithoutResourcesInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutResourcesInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupCreateWithoutSuggestionsInput = {
    ProjectGroupName: string
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    ConvenerStaff?: StaffCreateNestedOneWithoutConvenerGroupsInput
    ExpertStaff?: StaffCreateNestedOneWithoutExpertGroupsInput
    GuideStaff?: StaffCreateNestedOneWithoutGuideGroupsInput
    ProjectType: ProjectTypeCreateNestedOneWithoutProjectGroupsInput
    Members?: ProjectGroupMemberCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupUncheckedCreateWithoutSuggestionsInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
    Members?: ProjectGroupMemberUncheckedCreateNestedManyWithoutProjectGroupInput
    Meetings?: ProjectMeetingUncheckedCreateNestedManyWithoutProjectGroupInput
    Resources?: ProjectResourceUncheckedCreateNestedManyWithoutProjectGroupInput
  }

  export type ProjectGroupCreateOrConnectWithoutSuggestionsInput = {
    where: ProjectGroupWhereUniqueInput
    create: XOR<ProjectGroupCreateWithoutSuggestionsInput, ProjectGroupUncheckedCreateWithoutSuggestionsInput>
  }

  export type StaffCreateWithoutSuggestionsInput = {
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingCreateNestedManyWithoutGuideStaffInput
  }

  export type StaffUncheckedCreateWithoutSuggestionsInput = {
    StaffId?: number
    StaffName: string
    Email: string
    Phone: string
    Password: string
    Role: string
    Description?: string | null
    CreatedAt?: Date | string
    UpdatedAt?: Date | string
    isActive?: boolean
    ConvenerGroups?: ProjectGroupUncheckedCreateNestedManyWithoutConvenerStaffInput
    ExpertGroups?: ProjectGroupUncheckedCreateNestedManyWithoutExpertStaffInput
    GuideGroups?: ProjectGroupUncheckedCreateNestedManyWithoutGuideStaffInput
    GuideMeetings?: ProjectMeetingUncheckedCreateNestedManyWithoutGuideStaffInput
  }

  export type StaffCreateOrConnectWithoutSuggestionsInput = {
    where: StaffWhereUniqueInput
    create: XOR<StaffCreateWithoutSuggestionsInput, StaffUncheckedCreateWithoutSuggestionsInput>
  }

  export type ProjectGroupUpsertWithoutSuggestionsInput = {
    update: XOR<ProjectGroupUpdateWithoutSuggestionsInput, ProjectGroupUncheckedUpdateWithoutSuggestionsInput>
    create: XOR<ProjectGroupCreateWithoutSuggestionsInput, ProjectGroupUncheckedCreateWithoutSuggestionsInput>
    where?: ProjectGroupWhereInput
  }

  export type ProjectGroupUpdateToOneWithWhereWithoutSuggestionsInput = {
    where?: ProjectGroupWhereInput
    data: XOR<ProjectGroupUpdateWithoutSuggestionsInput, ProjectGroupUncheckedUpdateWithoutSuggestionsInput>
  }

  export type ProjectGroupUpdateWithoutSuggestionsInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutSuggestionsInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type StaffUpsertWithoutSuggestionsInput = {
    update: XOR<StaffUpdateWithoutSuggestionsInput, StaffUncheckedUpdateWithoutSuggestionsInput>
    create: XOR<StaffCreateWithoutSuggestionsInput, StaffUncheckedCreateWithoutSuggestionsInput>
    where?: StaffWhereInput
  }

  export type StaffUpdateToOneWithWhereWithoutSuggestionsInput = {
    where?: StaffWhereInput
    data: XOR<StaffUpdateWithoutSuggestionsInput, StaffUncheckedUpdateWithoutSuggestionsInput>
  }

  export type StaffUpdateWithoutSuggestionsInput = {
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUpdateManyWithoutGuideStaffNestedInput
  }

  export type StaffUncheckedUpdateWithoutSuggestionsInput = {
    StaffId?: IntFieldUpdateOperationsInput | number
    StaffName?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Phone?: StringFieldUpdateOperationsInput | string
    Password?: StringFieldUpdateOperationsInput | string
    Role?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    UpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    ConvenerGroups?: ProjectGroupUncheckedUpdateManyWithoutConvenerStaffNestedInput
    ExpertGroups?: ProjectGroupUncheckedUpdateManyWithoutExpertStaffNestedInput
    GuideGroups?: ProjectGroupUncheckedUpdateManyWithoutGuideStaffNestedInput
    GuideMeetings?: ProjectMeetingUncheckedUpdateManyWithoutGuideStaffNestedInput
  }

  export type ProjectGroupCreateManyProjectTypeInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupUpdateWithoutProjectTypeInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutProjectTypeInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateManyWithoutProjectTypeInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupCreateManyConvenerStaffInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupCreateManyExpertStaffInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    GuideStaffId?: number | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupCreateManyGuideStaffInput = {
    ProjectGroupId?: number
    ProjectGroupName: string
    ProjectTypeId: number
    GuideStaffName?: string | null
    ProjectTitle: string
    ProjectArea: string
    ProjectDescription?: string | null
    AverageCPI?: number | null
    ConvenerStaffId?: number | null
    ExpertStaffId?: number | null
    Status?: string
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingCreateManyGuideStaffInput = {
    ProjectMeetingId?: number
    ProjectGroupId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectSuggestionCreateManyStaffInput = {
    SuggestionId?: number
    ProjectGroupId: number
    Content: string
    CreatedAt?: Date | string
  }

  export type ProjectGroupUpdateWithoutConvenerStaffInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutConvenerStaffInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateManyWithoutConvenerStaffInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupUpdateWithoutExpertStaffInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    GuideStaff?: StaffUpdateOneWithoutGuideGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutExpertStaffInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateManyWithoutExpertStaffInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    GuideStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupUpdateWithoutGuideStaffInput = {
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ConvenerStaff?: StaffUpdateOneWithoutConvenerGroupsNestedInput
    ExpertStaff?: StaffUpdateOneWithoutExpertGroupsNestedInput
    ProjectType?: ProjectTypeUpdateOneRequiredWithoutProjectGroupsNestedInput
    Members?: ProjectGroupMemberUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateWithoutGuideStaffInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Members?: ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupNestedInput
    Meetings?: ProjectMeetingUncheckedUpdateManyWithoutProjectGroupNestedInput
    Resources?: ProjectResourceUncheckedUpdateManyWithoutProjectGroupNestedInput
    Suggestions?: ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupNestedInput
  }

  export type ProjectGroupUncheckedUpdateManyWithoutGuideStaffInput = {
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    ProjectGroupName?: StringFieldUpdateOperationsInput | string
    ProjectTypeId?: IntFieldUpdateOperationsInput | number
    GuideStaffName?: NullableStringFieldUpdateOperationsInput | string | null
    ProjectTitle?: StringFieldUpdateOperationsInput | string
    ProjectArea?: StringFieldUpdateOperationsInput | string
    ProjectDescription?: NullableStringFieldUpdateOperationsInput | string | null
    AverageCPI?: NullableFloatFieldUpdateOperationsInput | number | null
    ConvenerStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    ExpertStaffId?: NullableIntFieldUpdateOperationsInput | number | null
    Status?: StringFieldUpdateOperationsInput | string
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingUpdateWithoutGuideStaffInput = {
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutMeetingsNestedInput
    Attendances?: ProjectMeetingAttendanceUpdateManyWithoutProjectMeetingNestedInput
  }

  export type ProjectMeetingUncheckedUpdateWithoutGuideStaffInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Attendances?: ProjectMeetingAttendanceUncheckedUpdateManyWithoutProjectMeetingNestedInput
  }

  export type ProjectMeetingUncheckedUpdateManyWithoutGuideStaffInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionUpdateWithoutStaffInput = {
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutSuggestionsNestedInput
  }

  export type ProjectSuggestionUncheckedUpdateWithoutStaffInput = {
    SuggestionId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionUncheckedUpdateManyWithoutStaffInput = {
    SuggestionId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberCreateManyStudentInput = {
    ProjectGroupMemberId?: number
    ProjectGroupId: number
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingAttendanceCreateManyStudentInput = {
    ProjectMeetingAttendanceId?: number
    ProjectMeetingId: number
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectGroupMemberUpdateWithoutStudentInput = {
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectGroup?: ProjectGroupUpdateOneRequiredWithoutMembersNestedInput
  }

  export type ProjectGroupMemberUncheckedUpdateWithoutStudentInput = {
    ProjectGroupMemberId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberUncheckedUpdateManyWithoutStudentInput = {
    ProjectGroupMemberId?: IntFieldUpdateOperationsInput | number
    ProjectGroupId?: IntFieldUpdateOperationsInput | number
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceUpdateWithoutStudentInput = {
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    ProjectMeeting?: ProjectMeetingUpdateOneRequiredWithoutAttendancesNestedInput
  }

  export type ProjectMeetingAttendanceUncheckedUpdateWithoutStudentInput = {
    ProjectMeetingAttendanceId?: IntFieldUpdateOperationsInput | number
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceUncheckedUpdateManyWithoutStudentInput = {
    ProjectMeetingAttendanceId?: IntFieldUpdateOperationsInput | number
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberCreateManyProjectGroupInput = {
    ProjectGroupMemberId?: number
    StudentId: number
    IsGroupLeader?: boolean
    StudentCGPA?: number | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingCreateManyProjectGroupInput = {
    ProjectMeetingId?: number
    GuideStaffId: number
    MeetingDateTime: Date | string
    MeetingPurpose: string
    MeetingLocation?: string | null
    MeetingNotes?: string | null
    MeetingStatus: string
    MeetingStatusDescription?: string | null
    MeetingStatusDatetime?: Date | string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectResourceCreateManyProjectGroupInput = {
    ResourceId?: number
    Title: string
    Link: string
    Type?: string | null
    CreatedAt?: Date | string
  }

  export type ProjectSuggestionCreateManyProjectGroupInput = {
    SuggestionId?: number
    StaffId: number
    Content: string
    CreatedAt?: Date | string
  }

  export type ProjectGroupMemberUpdateWithoutProjectGroupInput = {
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Student?: StudentUpdateOneRequiredWithoutGroupMembershipsNestedInput
  }

  export type ProjectGroupMemberUncheckedUpdateWithoutProjectGroupInput = {
    ProjectGroupMemberId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectGroupMemberUncheckedUpdateManyWithoutProjectGroupInput = {
    ProjectGroupMemberId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsGroupLeader?: BoolFieldUpdateOperationsInput | boolean
    StudentCGPA?: NullableFloatFieldUpdateOperationsInput | number | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingUpdateWithoutProjectGroupInput = {
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    GuideStaff?: StaffUpdateOneRequiredWithoutGuideMeetingsNestedInput
    Attendances?: ProjectMeetingAttendanceUpdateManyWithoutProjectMeetingNestedInput
  }

  export type ProjectMeetingUncheckedUpdateWithoutProjectGroupInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    GuideStaffId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Attendances?: ProjectMeetingAttendanceUncheckedUpdateManyWithoutProjectMeetingNestedInput
  }

  export type ProjectMeetingUncheckedUpdateManyWithoutProjectGroupInput = {
    ProjectMeetingId?: IntFieldUpdateOperationsInput | number
    GuideStaffId?: IntFieldUpdateOperationsInput | number
    MeetingDateTime?: DateTimeFieldUpdateOperationsInput | Date | string
    MeetingPurpose?: StringFieldUpdateOperationsInput | string
    MeetingLocation?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatus?: StringFieldUpdateOperationsInput | string
    MeetingStatusDescription?: NullableStringFieldUpdateOperationsInput | string | null
    MeetingStatusDatetime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectResourceUpdateWithoutProjectGroupInput = {
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectResourceUncheckedUpdateWithoutProjectGroupInput = {
    ResourceId?: IntFieldUpdateOperationsInput | number
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectResourceUncheckedUpdateManyWithoutProjectGroupInput = {
    ResourceId?: IntFieldUpdateOperationsInput | number
    Title?: StringFieldUpdateOperationsInput | string
    Link?: StringFieldUpdateOperationsInput | string
    Type?: NullableStringFieldUpdateOperationsInput | string | null
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionUpdateWithoutProjectGroupInput = {
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Staff?: StaffUpdateOneRequiredWithoutSuggestionsNestedInput
  }

  export type ProjectSuggestionUncheckedUpdateWithoutProjectGroupInput = {
    SuggestionId?: IntFieldUpdateOperationsInput | number
    StaffId?: IntFieldUpdateOperationsInput | number
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectSuggestionUncheckedUpdateManyWithoutProjectGroupInput = {
    SuggestionId?: IntFieldUpdateOperationsInput | number
    StaffId?: IntFieldUpdateOperationsInput | number
    Content?: StringFieldUpdateOperationsInput | string
    CreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceCreateManyProjectMeetingInput = {
    ProjectMeetingAttendanceId?: number
    StudentId: number
    IsPresent?: boolean
    AttendanceRemarks?: string | null
    Description?: string | null
    Created?: Date | string
    Modified?: Date | string
  }

  export type ProjectMeetingAttendanceUpdateWithoutProjectMeetingInput = {
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
    Student?: StudentUpdateOneRequiredWithoutAttendancesNestedInput
  }

  export type ProjectMeetingAttendanceUncheckedUpdateWithoutProjectMeetingInput = {
    ProjectMeetingAttendanceId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectMeetingAttendanceUncheckedUpdateManyWithoutProjectMeetingInput = {
    ProjectMeetingAttendanceId?: IntFieldUpdateOperationsInput | number
    StudentId?: IntFieldUpdateOperationsInput | number
    IsPresent?: BoolFieldUpdateOperationsInput | boolean
    AttendanceRemarks?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    Created?: DateTimeFieldUpdateOperationsInput | Date | string
    Modified?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}