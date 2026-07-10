import { useEffect, useState } from "react";
import API from "../services/api";

function Eventos() {

  const [eventos, setEventos] = useState([]);

  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [lugar, setLugar] = useState("");

  const [editando, setEditando] = useState(false);
  const [idActual, setIdActual] = useState(null);

  useEffect(() => {
    obtenerEventos();
  }, []);

  const obtenerEventos = async () => {
    const respuesta = await API.get("/eventos");
    setEventos(respuesta.data);
  };

  // CREAR
  const guardarEvento = async (e) => {

    e.preventDefault();

    const nuevoEvento = {
      nombre,
      fecha,
      lugar
    };

    await API.post("/eventos", nuevoEvento);

    limpiarFormulario();
    obtenerEventos();
  };

  // CARGAR PARA EDITAR
  const cargarEvento = (evento) => {

    setIdActual(evento.id);
    setNombre(evento.nombre);
    setFecha(evento.fecha);
    setLugar(evento.lugar);

    setEditando(true);
  };

  // ACTUALIZAR
  const actualizarEvento = async (e) => {

    e.preventDefault();

    await API.put(`/eventos/${idActual}`, {
      nombre,
      fecha,
      lugar
    });

    limpiarFormulario();
    obtenerEventos();
    setEditando(false);
  };

  // ELIMINAR
  const eliminarEvento = async (id) => {

    if(window.confirm("¿Eliminar evento?")){

      await API.delete(`/eventos/${id}`);

      obtenerEventos();
    }
  };

  const limpiarFormulario = () => {

    setNombre("");
    setFecha("");
    setLugar("");

    setIdActual(null);
  };

  return (

    <div className="container mt-4">

      <h2>Gestión de Eventos</h2>

      <form
        onSubmit={
          editando
          ? actualizarEvento
          : guardarEvento
        }
      >

        <input
          className="form-control mb-2"
          placeholder="Nombre"
          value={nombre}
          onChange={(e)=>setNombre(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          type="date"
          value={fecha}
          onChange={(e)=>setFecha(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Lugar"
          value={lugar}
          onChange={(e)=>setLugar(e.target.value)}
          required
        />

        <button
          className={
            editando
            ? "btn btn-warning"
            : "btn btn-primary"
          }
        >
          {
            editando
            ? "Actualizar"
            : "Guardar"
          }
        </button>

      </form>

      <hr />

      <table className="table table-bordered">

        <thead>

          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Fecha</th>
            <th>Lugar</th>
            <th>Acciones</th>
          </tr>

        </thead>

        <tbody>

          {eventos.map((evento)=>(

            <tr key={evento.id}>

              <td>{evento.id}</td>
              <td>{evento.nombre}</td>
              <td>{evento.fecha}</td>
              <td>{evento.lugar}</td>

              <td>

                <button
                  className="btn btn-warning me-2"
                  onClick={()=>cargarEvento(evento)}
                >
                  Editar
                </button>

                <button
                  className="btn btn-danger"
                  onClick={()=>eliminarEvento(evento.id)}
                >
                  Eliminar
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Eventos;