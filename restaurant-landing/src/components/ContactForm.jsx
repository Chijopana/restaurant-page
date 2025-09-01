import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

const schema = yup.object().shape({
  name: yup.string().required("Nombre obligatorio"),
  email: yup.string().email("Email inválido").required("Email obligatorio"),
  message: yup.string().required("Mensaje obligatorio"),
});

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = data => {
    console.log(data);
    alert("¡Mensaje enviado! Gracias.");
    reset();
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 max-w-lg mx-auto p-8 bg-gradient-to-br from-orange-100 to-yellow-50 rounded-2xl shadow-2xl border border-orange-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <input
        {...register("name")}
        placeholder="Nombre"
        className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400"
      />
      <p className="text-red-600 text-sm">{errors.name?.message}</p>

      <input
        {...register("email")}
        type="email"
        placeholder="Email"
        className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400"
      />
      <p className="text-red-600 text-sm">{errors.email?.message}</p>

      <textarea
        {...register("message")}
        placeholder="Mensaje"
        rows={5}
        className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400 resize-none"
      ></textarea>
      <p className="text-red-600 text-sm">{errors.message?.message}</p>

      <button
        type="submit"
        className="bg-red-500 text-white font-semibold py-3 rounded-xl hover:bg-red-600 hover:scale-105 transition transform duration-300 shadow-md"
      >
        Enviar
      </button>

      {isSubmitSuccessful && (
        <motion.p
          className="text-green-600 font-medium text-center mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          ¡Mensaje enviado con éxito!
        </motion.p>
      )}
    </motion.form>
  );
}
