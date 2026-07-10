import { useEffect, useState } from "react";
import API from "../services/api";

function Inscripciones() {

  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);

  const [eventoId, setEventoId] = useState("");
  const [participanteId, setParticipanteId] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {

    const eventosRes =
      await API.get("/eventos");

    const participantesRes =
      await API.get("/participantes");

    const inscripcionesRes =
      await API.get("/inscripciones");

    setEventos(eventosRes.data);
    setParticipantes(participantesRes.data);
    setInscripciones(inscripcionesRes.data);
  };

  const guardarInscripcion =
  async (e) => {

    e.preventDefault();

    const nuevoId =
      inscripciones.length > 0
        ? Math.max(
            ...inscripciones.map(
              i => Number(i.id)
            )
          ) + 1
        : 1;

    await API.post(
      "/inscripciones",
      {
        id: nuevoId,
        eventoId: Number(eventoId),
        participanteId:
          Number(participanteId)
      }
    );

    setEventoId("");
    setParticipanteId("");

    cargarDatos();

    alert(
      "Participante inscrito correctamente"
    );
  };

  const eliminarInscripcion =
  async (id) => {

    if(
      window.confirm(
        "¿Eliminar inscripción?"
      )
    ){

      await API.delete(
        `/inscripciones/${id}`
      );

      cargarDatos();
    }
  };

  const obtenerNombreEvento = (id) => {

  const evento =
    eventos.find(
      e => Number(e.id) === Number(id)
    );

  return evento
    ? evento.nombre
    : "No encontrado";
  };

  const obtenerNombreParticipante = (id) => {

  const participante =
    participantes.find(
      p => Number(p.id) === Number(id)
    );

  return participante
    ? participante.nombre
    : "No encontrado";
  };

  return (

    <div className="container mt-4">

      <h2>
        Gestión de Inscripciones
      </h2>

      <form
        onSubmit={guardarInscripcion}
      >

        <div className="mb-3">

          <label>
            Evento
          </label>

          <select
            className="form-control"
            value={eventoId}
            onChange={(e)=>
              setEventoId(
                e.target.value
              )
            }
            required
          >

            <option value="">
              Seleccione Evento
            </option>

            {
              eventos.map(
                (evento)=>(
                  <option
                    key={evento.id}
                    value={evento.id}
                  >
                    {evento.nombre}
                  </option>
                )
              )
            }

          </select>

        </div>

        <div className="mb-3">

          <label>
            Participante
          </label>

          <select
            className="form-control"
            value={participanteId}
            onChange={(e)=>
              setParticipanteId(
                e.target.value
              )
            }
            required
          >

            <option value="">
              Seleccione Participante
            </option>

            {
              participantes.map(
                (participante)=>(
                  <option
                    key={participante.id}
                    value={participante.id}
                  >
                    {participante.nombre}
                  </option>
                )
              )
            }

          </select>

        </div>

        <button
          className="btn btn-primary"
        >
          Inscribir
        </button>

      </form>

      <hr />

      <h4>
        Participantes Inscritos
      </h4>

      <table
        className="table table-bordered"
      >

        <thead>

          <tr>
            <th>ID</th>
            <th>Evento</th>
            <th>Participante</th>
            <th>Acciones</th>
          </tr>

        </thead>

        <tbody>

          {
            inscripciones.map(
              (inscripcion)=>(

              <tr
                key={inscripcion.id}
              >

                <td>
                  {inscripcion.id}
                </td>

                <td>
                  {
                    obtenerNombreEvento(
                      inscripcion.eventoId
                    )
                  }
                </td>

                <td>
                  {
                    obtenerNombreParticipante(
                      inscripcion.participanteId
                    )
                  }
                </td>

                <td>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      eliminarInscripcion(
                        inscripcion.id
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

export default Inscripciones;