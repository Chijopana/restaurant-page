import { motion } from "framer-motion";

export default function MenuCard({ index, name, description, price, image }) {
  return (
    <motion.div
      className="bg-[#f8f1e3] rounded-2xl overflow-hidden flex flex-col border border-[#1c1410]/8 transition-shadow duration-300 hover:shadow-xl"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      {image && (
        <div className="relative">
          <img src={image} alt={name} className="w-full h-44 object-cover" />
          <span className="absolute top-3 left-3 bg-[#1c1410]/80 text-[#b8923f] font-display text-xs px-2.5 py-1 rounded-full">
            {String(index).padStart(2, "0")}
          </span>
        </div>
      )}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-1.5">
          <h3 className="font-display text-lg font-medium text-[#1c1410]">{name}</h3>
          <span className="text-[#a3341f] font-semibold whitespace-nowrap">{price}</span>
        </div>
        <p className="text-[#1c1410]/60 text-sm flex-grow">{description}</p>
      </div>
    </motion.div>
  );
}