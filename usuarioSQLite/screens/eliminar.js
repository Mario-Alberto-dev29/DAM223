export default async function eliminar(id, BaseDatos) {
  await BaseDatos.runAsync(
    'DELETE FROM usuarios WHERE id = ?',
    [Number(id)]
  );

  return true;
}