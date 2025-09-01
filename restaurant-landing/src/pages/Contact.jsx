// Contact.jsx
import ContactForm from "../components/ContactForm";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-orange-100 min-h-screen flex flex-col justify-center">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-center text-red-600 drop-shadow-lg">
        Contáctanos
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start flex-grow">
        {/* Formulario */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <ContactForm />
        </div>

        {/* Información de contacto */}
        <div className="flex flex-col gap-6 text-red-700 text-lg">
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-red-500 text-2xl" />
            <p>Calle Falsa 123, Ciudad</p>
          </div>
          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-red-500 text-2xl" />
            <p>+34 600 000 000</p>
          </div>
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-red-500 text-2xl" />
            <p>contacto@mirestaurante.com</p>
          </div>

          <p className="mt-6 text-gray-700 text-sm">
            Nuestro horario de atención: Lunes a Domingo, 12:00 - 23:00
          </p>
        </div>
      </div>
    </section>
  );
}
