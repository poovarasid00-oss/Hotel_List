USE hotel_booking_db;

-- Run this file ONCE if you created the hotels table using the earlier project ZIP.
ALTER TABLE hotels ADD COLUMN category VARCHAR(60) NOT NULL DEFAULT 'Budget Hotels';
ALTER TABLE hotels ADD COLUMN location VARCHAR(100) NOT NULL DEFAULT 'Chennai';
ALTER TABLE hotels ADD COLUMN rating DECIMAL(2,1) NOT NULL DEFAULT 4.0;
