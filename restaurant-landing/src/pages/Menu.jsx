import { useState, useMemo } from "react";
import MenuCard from "../components/MenuCard";
import { motion } from "framer-motion";

const platos = [
  { id: 1, name: "Pizza Margherita", description: "Tomate, mozzarella y albahaca", price: "8€", image: "/src/assets/images/pizza.jpg", category: "Pizza" },
  { id: 2, name: "Pasta Carbonara", description: "Salsa cremosa con bacon", price: "10€", image: "/src/assets/images/pasta.jpg", category: "Pasta" },
  { id: 3, name: "Ensalada César", description: "Lechuga, pollo y aderezo César", price: "7€", image: "/src/assets/images/ensalada.jpg", category: "Entrantes" },
  { id: 4, name: "Lasagna Boloñesa", description: "Capas de pasta, carne y queso", price: "11€", image: "/src/assets/images/lasagna.jpg", category: "Pasta" },
  { id: 5, name: "Risotto de Champiñones", description: "Arroz cremoso con setas", price: "12€", image: "/src/assets/images/risotto.jpg", category: "Pasta" },
  { id: 6, name: "Tiramisu", description: "Postre italiano con café y cacao", price: "6€", image: "/src/assets/images/tiramisu.jpg", category: "Postres" },
  { id: 7, name: "Bruschetta", description: "Pan tostado con tomate y albahaca", price: "5€", image: "/src/assets/images/bruschetta.jpg", category: "Entrantes" },
  { id: 8, name: "Sopa Minestrone", description: "Sopa de verduras italiana", price: "6€", image: "/src/assets/images/minestrone.jpg", category: "Entrantes" },
  { id: 9, name: "Gelato", description: "Helado artesanal de varios sabores", price: "4€", image: "/src/assets/images/gelato.jpg", category: "Postres" },
];

const categorias = ["Todos", "Entrantes", "Pizza", "Pasta", "Postres"];

export default function Menu() {
  const [filtro, setFiltro] = useState("Todos");

  const platosFiltrados = useMemo(
    () => (filtro === "Todos" ? platos : platos.filter(p => p.category === filtro)),
    [filtro]
  );

  return (
    <section className="py-16 px-6 bg-[#f8f1e3] min-h-screen">
      <p className="uppercase tracking-[0.3em] text-[#a3341f] text-xs font-medium text-center mb-3">
        Carta
      </p>
      <h2 className="font-display text-4xl md:text-5xl font-medium mb-10 text-center text-[#1c1410]">
        Nuestro Menú
      </h2>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {categorias.map(cat => (
          <button
            key={cat}
            onClick={() => setFiltro(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
              filtro === cat
                ? "bg-[#1c1410] text-[#f8f1e3]"
                : "bg-transparent text-[#1c1410]/60 hover:text-[#1c1410] border border-[#1c1410]/15"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {platosFiltrados.map((plato, i) => (
          <motion.div
            key={plato.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <MenuCard {...plato} index={i + 1} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}