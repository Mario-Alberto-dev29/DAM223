export default async function alta(nombre, edad, BaseDatos) {
  await BaseDatos.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );

  return true;
}