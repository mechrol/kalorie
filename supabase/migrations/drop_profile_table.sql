/*
  # Drop Profile table

  1. Changes
    - Remove `profile` table completely
    - All associated policies will be automatically removed
    - All data in the table will be permanently deleted

  2. Security
    - RLS policies will be automatically dropped with the table
*/

DROP TABLE IF EXISTS profile;