
// import { Struct } from 'next/dist/compiled/superstruct';
import { Connection, QueryResult, Row } from 'postgrejs';

export async function query(text: string, params?: object[]) {
  const connection = new Connection(process.env.DATABASE_URL);
  await connection.connect();

  const result = await connection.query(
    text,
    { params: params });
  await connection.close();
  return result;
}

export function mapPostgresRowsToObjects<T = object>(result: QueryResult): T[] | undefined {
  const { fields, rows } = result;
  if (rows && fields)
    return rows.map((row) => {
      const obj: Partial<T> = {};
      row.forEach((value: Row, index: number) => {
        const fieldName = fields[index].fieldName as keyof T;
        obj[fieldName] = value;
      });
      return obj as T;
    });
}
