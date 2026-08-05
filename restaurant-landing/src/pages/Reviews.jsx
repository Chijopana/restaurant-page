import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaStar, FaChevronDown } from "react-icons/fa";
import ReviewForm from "../components/ReviewForm";
import ReviewCard from "../components/ReviewCard";

// Mock data — en producción vendría de una BD
const mockReviews = [
  {
    id: 1,
    name: "María García",
    rating: 5,
    comment:
      "Increíble experiencia culinaria. La pasta estaba perfecta y el ambiente muy acogedor. Definitivamente volveré pronto. Recomendado 100%.",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 2,
    name: "Carlos López",
    rating: 4,
    comment:
      "Muy buena calidad de ingredientes y presentación. El servicio fue rápido y atento. Solo faltó un poco más de variedad en postres.",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: 3,
    name: "Ana Martínez",
    rating: 5,
    comment:
      "La pizza Margherita fue espectacular. Los ingredientes son frescos y el toque italiano auténtico. Precio justo. Perfecto para una cena especial.",
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    id: 4,
    name: "Juan Rodríguez",
    rating: 3,
    comment:
      "Buena comida pero la espera fue un poco larga a pesar de tener reserva. El risotto podría mejorar en punto de cocción.",
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  },
  {
    id: 5,
    name: "Sofia Mendez",
    rating: 5,
    comment:
      "¡Excelente! La experiencia fue de 5 estrellas. Desde la entrada hasta el postre, todo fue delicioso. El tiramisu fue lo mejor.",
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
  },
  {
    id: 6,
    name: "Pedro Sánchez",
    rating: 4,
    comment:
      "Restaurante acogedor con muy buena comida italiana. Ambiente familiar y música de fondo perfecta. Volvería sin dudarlo.",
    date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
  },
];

export default function Reviews() {
  const [reviews, setReviews] = useState(mockReviews);
  const [filterRating, setFilterRating] = useState("Todos");
  const [sortBy, setSortBy] = useState("reciente");
  const [showForm, setShowForm] = useState(false);

  // Filtrar y ordenar reviews
  const filteredReviews = useMemo(() => {
    let filtered =
      filterRating === "Todos"
        ? reviews
        : reviews.filter((r) => r.rating === parseInt(filterRating));

    // Ordenar
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "reciente":
          return b.date - a.date;
        case "antiguo":
          return a.date - b.date;
        case "mejor":
          return b.rating - a.rating;
        case "peor":
          return a.rating - b.rating;
        default:
          return 0;
      }
    });

    return sorted;
  }, [reviews, filterRating, sortBy]);

  // Calcular promedio de rating
  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  // Distribuición de ratings
  const ratingDistribution = useMemo(() => {
    return [5, 4, 3, 2, 1].map((rating) => {
      const count = reviews.filter((r) => r.rating === rating).length;
      return { rating, count, percentage: (count / reviews.length) * 100 };
    });
  }, [reviews]);

  const handleReviewSubmit = (data) => {
    const newReview = {
      id: Math.max(...reviews.map((r) => r.id), 0) + 1,
      ...data,
      date: new Date(),
      rating: parseInt(data.rating),
    };
    setReviews([newReview, ...reviews]);
    setShowForm(false);
  };

  return (
    <section className="py-20 px-6 bg-[#f8f1e3] min-h-screen">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-16">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="uppercase tracking-[0.3em] text-[#a3341f] text-xs font-medium mb-3">
            Opiniones
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-[#1c1410] mb-6">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-[#1c1410]/70 text-lg max-w-2xl mx-auto">
            Conoce las experiencias de quienes han visitado MiRestaurante
          </p>
        </motion.div>

        {/* Rating Overview */}
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-8 border border-[#1c1410]/8 mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Average Rating */}
            <div className="flex flex-col items-center justify-center">
              <div className="text-5xl font-display font-medium text-[#1c1410] mb-2">
                {averageRating}
              </div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={16}
                    className={
                      i < Math.round(averageRating)
                        ? "text-[#a3341f]"
                        : "text-[#1c1410]/15"
                    }
                  />
                ))}
              </div>
              <p className="text-[#1c1410]/60 text-sm">
                {reviews.length} reseñas
              </p>
            </div>

            {/* Rating Distribution */}
            <div className="md:col-span-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-medium text-[#1c1410] w-12">
                    {rating} ⭐
                  </span>
                  <div className="flex-1 h-2 bg-[#1c1410]/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#a3341f]"
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                    />
                  </div>
                  <span className="text-xs text-[#1c1410]/50 w-8 text-right">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div
            className="lg:sticky lg:top-24 h-fit"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-[#1c1410]/8">
              <h3 className="font-display text-xl font-medium text-[#1c1410] mb-5">
                Deja tu opinión
              </h3>
              {!showForm ? (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full bg-[#a3341f] hover:bg-[#8a2b1a] text-[#f8f1e3] font-medium py-3 rounded-full transition-colors duration-300"
                >
                  Escribir reseña
                </button>
              ) : (
                <ReviewForm onSubmit={handleReviewSubmit} />
              )}
            </div>
          </motion.div>

          {/* Reviews List */}
          <div className="lg:col-span-2">
            {/* Filters & Sort */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              {/* Filter by Rating */}
              <div className="flex-1 relative">
                <select
                  value={filterRating}
                  onChange={(e) => setFilterRating(e.target.value)}
                  className="w-full appearance-none bg-white border border-[#1c1410]/15 rounded-lg px-4 py-2.5 text-sm font-medium text-[#1c1410] cursor-pointer hover:border-[#a3341f] transition-colors pr-9"
                >
                  <option value="Todos">Todas las calificaciones</option>
                  <option value="5">⭐ 5 estrellas</option>
                  <option value="4">⭐ 4 estrellas</option>
                  <option value="3">⭐ 3 estrellas</option>
                  <option value="2">⭐ 2 estrellas</option>
                  <option value="1">⭐ 1 estrella</option>
                </select>
                <FaChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1c1410]/40 pointer-events-none" size={12} />
              </div>

              {/* Sort */}
              <div className="flex-1 relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none bg-white border border-[#1c1410]/15 rounded-lg px-4 py-2.5 text-sm font-medium text-[#1c1410] cursor-pointer hover:border-[#a3341f] transition-colors pr-9"
                >
                  <option value="reciente">Más reciente</option>
                  <option value="antiguo">Más antiguo</option>
                  <option value="mejor">Mejor calificadas</option>
                  <option value="peor">Menor calificación</option>
                </select>
                <FaChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1c1410]/40 pointer-events-none" size={12} />
              </div>
            </div>

            {/* Reviews Grid */}
            {filteredReviews.length > 0 ? (
              <motion.div
                layout
                className="flex flex-col gap-4"
              >
                {filteredReviews.map((review, index) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="text-center py-12 bg-white rounded-2xl border border-[#1c1410]/8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-[#1c1410]/60 text-sm">
                  No hay reseñas con esa calificación.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}