import ReservationForm from "../components/ReservationForm";
import { FaCalendarAlt, FaClock, FaUserAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const info = [
  { icon: FaCalendarAlt, text: "Lunes a Domingo, 12:00 - 23:00" },
  { icon: FaClock, text: "Reserva con al menos 1 hora de antelación" },
  { icon: FaUserAlt, text: "Mínimo 1 persona, máximo 8 por reserva" },
  { icon: FaPhoneAlt, text: "+34 600 000 000" },
  { icon: FaEnvelope, text: "reservas@mirestaurante.com" },
];

export default function Reservation() {
  return (
    <section className="py-24 px-6 bg-[#f8f1e3] min-h-screen">
      <p className="uppercase tracking-[0.3em] text-[#a3341f] text-xs font-medium text-center mb-3">
        Te esperamos
      </p>
      <h2 className="font-display text-4xl md:text-5xl font-medium mb-14 text-center text-[#1c1410]">
        Reserva tu mesa
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-[#1c1410]/5">
          <ReservationForm />
        </div>

        <div className="flex flex-col gap-5 pt-2">
          {info.map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-[#a3341f]/10 text-[#a3341f] shrink-0">
                <Icon size={15} />
              </span>
              <p className="text-[#1c1410]/75 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}