/*
  # Create Kalorie table with fruits data

  1. New Tables
    - `kalorie`
      - `id` (uuid, primary key)
      - `produkty` (text, product name)
      - `kalorie` (text, calorie values as string)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `kalorie` table
    - Add policy for authenticated users to read all products
    - Add policy for authenticated users to manage products

  3. Sample Data
    - Insert 10 fruits with their calorie values as strings
*/

CREATE TABLE IF NOT EXISTS kalorie (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  produkty text NOT NULL,
  kalorie text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE kalorie ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read all products"
  ON kalorie
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can manage products"
  ON kalorie
  FOR ALL
  TO authenticated
  USING (true);

-- Insert 10 fruits with calorie values as strings
INSERT INTO kalorie (produkty, kalorie) VALUES
  ('Jabłko', '52 kcal/100g'),
  ('Banan', '89 kcal/100g'),
  ('Pomarańcza', '47 kcal/100g'),
  ('Gruszka', '57 kcal/100g'),
  ('Truskawka', '32 kcal/100g'),
  ('Winogrona', '62 kcal/100g'),
  ('Kiwi', '61 kcal/100g'),
  ('Ananas', '50 kcal/100g'),
  ('Brzoskwinia', '39 kcal/100g'),
  ('Śliwka', '46 kcal/100g');