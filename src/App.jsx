import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CalendarDays, CheckCircle2, Clock3, Gift, HeartHandshake, LoaderCircle, MapPin, RefreshCcw, Soup, Users } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';
import HeroSection from './components/HeroSection';
import MealCard from './components/MealCard';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';

const emptyForm = {
  recipientName: '',
  relation: '',
  city: '',
  deliveryDate: '',
  mealId: '',
  note: '',
};

export default function App() {
  const [meals, setMeals] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [selectedMealId, setSelectedMealId] = useState('');

  const selectedMeal = useMemo(
    () => meals.find((meal) => String(meal.id) === String(selectedMealId || form.mealId)),
    [meals, selectedMealId, form.mealId]
  );

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [mealsResponse, bookingsResponse] = await Promise.all([
        axios.get('/api/meals'),
        axios.get('/api/bookings'),
      ]);
      setMeals(mealsResponse.data);
      setBookings(bookingsResponse.data);
      if (mealsResponse.data[0] && !selectedMealId) {
        setSelectedMealId(String(mealsResponse.data[0].id));
        setForm((current) => ({ ...current, mealId: String(mealsResponse.data[0].id) }));
      }
    } catch (err) {
      setError('We could not load meals right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSelectMeal = (mealId) => {
    setSelectedMealId(String(mealId));
    setForm((current) => ({ ...current, mealId: String(mealId) }));
  };

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSubmitting(true);
      setError('');
      const response = await axios.post('/api/bookings', {
        ...form,
        mealId: Number(form.mealId || selectedMealId),
      });
      setBookings((current) => [response.data, ...current]);
      setForm({ ...emptyForm, mealId: String(form.mealId || selectedMealId) });
    } catch (err) {
      setError(err.response?.data?.error || 'Your meal booking could not be completed.');
    } finally {
      setSubmitting(false);
    }
  };

  const stats = [
    { label: 'Curated family meals', value: meals.length || '6+', icon: Soup },
    { label: 'Deliveries scheduled', value: bookings.length || '0', icon: CalendarDays },
    { label: 'Cities covered', value: '18', icon: MapPin },
  ];

  return (
    <main className="min-h-screen text-olive-900">
      <HeroSection />

      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-4 sm:grid-cols-3"
        >
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-3xl bg-white/90 p-5 shadow-sm ring-1 ring-harvest-100">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-harvest-100 text-harvest-700">
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-3xl font-extrabold tracking-tight text-olive-900">{value}</p>
              <p className="mt-1 text-base text-olive-700">{label}</p>
            </div>
          ))}
        </motion.div>

        {error && (
          <div className="flex items-start gap-3 rounded-3xl border border-berry-200 bg-berry-50 p-4 text-base text-berry-800">
            <RefreshCcw className="mt-0.5 h-5 w-5" />
            <div>
              <p className="font-semibold">Something needs attention</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-[280px] items-center justify-center rounded-[2rem] bg-white/80 shadow-sm ring-1 ring-harvest-100">
            <div className="flex items-center gap-3 text-lg font-medium text-harvest-700">
              <LoaderCircle className="h-6 w-6 animate-spin" />
              Preparing your meal gifting dashboard...
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <section className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-harvest-600">Choose a meal</p>
                  <h2 className="text-3xl font-bold tracking-tight text-olive-900">Comforting dishes your relatives will love</h2>
                </div>
                <button
                  type="button"
                  onClick={loadData}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 py-2 text-base font-semibold text-olive-800 shadow-sm ring-1 ring-harvest-100 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Refresh
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {meals.map((meal, index) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    index={index}
                    selected={String(meal.id) === String(selectedMealId || form.mealId)}
                    onSelect={() => handleSelectMeal(meal.id)}
                  />
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="rounded-[2rem] bg-gradient-to-br from-olive-900 via-olive-800 to-olive-700 p-6 text-white shadow-glow">
                <div className="flex items-center gap-3 text-harvest-200">
                  <HeartHandshake className="h-6 w-6" />
                  <span className="text-sm font-semibold uppercase tracking-[0.2em]">Booking summary</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight">{selectedMeal ? selectedMeal.name : 'Pick a meal to begin'}</h3>
                <p className="mt-2 text-base leading-relaxed text-olive-100">
                  {selectedMeal ? selectedMeal.description : 'Select a meal card and fill in the delivery details for your loved one.'}
                </p>
                {selectedMeal && (
                  <div className="mt-5 grid gap-3 text-sm text-olive-50 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-olive-200">Price</p>
                      <p className="mt-1 text-xl font-bold">${selectedMeal.price.toFixed(2)}</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-olive-200">Delivery window</p>
                      <p className="mt-1 text-xl font-bold">{selectedMeal.deliveryWindow}</p>
                    </div>
                  </div>
                )}
              </div>

              <BookingForm
                form={form}
                meals={meals}
                onChange={handleChange}
                onSubmit={handleSubmit}
                submitting={submitting}
              />
            </section>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-berry-100 text-berry-700">
            <Gift className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-berry-600">Recent bookings</p>
            <h2 className="text-3xl font-bold tracking-tight text-olive-900">Meals already scheduled for family members</h2>
          </div>
        </div>

        <BookingList bookings={bookings} />

        <div className="mt-8 grid gap-4 rounded-[2rem] bg-harvest-50 p-6 md:grid-cols-3">
          {[
            { icon: Users, title: 'Family-first planning', text: 'Book meals for parents, siblings, grandparents, or friends in just a few taps.' },
            { icon: Clock3, title: 'Flexible delivery slots', text: 'Choose a date that fits their routine and add a note for the kitchen team.' },
            { icon: CheckCircle2, title: 'Thoughtful updates', text: 'Keep track of every meal you have already arranged from one warm dashboard.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-harvest-100">
              <Icon className="h-8 w-8 text-harvest-600" />
              <h3 className="mt-4 text-xl font-bold text-olive-900">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-olive-700">{text}</p>
            </div>
          ))}
        </div>

        <footer className="mt-10 pb-6 text-center text-base text-olive-600">
          Built for sharing care through food · {format(new Date(), 'MMMM d, yyyy')}
        </footer>
      </section>
    </main>
  );
}
