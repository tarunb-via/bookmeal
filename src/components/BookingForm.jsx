import { LoaderCircle, Send } from 'lucide-react';

export default function BookingForm({ form, meals, onChange, onSubmit, submitting }) {
  return (
    <form id="booking-form" onSubmit={onSubmit} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-harvest-100">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-harvest-600">Recipient details</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-olive-900">Schedule a meal delivery</h3>
      </div>

      <div className="grid gap-4">
        <label className="grid gap-2 text-base font-medium text-olive-800">
          Relative's name
          <input
            required
            value={form.recipientName}
            onChange={(event) => onChange('recipientName', event.target.value)}
            className="min-h-[48px] rounded-2xl border border-harvest-100 bg-harvest-50 px-4 text-base outline-none transition focus:border-harvest-400 focus:bg-white"
            placeholder="Aunt Maria"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-base font-medium text-olive-800">
            Relationship
            <input
              required
              value={form.relation}
              onChange={(event) => onChange('relation', event.target.value)}
              className="min-h-[48px] rounded-2xl border border-harvest-100 bg-harvest-50 px-4 text-base outline-none transition focus:border-harvest-400 focus:bg-white"
              placeholder="Grandmother"
            />
          </label>

          <label className="grid gap-2 text-base font-medium text-olive-800">
            City
            <input
              required
              value={form.city}
              onChange={(event) => onChange('city', event.target.value)}
              className="min-h-[48px] rounded-2xl border border-harvest-100 bg-harvest-50 px-4 text-base outline-none transition focus:border-harvest-400 focus:bg-white"
              placeholder="Chicago"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-base font-medium text-olive-800">
            Delivery date
            <input
              required
              type="date"
              value={form.deliveryDate}
              onChange={(event) => onChange('deliveryDate', event.target.value)}
              className="min-h-[48px] rounded-2xl border border-harvest-100 bg-harvest-50 px-4 text-base outline-none transition focus:border-harvest-400 focus:bg-white"
            />
          </label>

          <label className="grid gap-2 text-base font-medium text-olive-800">
            Meal selection
            <select
              required
              value={form.mealId}
              onChange={(event) => onChange('mealId', event.target.value)}
              className="min-h-[48px] rounded-2xl border border-harvest-100 bg-harvest-50 px-4 text-base outline-none transition focus:border-harvest-400 focus:bg-white"
            >
              <option value="">Choose a meal</option>
              {meals.map((meal) => (
                <option key={meal.id} value={meal.id}>
                  {meal.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="grid gap-2 text-base font-medium text-olive-800">
          Personal note
          <textarea
            rows="4"
            value={form.note}
            onChange={(event) => onChange('note', event.target.value)}
            className="rounded-2xl border border-harvest-100 bg-harvest-50 px-4 py-3 text-base outline-none transition focus:border-harvest-400 focus:bg-white"
            placeholder="Please include extra soup crackers and a kind note."
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-harvest-600 px-6 py-3 text-base font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        {submitting ? 'Booking meal...' : 'Book this meal'}
      </button>
    </form>
  );
}
