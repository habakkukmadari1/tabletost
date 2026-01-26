import { createClient } from '@supabase/supabase-js';

// NOTE: this script uses the same URL/key as src/supabaseClient.ts in the repo.
// Adjust env vars or the constants below if you want to use different credentials.
const supabaseUrl = 'https://irgfozgrjmglrugtzweu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyZ2Zvemdyam1nbHJ1Z3R6d2V1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MDM2NzksImV4cCI6MjA3OTI3OTY3OX0.RW7Rn07VjAEm-WJi4lU6cRK4WDpw8hJTkQj1uKO6xt0';

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  try {
    const { count, error: countErr } = await supabase.from('products').select('id', { count: 'exact', head: true });
    if (countErr) {
      console.error('Count error:', countErr.message || countErr);
    }

    if (count && count > 0) {
      console.log('Products table already has rows, skipping seed. Count =', count);
      return;
    }

    console.log('Seeding default products...');

    const { error } = await supabase.from('products').insert([
      { name: 'Classic Glazed', description: 'Light, fluffy, and perfectly glazed', price: 2.5, category: 'donuts', rating: 5.0, popular: true },
      { name: 'Chocolate Paradise', description: 'Rich chocolate with chocolate frosting', price: 3.0, category: 'donuts', rating: 5.0, popular: true },
      { name: 'Strawberry Dream', description: 'Fresh strawberry glaze with sprinkles', price: 3.0, category: 'donuts', rating: 4.8 },
      { name: 'Boston Cream', description: 'Filled with custard and topped with chocolate', price: 3.5, category: 'donuts', rating: 4.9 },
      { name: 'Red Velvet Delight', description: 'Cream cheese frosting on red velvet base', price: 3.25, category: 'donuts', rating: 4.9 },
      { name: 'Maple Bacon', description: 'Sweet maple glaze with crispy bacon', price: 3.75, category: 'donuts', rating: 4.7 },
      { name: 'Red Velvet Cake', description: 'Layers of red velvet with cream cheese frosting', price: 35.0, category: 'cakes', rating: 5.0, popular: true },
      { name: 'Chocolate Fudge Cake', description: 'Rich chocolate layers with fudge filling', price: 32.0, category: 'cakes', rating: 4.9 },
      { name: 'Vanilla Dream Cake', description: 'Classic vanilla with buttercream', price: 30.0, category: 'cakes', rating: 4.8 },
      { name: 'Chocolate Chip', description: 'Classic cookies loaded with chips', price: 1.5, category: 'cookies', rating: 5.0, popular: true },
      { name: 'Double Chocolate', description: 'Chocolate cookies with chocolate chunks', price: 1.75, category: 'cookies', rating: 4.9 },
      { name: 'Oatmeal Raisin', description: 'Hearty oats with sweet raisins', price: 1.5, category: 'cookies', rating: 4.7 }
    ]);

    if (error) {
      console.error('Insert error:', error.message || error);
      return;
    }

    console.log('Seeding complete.');
  } catch (err) {
    console.error('Seed failed', err);
  }
}

seed();
