
CREATE TABLE bookings (
id SERIAL PRIMARY KEY,
name TEXT,
phone TEXT,
service TEXT,
language TEXT,
date DATE,
time TIME,
notes TEXT,
status TEXT DEFAULT 'pending',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);