import { useEffect, useState } from "react";
import API from "../services/api";
import { FaCalendarAlt } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa";

function Home() {

  const [totalEventos, setTotalEventos] = useState(0);
  const [totalParticipantes, setTotalParticipantes] = useState(0);
  const [totalInscripciones, setTotalInscripciones] = useState(0);

  useEffect(() => {
    cargarDashboard();
  }, []);

  const cargarDashboard = async () => {

    const eventos =
      await API.get("/eventos");

    const participantes =
      await API.get("/participantes");

    const inscripciones =
      await API.get("/inscripciones");

    setTotalEventos(
      eventos.data.length
    );

    setTotalParticipantes(
      participantes.data.length
    );

    setTotalInscripciones(
      inscripciones.data.length
    );
  };

  return (

    <div className="container mt-4">

      <h1 className="mb-4">
        Sistema de Gestión de Eventos Universitarios
      </h1>

      <div className="row">

        <div className="col-md-4">

          <div className="card text-center shadow">

            <div className="card-body">

              <FaCalendarAlt size={40} />

              <h5 className="card-title mt-2">
                Eventos
              </h5>

              <h1>
                {totalEventos}
              </h1>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-center shadow">

            <div className="card-body">

              <FaUsers size={40} />

              <h5 className="card-title mt-2">
                Participantes
              </h5>

              <h1>
                {totalParticipantes}
              </h1>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card text-center shadow">

            <div className="card-body">

              <FaClipboardList size={40} />

              <h5 className="card-title mt-2">
                Inscripciones
              </h5>

              <h1>
                {totalInscripciones}
              </h1>

            </div>

          </div>

        </div>

      </div>

      <div className="mt-5">

        <h3>Bienvenido</h3>

        <p>
          Esta plataforma permite gestionar eventos,
          participantes e inscripciones de manera
          rápida y sencilla.
        </p>

      </div>

    </div>

  );
}

export default Home;