/*
  # Fix Kalorie table RLS policies

  1. Changes
    - Drop existing restrictive policies
    - Create new policies that allow authenticated users to perform all operations
    - Allow public read access for better usability

  2. Security
    - Authenticated users can perform all CRUD operations
    - Public users can read data (optional, can be restricted if needed)
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can read all products" ON kalorie;
DROP POLICY IF EXISTS "Users can manage products" ON kalorie;

-- Create new policies for authenticated users
CREATE POLICY "Authenticated users can read products"
  ON kalorie
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON kalorie
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON kalorie
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON kalorie
  FOR DELETE
  TO authenticated
  USING (true);

-- Optional: Allow public read access (remove if you want to restrict to authenticated users only)
CREATE POLICY "Public can read products"
  ON kalorie
  FOR SELECT
  TO anon
  USING (true);