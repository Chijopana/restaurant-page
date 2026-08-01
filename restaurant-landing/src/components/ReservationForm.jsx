import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion, AnimatePresence } from "framer-motion";
import { FaMinus, FaPlus, FaCheckCircle } from "react-icons/fa";

const schema = yup.object().shape({
  name: yup.string().required("Nombre es obligatorio"),
  email: yup.string().email("Email inválido").required("Email es obligatorio"),
  phone: yup.string().required("Teléfono es obligatorio"),
  date: yup.date().typeError("Selecciona una fecha").required("Fecha es obligatoria"),
  time: yup.string().required("Hora es obligatoria"),
  guests: yup
    .number()
    .min(1, "Mínimo 1 persona")
    .max(8, "Máximo 8 personas")
    .required("Número de personas obligatorio"),
});

const inputClass =
  "w-full border border-[#1c1410]/15 focus:border-[#a3341f] focus:ring-2 focus:ring-[#a3341f]/15 rounded-xl px-4 py-3 text-[#1c1410] transition-all duration-200 placeholder:text-[#1c1410]/35 outline-none bg-[#f8f1e3]";

export default function ReservationForm() {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { guests: 2 },
  });

  const guests = watch("guests") || 1;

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
          ¡Reserva enviada!
        </h3>
        <p className="text-[#1c1410]/60 text-sm mb-6 max-w-xs">
          Te confirmaremos por email en las próximas horas.
        </p>
        <button
          onClick={() => reset()}
          className="text-sm font-medium text-[#a3341f] hover:underline"
        >
          Hacer otra reserva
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
        <input {...register("phone")} placeholder="Teléfono" className={inputClass} />
        {errors.phone && <p className="text-[#a3341f] text-xs mt-1.5">{errors.phone.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <input {...register("date")} type="date" className={inputClass} />
          {errors.date && <p className="text-[#a3341f] text-xs mt-1.5">{errors.date.message}</p>}
        </div>
        <div>
          <input {...register("time")} type="time" className={inputClass} />
          {errors.time && <p className="text-[#a3341f] text-xs mt-1.5">{errors.time.message}</p>}
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-[0.15em] text-[#1c1410]/50 font-medium mb-2 block">
          Número de personas
        </label>
        <Controller
          name="guests"
          control={control}
          render={() => (
            <div className="flex items-center justify-between border border-[#1c1410]/15 rounded-xl px-4 py-2.5 bg-[#f8f1e3]">
              <button
                type="button"
                onClick={() => setValue("guests", Math.max(1, guests - 1), { shouldValidate: true })}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1c1410]/5 hover:bg-[#1c1410]/10 text-[#1c1410] transition-colors"
              >
                <FaMinus size={11} />
              </button>
              <span className="font-display text-lg text-[#1c1410]">{guests}</span>
              <button
                type="button"
                onClick={() => setValue("guests", Math.min(8, guests + 1), { shouldValidate: true })}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1c1410]/5 hover:bg-[#1c1410]/10 text-[#1c1410] transition-colors"
              >
                <FaPlus size={11} />
              </button>
            </div>
          )}
        />
        {errors.guests && <p className="text-[#a3341f] text-xs mt-1.5">{errors.guests.message}</p>}
      </div>

      <button
        type="submit"
        className="bg-[#a3341f] hover:bg-[#8a2b1a] text-[#f8f1e3] font-medium py-3.5 rounded-full transition-colors duration-300 mt-2"
      >
        Reservar
      </button>
    </motion.form>
  );
}