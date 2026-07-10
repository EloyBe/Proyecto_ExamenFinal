import { useEffect, useState } from "react";
import API from "../services/api";

function Participantes() {

  const [participantes, setParticipantes] = useState([]);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  const [busqueda, setBusqueda] = useState("");

  const [editando, setEditando] = useState(false);
  const [idActual, setIdActual] = useState(null);

  useEffect(() => {
    obtenerParticipantes();
  }, []);

  const obtenerParticipantes = async () => {

    const respuesta =
      await API.get("/participantes");

    setParticipantes(respuesta.data);
  };

  // CREAR
  const guardarParticipante = async (e) => {

    e.preventDefault();

    const nuevoId =
      participantes.length > 0
        ? Math.max(
            ...participantes.map(p => Number(p.id))
          ) + 1
        : 1;

    await API.post("/participantes", {
      id: nuevoId,
      nombre,
      correo,
      telefono
    });

    limpiarFormulario();
    obtenerParticipantes();
  };

  // CARGAR DATOS PARA EDITAR
  const cargarParticipante = (participante) => {

    setIdActual(participante.id);

    setNombre(participante.nombre);
    setCorreo(participante.correo);
    setTelefono(participante.telefono);

    setEditando(true);
  };

  // ACTUALIZAR
  const actualizarParticipante =
  async (e) => {

    e.preventDefault();

    await API.put(
      `/participantes/${idActual}`,
      {
        id: idActual,
        nombre,
        correo,
        telefono
      }
    );

    limpiarFormulario();
    obtenerParticipantes();
    setEditando(false);
  };

  // ELIMINAR
  const eliminarParticipante =
  async (id) => {

    if (
      window.confirm(
        "¿Desea eliminar el participante?"
      )
    ) {

      await API.delete(
        `/participantes/${id}`
      );

      obtenerParticipantes();
    }
  };

  const limpiarFormulario = () => {

    setNombre("");
    setCorreo("");
    setTelefono("");

    setIdActual(null);
  };

  const participantesFiltrados =
    participantes.filter((p) =>
      p.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase())
    );

  return (

    <div className="container mt-4">

      <h2>Gestión de Participantes</h2>

      {/* BUSCADOR */}

      <input
        className="form-control mb-3"
        placeholder="Buscar participante..."
        value={busqueda}
        onChange={(e)=>
          setBusqueda(e.target.value)
        }
      />

      {/* FORMULARIO */}

      <form
        onSubmit={
          editando
          ? actualizarParticipante
          : guardarParticipante
        }
      >

        <input
          className="form-control mb-2"
          placeholder="Nombre"
          value={nombre}
          onChange={(e)=>
            setNombre(e.target.value)
          }
          required
        />

        <input
          className="form-control mb-2"
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e)=>
            setCorreo(e.target.value)
          }
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e)=>
            setTelefono(e.target.value)
          }
          required
        />

        <button
          className={
            editando
            ? "btn btn-warning"
            : "btn btn-success"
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

      {/* TABLA */}

      <table
        className="table table-bordered"
      >

        <thead>

          <tr>

            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Acciones</th>

          </tr>

        </thead>

        <tbody>

          {
            participantesFiltrados.map(
              (participante) => (

              <tr
                key={participante.id}
              >

                <td>
                  {participante.id}
                </td>

                <td>
                  {participante.nombre}
                </td>

                <td>
                  {participante.correo}
                </td>

                <td>
                  {participante.telefono}
                </td>

                <td>

                  <button
                    className="btn btn-warning me-2"
                    onClick={() =>
                      cargarParticipante(
                        participante
                      )
                    }
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      eliminarParticipante(
                        participante.id
                      )
                    }
                  >
                    Eliminar
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  );

}

export default Participantes;