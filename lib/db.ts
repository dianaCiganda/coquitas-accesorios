import mysql from 'mysql2/promise'

const globalForMysql = globalThis as unknown as {
  mysqlPool?: mysql.Pool
}

export const db =
  globalForMysql.mysqlPool ??
  mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  })

if (process.env.NODE_ENV !== 'production') {
  globalForMysql.mysqlPool = db
}