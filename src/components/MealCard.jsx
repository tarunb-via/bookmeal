import { motion } from 'framer-motion';
import { Check, Clock4, Leaf, MapPin } from 'lucide-react';
import clsx from 'clsx';

export default function MealCard({ meal, selected, onSelect, index }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      onClick={onSelect}
      className={clsx(
        'min-h-[44px] rounded-[2rem] p-5 text-left transition-all duration-200',
        selected
          ? 'bg-olive-900 text-white shadow-glow'
          : 'bg-white text-olive-900 shadow-sm ring-1 ring-harvest-100 hover:-translate-y-1 hover:shadow-md'
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={clsx('text-sm font-semibold uppercase tracking-[0.2em]', selected ? 'text-harvest-200' : 'text-harvest-600')}>
            {meal.category}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">{meal.name}</h3>
        </div>
        <div className={clsx('flex h-11 w-11 items-center justify-center rounded-2xl', selected ? 'bg-white/15' : 'bg-harvest-100 text-harvest-700')}>
          {selected ? <Check className="h-5 w-5" /> : <Leaf className="h-5 w-5" />}
        </div>
      </div>
      <p className={clsx('mt-3 text-base leading-relaxed', selected ? 'text-white/85' : 'text-olive-700')}>{meal.description}</p>
      <div className={clsx('mt-5 grid gap-3 text-sm sm:grid-cols-3', selected ? 'text-white/90' : 'text-olive-700')}>
        <div className={clsx('rounded-2xl p-3', selected ? 'bg-white/10' : 'bg-harvest-50')}>
          <p className="font-semibold">${meal.price.toFixed(2)}</p>
          <p>Per delivery</p>
        </div>
        <div className={clsx('rounded-2xl p-3', selected ? 'bg-white/10' : 'bg-harvest-50')}>
          <Clock4 className="mb-1 h-4 w-4" />
          <p>{meal.deliveryWindow}</p>
        </div>
        <div className={clsx('rounded-2xl p-3', selected ? 'bg-white/10' : 'bg-harvest-50')}>
          <MapPin className="mb-1 h-4 w-4" />
          <p>{meal.region}</p>
        </div>
      </div>
    </motion.button>
  );
}
