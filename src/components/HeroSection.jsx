import { motion } from 'framer-motion';
import { ArrowRight, Heart, MapPinned, UtensilsCrossed } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-harvest-500 via-harvest-600 to-berry-600 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.22),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.16),_transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Heart className="h-4 w-4" />
            Send comfort, even from far away
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Book nourishing meals for the people you love.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            BookMeal helps you choose a delicious dish, schedule delivery, and make sure your relatives receive a warm meal right on time.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#booking-form" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-bold text-harvest-700 transition hover:-translate-y-0.5 hover:bg-harvest-50">
              Start a booking
              <ArrowRight className="h-5 w-5" />
            </a>
            <div className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white/95">
              <MapPinned className="h-5 w-5" />
              Delivery-ready in major cities
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-[2rem] bg-white/12 p-5 backdrop-blur-md"
        >
          <div className="rounded-[1.75rem] bg-white p-5 text-olive-900 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-harvest-600">How it works</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">A caring meal journey</h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-harvest-100 text-harvest-700">
                <UtensilsCrossed className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                ['1', 'Pick a meal', 'Choose from hearty soups, family trays, and wellness-focused dishes.'],
                ['2', 'Add recipient details', 'Tell us who should receive it, where they live, and when it should arrive.'],
                ['3', 'Track your bookings', 'See every scheduled meal in one place and keep your family cared for.'],
              ].map(([step, title, text]) => (
                <div key={step} className="flex gap-4 rounded-3xl bg-harvest-50 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-harvest-600 text-lg font-bold text-white">{step}</div>
                  <div>
                    <h3 className="text-lg font-bold text-olive-900">{title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-olive-700">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
