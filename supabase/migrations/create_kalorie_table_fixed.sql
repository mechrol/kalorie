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

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'kalorie' AND policyname = 'Users can read all products'
  ) THEN
    CREATE POLICY "Users can read all products"
      ON kalorie
      FOR SELECT
      TO authenticated
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'kalorie' AND policyname = 'Users can manage products'
  ) THEN
    CREATE POLICY "Users can manage products"
      ON kalorie
      FOR ALL
      TO authenticated
      USING (true);
  END IF;
END $$;

-- Insert 10 fruits with calorie values as strings (only if table is empty)
INSERT INTO kalorie (produkty, kalorie) 
SELECT * FROM (VALUES
  ('Jabłko', '52 kcal/100g'),
  ('Banan', '89 kcal/100g'),
  ('Pomarańcza', '47 kcal/100g'),
  ('Gruszka', '57 kcal/100g'),
  ('Truskawka', '32 kcal/100g'),
  ('Winogrona', '62 kcal/100g'),
  ('Kiwi', '61 kcal/100g'),
  ('Ananas', '50 kcal/100g'),
  ('Brzoskwinia', '39 kcal/100g'),
  ('Śliwka', '46 kcal/100g')
) AS v(produkty, kalorie)
WHERE NOT EXISTS (SELECT 1 FROM kalorie LIMIT 1);