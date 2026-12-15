import { SQL, sql } from 'drizzle-orm'
import { toSQL } from '../syntax/toSQL'
import { SQLResult } from '../types'

type AllNullable<T extends unknown[]> = T extends [infer Head, ...infer Tail]
  ? null extends SQLResult<Head>
    ? AllNullable<Tail>
    : false
  : true

/**
 * Returns the first non-null value in a list of arguments.
 */
export function coalesce<T extends unknown[], U>(
  ...args: [...T, U]
): SQL<
  | Exclude<SQLResult<T[number] | U>, null>
  | (AllNullable<[...T, U]> extends true ? null : never)
> {
  return sql`coalesce(${sql.join(args.map(toSQL), sql`, `)})`
}
