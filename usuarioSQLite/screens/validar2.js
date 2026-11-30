import actualizar from "./actualizar";
export default function validar2 (id, nombre, edad, BaseDatos) {
  if (nombre.trim() === '' || edad.trim() === '') {
    alert('Completa todos los campos');
    return false;
  } else {
async () => {
await actualizar(id, nombre, edad, BaseDatos);
router.back();
}  
alert('Usuario agregado');
}
}
