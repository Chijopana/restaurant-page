import { motion } from "framer-motion";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-[#f8f1e3]">
      <Hero />

      <section className="py-24 px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="uppercase tracking-[0.3em] text-[#a3341f] text-xs font-medium mb-4">
            Nuestra filosofía
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-medium text-[#1c1410] mb-5">
            Sabores que enamoran
          </h3>
          <p className="text-[#1c1410]/70 text-lg leading-relaxed">
            En MiRestaurante combinamos ingredientes frescos, pasión y creatividad
            para ofrecerte una experiencia culinaria inolvidable. Descubre nuestro
            menú y reserva tu mesa hoy mismo.
          </p>
        </motion.div>
      </section>
    </div>
  );
}