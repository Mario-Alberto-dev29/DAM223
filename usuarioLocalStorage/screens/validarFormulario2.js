import actualizar from './actualizar';

export default function validarFormulario2(nombreViejo, edadVieja, nombre, edad) {
  if (nombre.trim() === '' || edad.trim() === '') {
    alert('Completa todos los campos');
    return false;
  }
  if (!/^\d+$/.test(edad)) {
    alert('La edad debe contener solamente números');
    return false;
  }
  actualizar(nombreViejo, edadVieja, nombre.trim(), edad);
  alert('Usuario actualizado');
  return true;
}