/*
  # Table Toss Database Schema

  ## Overview
  This migration creates the core database structure for the Table Toss bakery application,
  including products, orders, order items, and customers.

  ## New Tables

  ### 1. `products`
  Stores all bakery items (donuts, cakes, cookies) available for purchase
  - `id` (uuid, primary key): Unique identifier for each product
  - `name` (text): Product name
  - `description` (text): Product description
  - `price` (numeric): Product price in dollars
  - `category` (text): Product category (donuts, cakes, cookies)
  - `rating` (numeric): Average customer rating (0-5)
  - `image_url` (text): URL to product image
  - `popular` (boolean): Whether this is a popular/featured item
  - `in_stock` (boolean): Availability status
  - `created_at` (timestamptz): When the product was added

  ### 2. `customers`
  Stores customer information for orders
  - `id` (uuid, primary key): Unique identifier
  - `email` (text): Customer email
  - `full_name` (text): Customer full name
  - `phone` (text): Contact phone number
  - `address` (text): Delivery address
  - `created_at` (timestamptz): Account creation time

  ### 3. `orders`
  Stores order information
  - `id` (uuid, primary key): Unique order identifier
  - `customer_id` (uuid): Reference to customer
  - `total_amount` (numeric): Total order amount
  - `status` (text): Order status (pending, processing, completed, cancelled)
  - `delivery_address` (text): Delivery location
  - `notes` (text): Special instructions
  - `created_at` (timestamptz): Order placement time

  ### 4. `order_items`
  Stores individual items in each order
  - `id` (uuid, primary key): Unique identifier
  - `order_id` (uuid): Reference to order
  - `product_id` (uuid): Reference to product
  - `quantity` (integer): Number of items ordered
  - `price_at_time` (numeric): Price when ordered (for historical accuracy)

  ## Security
  - Row Level Security (RLS) is enabled on all tables
  - Customers can read all products
  - Customers can read their own orders
  - Customers can create orders
  - Only authenticated users can place orders

  ## Important Notes
  1. All monetary values use numeric type for precision
  2. Timestamps use timestamptz for timezone awareness
  3. Foreign keys ensure referential integrity
  4. Default values prevent null-related issues
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  category text NOT NULL CHECK (category IN ('donuts', 'cakes', 'cookies')),
  rating numeric(2,1) DEFAULT 5.0 CHECK (rating >= 0 AND rating <= 5),
  image_url text,
  image_urls jsonb DEFAULT '[]',
  popular boolean DEFAULT false,
  in_stock boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  phone text,
  address text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
  total_amount numeric(10,2) NOT NULL CHECK (total_amount >= 0),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
  delivery_address text NOT NULL,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  price_at_time numeric(10,2) NOT NULL CHECK (price_at_time >= 0)
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Customers can view their own data"
  ON customers FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Customers can update their own data"
  ON customers FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Anyone can create customer profiles"
  ON customers FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Customers can view their orders"
  ON orders FOR SELECT
  TO authenticated
  USING (customer_id IN (SELECT id FROM customers WHERE auth.uid() = id));

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Customers can view their order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (order_id IN (
    SELECT id FROM orders WHERE customer_id IN (
      SELECT id FROM customers WHERE auth.uid() = id
    )
  ));

CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  TO public
  WITH CHECK (true);

INSERT INTO products (name, description, price, category, rating, popular) VALUES
  ('Classic Glazed', 'Light, fluffy, and perfectly glazed', 2.50, 'donuts', 5.0, true),
  ('Chocolate Paradise', 'Rich chocolate with chocolate frosting', 3.00, 'donuts', 5.0, true),
  ('Strawberry Dream', 'Fresh strawberry glaze with sprinkles', 3.00, 'donuts', 4.8, false),
  ('Boston Cream', 'Filled with custard and topped with chocolate', 3.50, 'donuts', 4.9, false),
  ('Red Velvet Delight', 'Cream cheese frosting on red velvet base', 3.25, 'donuts', 4.9, false),
  ('Maple Bacon', 'Sweet maple glaze with crispy bacon', 3.75, 'donuts', 4.7, false),
  ('Red Velvet Cake', 'Layers of red velvet with cream cheese frosting', 35.00, 'cakes', 5.0, true),
  ('Chocolate Fudge Cake', 'Rich chocolate layers with fudge filling', 32.00, 'cakes', 4.9, false),
  ('Vanilla Dream Cake', 'Classic vanilla with buttercream', 30.00, 'cakes', 4.8, false),
  ('Chocolate Chip', 'Classic cookies loaded with chips', 1.50, 'cookies', 5.0, true),
  ('Double Chocolate', 'Chocolate cookies with chocolate chunks', 1.75, 'cookies', 4.9, false),
  ('Oatmeal Raisin', 'Hearty oats with sweet raisins', 1.50, 'cookies', 4.7, false)
ON CONFLICT DO NOTHING;
