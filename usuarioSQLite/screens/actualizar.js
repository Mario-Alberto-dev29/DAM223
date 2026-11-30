import { useSQLiteContext } from 'expo-sqlite';
export default async function actualizar(id, nombre, edad, BaseDatos) {
  await BaseDatos.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, id]
  );

  return true;
}