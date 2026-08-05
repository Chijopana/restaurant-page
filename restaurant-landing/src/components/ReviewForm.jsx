import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";
import { FaCheckCircle, FaStar } from "react-icons/fa";
import { useState } from "react";

const schema = yup.object().shape({
  name: yup.string().required("Nombre obligatorio").min(2, "Mínimo 2 caracteres"),
  email: yup.string().email("Email inválido").required("Email obligatorio"),
  rating: yup.number().min(1, "Calificación obligatoria").max(5).required(),
  comment: yup.string().required("Comentario obligatorio").min(10, "Mínimo 10 caracteres").max(500, "Máximo 500 caracteres"),
});

const inputClass =
  "w-full border border-[#1c1410]/15 focus:border-[#a3341f] focus:ring-2 focus:ring-[#a3341f]/15 rounded-xl px-4 py-3 text-[#1c1410] transition-all duration-200 placeholder:text-[#1c1410]/35 outline-none bg-[#f8f1e3]";

export default function ReviewForm({ onSubmit: onSubmitProp }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitSuccessful },
    reset,
    setValue,
  } = useForm({ resolver: yupResolver(schema), defaultValues: { rating: 0 } });

  const [hoverRating, setHoverRating] = useState(0);
  const rating = watch("rating") || 0;
  const comment = watch("comment") || "";

  const onSubmit = (data) => {
    if (onSubmitProp) {
      onSubmitProp(data);
    }
    setTimeout(() => reset(), 1500);
  };

  if (isSubmitSuccessful) {
    return (
      <motion.div
        className="flex flex-col items-center text-center py-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <FaCheckCircle className="text-[#a3341f] text-5xl mb-4" />
        <h3 className="font-display text-2xl font-medium text-[#1c1410] mb-2">
          ¡Gracias por tu opinión!
        </h3>
        <p className="text-[#1c1410]/60 text-sm mb-6 max-w-xs">
          Tu reseña ha sido publicada exitosamente.
        </p>
        <button
          onClick={() => reset()}
          className="text-sm font-medium text-[#a3341f] hover:underline"
        >
          Dejar otra reseña
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Rating Stars */}
      <div>
        <label className="block text-sm font-medium text-[#1c1410] mb-3">
          Calificación
        </label>
        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <motion.button
              key={star}
              type="button"
              onClick={() => setValue("rating", star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="focus:outline-none"
            >
              <FaStar
                size={28}
                className={`transition-all duration-200 ${
                  star <= (hoverRating || rating)
                    ? "text-[#a3341f]"
                    : "text-[#1c1410]/15"
                }`}
              />
            </motion.button>
          ))}
        </div>
        {errors.rating && (
          <p className="text-[#a3341f] text-xs mt-2">{errors.rating.message}</p>
        )}
      </div>

      {/* Name */}
      <div>
        <input
          {...register("name")}
          placeholder="Nombre"
          className={inputClass}
        />
        {errors.name && (
          <p className="text-[#a3341f] text-xs mt-1.5">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className={inputClass}
        />
        {errors.email && (
          <p className="text-[#a3341f] text-xs mt-1.5">{errors.email.message}</p>
        )}
      </div>

      {/* Comment */}
      <div>
        <textarea
          {...register("comment")}
          placeholder="Cuéntanos tu experiencia..."
          rows={4}
          maxLength={500}
          className={`${inputClass} resize-none`}
        />
        <div className="flex justify-between items-center mt-1.5">
          <span className="text-[#a3341f] text-xs">
            {errors.comment?.message}
          </span>
          <span className="text-[#1c1410]/35 text-xs">{comment.length}/500</span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-[#a3341f] hover:bg-[#8a2b1a] text-[#f8f1e3] font-medium py-3.5 rounded-full transition-colors duration-300 mt-2"
      >
        Publicar reseña
      </button>
    </motion.form>
  );
}