/*
  # Create Profile table with sample data

  1. New Tables
    - `profile`
      - `id` (uuid, primary key)
      - `imie` (text, first name)
      - `nazwisko` (text, last name)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `profile` table
    - Add policy for authenticated users to read all profiles
    - Add policy for authenticated users to manage their own profile

  3. Sample Data
    - Insert 10 sample profiles with Polish names
*/

CREATE TABLE IF NOT EXISTS profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  imie text NOT NULL,
  nazwisko text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read all profiles"
  ON profile
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can manage their own profile"
  ON profile
  FOR ALL
  TO authenticated
  USING (auth.uid() = id);

-- Insert 10 sample profiles
INSERT INTO profile (imie, nazwisko) VALUES
  ('Anna', 'Kowalska'),
  ('Piotr', 'Nowak'),
  ('Maria', 'Wiśniewska'),
  ('Tomasz', 'Wójcik'),
  ('Katarzyna', 'Kowalczyk'),
  ('Michał', 'Kamiński'),
  ('Agnieszka', 'Lewandowska'),
  ('Paweł', 'Zieliński'),
  ('Magdalena', 'Szymańska'),
  ('Krzysztof', 'Woźniak');