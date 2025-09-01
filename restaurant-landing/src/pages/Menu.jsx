import MenuCard from "../components/MenuCard";
import { motion } from "framer-motion";

const platos = [
  { id: 1, name: "Pizza Margherita", description: "Tomate, mozzarella y albahaca", price: "8€", image: "/src/assets/images/pizza.jpg" },
  { id: 2, name: "Pasta Carbonara", description: "Salsa cremosa con bacon", price: "10€", image: "/src/assets/images/pasta.jpg" },
  { id: 3, name: "Ensalada César", description: "Lechuga, pollo y aderezo César", price: "7€", image: "/src/assets/images/ensalada.jpg" },
  { id: 4, name: "Lasagna Boloñesa", description: "Capas de pasta, carne y queso", price: "11€", image: "/src/assets/images/lasagna.jpg" },
  { id: 5, name: "Risotto de Champiñones", description: "Arroz cremoso con setas", price: "12€", image: "/src/assets/images/risotto.jpg" },
  { id: 6, name: "Tiramisu", description: "Postre italiano con café y cacao", price: "6€", image: "/src/assets/images/tiramisu.jpg" },
  { id: 7, name: "Bruschetta", description: "Pan tostado con tomate y albahaca", price: "5€", image: "/src/assets/images/bruschetta.jpg" },
  { id: 8, name: "Sopa Minestrone", description: "Sopa de verduras italiana", price: "6€", image: "/src/assets/images/minestrone.jpg" },
  { id: 9, name: "Gelato", description: "Helado artesanal de varios sabores", price: "4€", image: "/src/assets/images/gelato.jpg" },
];

export default function Menu() {
  return (
    <section className="py-16 px-6 bg-yellow-50 min-h-screen flex flex-col overflow-x-hidden">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-center text-red-600 drop-shadow-lg">
        Nuestro Menú
      </h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 flex-grow"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } }
        }}
      >
        {platos.map(plato => (
          <motion.div
            key={plato.id}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.5 }}
          >
            <MenuCard {...plato} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
