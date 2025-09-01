import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";

const schema = yup.object().shape({
  name: yup.string().required("Nombre es obligatorio"),
  email: yup.string().email("Email inválido").required("Email es obligatorio"),
  phone: yup.string().required("Teléfono es obligatorio"),
  date: yup.date().required("Fecha es obligatoria"),
  time: yup.string().required("Hora es obligatoria"),
  guests: yup.number().min(1, "Debe haber al menos 1 persona").required("Número de personas obligatorio"),
});

export default function ReservationForm() {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = data => {
    console.log(data);
    alert("¡Reserva enviada! Gracias.");
    reset();
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 max-w-lg mx-auto p-8 bg-gradient-to-br from-yellow-50 to-orange-100 rounded-3xl shadow-2xl border border-orange-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <input {...register("name")} placeholder="Nombre" className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400" />
      <p className="text-red-600 text-sm">{errors.name?.message}</p>

      <input {...register("email")} type="email" placeholder="Email" className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400" />
      <p className="text-red-600 text-sm">{errors.email?.message}</p>

      <input {...register("phone")} placeholder="Teléfono" className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400" />
      <p className="text-red-600 text-sm">{errors.phone?.message}</p>

      <input {...register("date")} type="date" className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300" />
      <p className="text-red-600 text-sm">{errors.date?.message}</p>

      <input {...register("time")} type="time" className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300" />
      <p className="text-red-600 text-sm">{errors.time?.message}</p>

      <input {...register("guests")} type="number" placeholder="Número de personas" className="border-2 border-orange-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 rounded-xl p-3 transition-all duration-300 placeholder:text-gray-400" />
      <p className="text-red-600 text-sm">{errors.guests?.message}</p>

      <button
        type="submit"
        className="bg-red-500 text-white font-bold py-3 rounded-full shadow-lg hover:bg-red-600 hover:scale-105 transition transform duration-300"
      >
        Reservar
      </button>

      {isSubmitSuccessful && (
        <motion.p
          className="text-green-600 font-medium text-center mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          ¡Reserva enviada con éxito!
        </motion.p>
      )}
    </motion.form>
  );
}
