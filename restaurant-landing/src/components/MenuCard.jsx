import { motion } from "framer-motion";

export default function MenuCard({ name, description, price, image }) {
  return (
    <motion.div
      className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-between transition-transform transform hover:scale-105 hover:shadow-3xl"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      {image && (
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover hover:brightness-110 transition duration-300"
        />
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-red-600 mb-2">{name}</h3>
        <p className="text-gray-700 mb-4 flex-grow">{description}</p>
        <p className="text-lg font-semibold text-gray-900">{price}</p>
      </div>
    </motion.div>
  );
}
