import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/meals', async (req, res) => {
  try {
    const meals = await prisma.meal.findMany({ orderBy: { id: 'asc' } });
    res.json(meals);
  } catch (error) {
    console.error('Meals fetch failed:', error.message);
    res.status(500).json({ error: 'Unable to load meals.' });
  }
});

app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: { meal: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(bookings);
  } catch (error) {
    console.error('Bookings fetch failed:', error.message);
    res.status(500).json({ error: 'Unable to load bookings.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  const { recipientName, relation, city, deliveryDate, note, mealId } = req.body;

  if (!recipientName || !relation || !city || !deliveryDate || !mealId) {
    return res.status(400).json({ error: 'Please complete all required booking details.' });
  }

  try {
    const meal = await prisma.meal.findUnique({ where: { id: Number(mealId) } });
    if (!meal) {
      return res.status(404).json({ error: 'Selected meal was not found.' });
    }

    const booking = await prisma.booking.create({
      data: {
        recipientName,
        relation,
        city,
        deliveryDate: new Date(deliveryDate),
        note,
        mealId: meal.id,
      },
      include: { meal: true },
    });

    return res.status(201).json(booking);
  } catch (error) {
    console.error('Booking creation failed:', error.message);
    return res.status(500).json({ error: 'Unable to create booking.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('BookMeal server running');
});
