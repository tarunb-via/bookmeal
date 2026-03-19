import { motion } from 'framer-motion';
import { Calendar, MapPin, MessageSquareHeart, Soup } from 'lucide-react';
import { format } from 'date-fns';

export default function BookingList({ bookings }) {
  if (!bookings.length) {
    return (
      <div className="rounded-[2rem] bg-white p-8 text-center shadow-sm ring-1 ring-harvest-100">
        <Soup className="mx-auto h-10 w-10 text-harvest-500" />
        <h3 className="mt-4 text-2xl font-bold text-olive-900">No bookings yet</h3>
        <p className="mt-2 text-base text-olive-700">Your scheduled meals will appear here once you book the first delivery.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {bookings.map((booking, index) => (
        <motion.article
          key={booking.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: index * 0.05 }}
          className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-harvest-100"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-berry-600">{booking.relation}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-olive-900">{booking.recipientName}</h3>
              <p className="mt-2 text-base text-olive-700">Receiving <span className="font-semibold text-olive-900">{booking.meal.name}</span></p>
            </div>
            <div className="rounded-2xl bg-harvest-50 px-4 py-3 text-right">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-harvest-600">Booked on</p>
              <p className="mt-1 text-base font-semibold text-olive-900">{format(new Date(booking.createdAt), 'MMM d, yyyy')}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 text-base text-olive-700 md:grid-cols-3">
            <div className="rounded-2xl bg-harvest-50 p-4">
              <Calendar className="mb-2 h-5 w-5 text-harvest-600" />
              <p className="font-semibold text-olive-900">Delivery date</p>
              <p>{format(new Date(booking.deliveryDate), 'EEEE, MMM d')}</p>
            </div>
            <div className="rounded-2xl bg-harvest-50 p-4">
              <MapPin className="mb-2 h-5 w-5 text-harvest-600" />
              <p className="font-semibold text-olive-900">Destination</p>
              <p>{booking.city}</p>
            </div>
            <div className="rounded-2xl bg-harvest-50 p-4">
              <MessageSquareHeart className="mb-2 h-5 w-5 text-harvest-600" />
              <p className="font-semibold text-olive-900">Note</p>
              <p>{booking.note || 'No special note added.'}</p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
