import BaseDatos from './BaseDatos';

export default function almacenar(nombre, edad) {
  const bd = BaseDatos("usuarios");
  bd.push({ nombre, edad });
}