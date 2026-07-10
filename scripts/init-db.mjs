import initSqlJs from 'sql.js';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve } from 'path';

const initSql = readFileSync(resolve('db', 'init.sql'), 'utf8');
const SQL = await initSqlJs();
const db = new SQL.Database();

db.run(initSql);
const data = db.export();
if (!existsSync('db')) mkdirSync('db', { recursive: true });
writeFileSync(resolve('db', 'products.db'), Buffer.from(data));
console.log('Created db/products.db from db/init.sql');
