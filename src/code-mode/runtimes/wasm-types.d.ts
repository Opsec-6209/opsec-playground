declare module 'sql.js' {
  interface SqlJsStatic {
    Database: new (data?: ArrayLike<number>) => Database
  }
  interface Database {
    run(sql: string, params?: any[]): Database
    exec(sql: string): QueryExecResult[]
    getRowsModified(): number
    close(): void
  }
  interface QueryExecResult {
    columns: string[]
    values: any[][]
  }
  export default function init(config?: Record<string, unknown>): Promise<SqlJsStatic>
}

declare module 'wasmoon' {
  class LuaFactory {
    constructor(binary?: any, path?: string)
    createEngine(): Promise<LuaEngine>
  }
  class LuaEngine {
    global: LuaTable
    doString(code: string): Promise<any>
  }
  class LuaTable {
    get(key: string): any
    set(key: string, value: any): void
  }
}
