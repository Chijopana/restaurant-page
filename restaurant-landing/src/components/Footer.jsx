import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram, FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1c1410] text-[#f8f1e3]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="font-display text-2xl font-medium mb-3">
            Mi<span className="text-[#a3341f]">Restaurante</span>
          </h2>
          <p className="text-[#f8f1e3]/60 text-sm leading-relaxed max-w-xs">
            Ingredientes frescos, recetas de siempre y una mesa que te espera todos los días del año.
          </p>
        </div>

        <div>
          <p className="uppercase tracking-[0.2em] text-[#b8923f] text-xs font-medium mb-4">Navegación</p>
          <ul className="flex flex-col gap-2 text-sm text-[#f8f1e3]/70">
            <li><Link to="/menu" className="hover:text-[#f8f1e3] transition-colors">Menú</Link></li>
            <li><Link to="/reservation" className="hover:text-[#f8f1e3] transition-colors">Reservas</Link></li>
            <li><Link to="/contact" className="hover:text-[#f8f1e3] transition-colors">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <p className="uppercase tracking-[0.2em] text-[#b8923f] text-xs font-medium mb-4">Contacto</p>
          <ul className="flex flex-col gap-3 text-sm text-[#f8f1e3]/70">
            <li className="flex items-center gap-2.5"><FaMapMarkerAlt className="text-[#a3341f]" /> Calle Falsa 123, Ciudad</li>
            <li className="flex items-center gap-2.5"><FaPhoneAlt className="text-[#a3341f]" /> +34 600 000 000</li>
            <li className="flex items-center gap-2.5"><FaEnvelope className="text-[#a3341f]" /> contacto@mirestaurante.com</li>
          </ul>
          <div className="flex gap-4 text-lg mt-5">
            <a href="#" className="hover:text-[#b8923f] transition-colors"><FaInstagram /></a>
            <a href="#" className="hover:text-[#b8923f] transition-colors"><FaFacebook /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#f8f1e3]/10 py-5 text-center text-xs text-[#f8f1e3]/50">
        &copy; {new Date().getFullYear()} MiRestaurante. Todos los derechos reservados.
      </div>
    </footer>
  );
}