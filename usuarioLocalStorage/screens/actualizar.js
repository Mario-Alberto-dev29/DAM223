import BaseDatos from './BaseDatos';

export default function actualizar(nombreViejo, edadVieja, nombre, edad) {
const bd = BaseDatos("usuarios");
const usuarios = bd.get();

const usuarioActualizado = usuarios.map((item) =>
  item.nombre === nombreViejo && item.edad === edadVieja
    ? { ...item, nombre: nombre, edad: edad}
    : item
);

bd.set(usuarioActualizado);
}