import almacenar from './almacenar';

export default function validarFormulario(nombre, edad) {
  if (nombre.trim() === '' || edad.trim() === '') {
    alert('Completa todos los campos');
    return false;
  }
  if (!/^\d+$/.test(edad)) {
    alert('La edad debe contener solamente números');
    return false;
  }
  almacenar(nombre.trim(), edad);
  alert('Usuario agregado');
  return true;
}