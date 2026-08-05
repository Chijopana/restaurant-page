import { motion } from "framer-motion";
import { FaStar, FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import { useState } from "react";

export default function ReviewCard({ review, index }) {
  const [helpful, setHelpful] = useState(null);

  const formatDate = (date) => {
    const d = new Date(date);
    return new Intl.DateTimeFormat("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  };

  return (
    <motion.div
      className="bg-white rounded-2xl border border-[#1c1410]/8 p-6 hover:shadow-lg transition-shadow duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
    >
      {/* Header: Rating + Name + Date */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-medium text-[#1c1410]">
              {review.name}
            </h3>
            <p className="text-[#1c1410]/50 text-xs">{formatDate(review.date)}</p>
          </div>

          {/* Rating Stars */}
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                size={14}
                className={
                  i < review.rating ? "text-[#a3341f]" : "text-[#1c1410]/15"
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Comment */}
      <p className="text-[#1c1410]/70 text-sm leading-relaxed mb-4">
        {review.comment}
      </p>

      {/* Helpful section */}
      <div className="flex items-center gap-3 text-xs text-[#1c1410]/50 border-t border-[#1c1410]/8 pt-3">
        <span>¿Fue útil?</span>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setHelpful(helpful === "up" ? null : "up")}
            className={`p-1.5 rounded-md transition-all duration-200 ${
              helpful === "up"
                ? "bg-[#a3341f]/15 text-[#a3341f]"
                : "hover:bg-[#1c1410]/5 text-[#1c1410]/40"
            }`}
          >
            <FaThumbsUp size={12} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setHelpful(helpful === "down" ? null : "down")}
            className={`p-1.5 rounded-md transition-all duration-200 ${
              helpful === "down"
                ? "bg-[#a3341f]/15 text-[#a3341f]"
                : "hover:bg-[#1c1410]/5 text-[#1c1410]/40"
            }`}
          >
            <FaThumbsDown size={12} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}