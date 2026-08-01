import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const schema = yup.object().shape({
  name: yup.string().required("Nombre obligatorio"),
  email: yup.string().email("Email inválido").required("Email obligatorio"),
  message: yup.string().required("Mensaje obligatorio").max(500, "Máximo 500 caracteres"),
});

const inputClass =
  "w-full border border-[#1c1410]/15 focus:border-[#a3341f] focus:ring-2 focus:ring-[#a3341f]/15 rounded-xl px-4 py-3 text-[#1c1410] transition-all duration-200 placeholder:text-[#1c1410]/35 outline-none bg-[#f8f1e3]";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const message = watch("message") || "";

  const onSubmit = (data) => {
    console.log(data);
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
          ¡Mensaje enviado!
        </h3>
        <p className="text-[#1c1410]/60 text-sm mb-6 max-w-xs">
          Te responderemos lo antes posible.
        </p>
        <button
          onClick={() => reset()}
          className="text-sm font-medium text-[#a3341f] hover:underline"
        >
          Enviar otro mensaje
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div>
        <input {...register("name")} placeholder="Nombre" className={inputClass} />
        {errors.name && <p className="text-[#a3341f] text-xs mt-1.5">{errors.name.message}</p>}
      </div>

      <div>
        <input {...register("email")} type="email" placeholder="Email" className={inputClass} />
        {errors.email && <p className="text-[#a3341f] text-xs mt-1.5">{errors.email.message}</p>}
      </div>

      <div>
        <textarea
          {...register("message")}
          placeholder="Mensaje"
          rows={5}
          maxLength={500}
          className={`${inputClass} resize-none`}
        />
        <div className="flex justify-between items-center mt-1.5">
          <span className="text-[#a3341f] text-xs">{errors.message?.message}</span>
          <span className="text-[#1c1410]/35 text-xs">{message.length}/500</span>
        </div>
      </div>

      <button
        type="submit"
        className="bg-[#a3341f] hover:bg-[#8a2b1a] text-[#f8f1e3] font-medium py-3.5 rounded-full transition-colors duration-300 mt-2"
      >
        Enviar
      </button>
    </motion.form>
  );
}