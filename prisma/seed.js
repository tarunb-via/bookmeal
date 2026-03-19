import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const meals = [
  {
    name: 'Sunday Comfort Tray',
    category: 'Family Favorite',
    description: 'Roasted chicken, garlic mashed potatoes, buttered green beans, and warm dinner rolls.',
    price: 28.5,
    deliveryWindow: '12pm - 2pm',
    region: 'Midwest & Northeast',
  },
  {
    name: 'Healing Soup Basket',
    category: 'Wellness',
    description: 'Chicken noodle soup, herb broth, fruit cup, and soft bread for a gentle, nourishing meal.',
    price: 19.99,
    deliveryWindow: '11am - 1pm',
    region: 'Nationwide',
  },
  {
    name: 'Garden Harvest Bowl',
    category: 'Vegetarian',
    description: 'Quinoa, roasted vegetables, lemon tahini dressing, and a citrus salad.',
    price: 17.75,
    deliveryWindow: '1pm - 4pm',
    region: 'West Coast & South',
  },
  {
    name: 'Grandma Pasta Night',
    category: 'Italian Classic',
    description: 'Baked penne with marinara, turkey meatballs, parmesan vegetables, and tiramisu bites.',
    price: 24.25,
    deliveryWindow: '4pm - 7pm',
    region: 'East Coast',
  },
  {
    name: 'Protein Power Plate',
    category: 'Balanced',
    description: 'Grilled salmon, brown rice pilaf, steamed broccoli, and a yogurt parfait.',
    price: 26.0,
    deliveryWindow: '5pm - 8pm',
    region: 'Major metro areas',
  },
  {
    name: 'Breakfast Care Package',
    category: 'Morning Delivery',
    description: 'Spinach egg muffins, berry oatmeal, banana bread, and fresh orange juice.',
    price: 16.5,
    deliveryWindow: '7am - 10am',
    region: 'Nationwide',
  },
];

const bookings = [
  {
    recipientName: 'Evelyn Carter',
    relation: 'Grandmother',
    city: 'Cleveland',
    deliveryDate: new Date('2026-03-24T12:00:00.000Z'),
    note: 'Please ring the side doorbell.',
    mealName: 'Healing Soup Basket',
  },
  {
    recipientName: 'Marcus Hill',
    relation: 'Brother',
    city: 'Atlanta',
    deliveryDate: new Date('2026-03-26T17:00:00.000Z'),
    note: 'Extra utensils for the kids.',
    mealName: 'Sunday Comfort Tray',
  },
];

async function main() {
  await prisma.booking.deleteMany();
  await prisma.meal.deleteMany();

  await prisma.meal.createMany({ data: meals });

  const storedMeals = await prisma.meal.findMany();

  for (const booking of bookings) {
    const meal = storedMeals.find((item) => item.name === booking.mealName);
    if (!meal) continue;

    await prisma.booking.create({
      data: {
        recipientName: booking.recipientName,
        relation: booking.relation,
        city: booking.city,
        deliveryDate: booking.deliveryDate,
        note: booking.note,
        mealId: meal.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
