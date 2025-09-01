import ReservationForm from "../components/ReservationForm";
import { FaCalendarAlt, FaClock, FaUserAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Reservation() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-yellow-50 to-orange-100 min-h-screen flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-center text-red-600 drop-shadow-lg">
        Reserva tu mesa
      </h2>

      <div className="max-w-3xl w-full grid md:grid-cols-2 gap-12 items-start">
        {/* Formulario */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <ReservationForm />
        </div>

        {/* Información de reserva */}
        <div className="flex flex-col gap-6 text-red-700 text-lg">
          <div className="flex items-center gap-3">
            <FaCalendarAlt className="text-red-500 text-2xl" />
            <p>Horario de reservas: Lunes a Domingo, 12:00 - 23:00</p>
          </div>
          <div className="flex items-center gap-3">
            <FaClock className="text-red-500 text-2xl" />
            <p>Reserva con al menos 1 hora de antelación</p>
          </div>
          <div className="flex items-center gap-3">
            <FaUserAlt className="text-red-500 text-2xl" />
            <p>Mínimo 1 persona, máximo 8 personas por reserva</p>
          </div>
          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-red-500 text-2xl" />
            <p>Teléfono: +34 600 000 000</p>
          </div>
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-red-500 text-2xl" />
            <p>Email: reservas@mirestaurante.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
