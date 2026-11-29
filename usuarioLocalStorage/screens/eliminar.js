import BaseDatos from './BaseDatos';

export default function eliminar (nombre, edad) {
const bd = BaseDatos("usuarios");
const usuarios = bd.get();

const nuevaLista = usuarios.filter((usuario) => usuario.nombre !== nombre || usuario.edad !== edad);

bd.set(nuevaLista);
}