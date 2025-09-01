import { FaMapMarkerAlt, FaPhoneAlt, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 text-white p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold mb-2 drop-shadow-md">MiRestaurante</h2>
          <p className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-100">
            <FaMapMarkerAlt /> Calle Falsa 123, Ciudad
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-100 mt-1">
            <FaPhoneAlt /> +34 600 000 000
          </p>
        </div>

        <div className="flex gap-4 text-2xl justify-center md:justify-end">
          <a href="#" className="hover:text-yellow-200 transition-transform transform hover:scale-110"><FaInstagram /></a>
          <a href="#" className="hover:text-yellow-200 transition-transform transform hover:scale-110"><FaFacebook /></a>
        </div>
      </div>

      <p className="text-center text-gray-100 text-sm mt-6">&copy; {new Date().getFullYear()} MiRestaurante. Todos los derechos reservados.</p>
    </footer>
  );
}
