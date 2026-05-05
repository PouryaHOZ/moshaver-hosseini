
import { Connection, QueryResult } from 'postgrejs';

export async function query(text: string, params?: any[]) {
  const connection = new Connection(process.env.DATABASE_URL);
// Connect to database server
await connection.connect();

// Execute query and fetch rows
const result = await connection.query(
    text,
    {params: params});
// Do what ever you want with rows
// Disconnect from server
await connection.close(); 
return result
}

export function mapPostgresRowsToObjects<T = any>(result: QueryResult): T[] | undefined {
  const { fields, rows } = result;
  if (rows && fields)
  return rows.map((row) => {
    const obj: any = {};
    row.forEach((value: any, index: number) => {
      const fieldName = fields[index].fieldName;
      obj[fieldName] = value;
    });
    return obj as T;
  });
}