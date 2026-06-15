const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Simple Auth Token for Admin (for mock security)
const ADMIN_TOKEN = 'cinemate-admin-session-token-98765';

function checkAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader === `Bearer ${ADMIN_TOKEN}`) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

// Generate unique Booking Code
function generateUniqueBookingCode(existingBookings) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const prefix = `CM-${year}${month}-`;
  
  let code;
  let isUnique = false;
  
  while (!isUnique) {
    let suffix = '';
    for (let i = 0; i < 4; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    code = `${prefix}${suffix}`;
    isUnique = !existingBookings.some(b => b.booking_code === code);
  }
  
  return code;
}

// --- API ENDPOINTS ---

// 1. Get Movies
app.get('/api/movies', (req, res) => {
  const data = db.readDB();
  res.json(data.movies);
});

// Get Cinemas
app.get('/api/cinemas', (req, res) => {
  const data = db.readDB();
  const { city } = req.query;
  if (city) {
    const filtered = data.cinemas.filter(c => c.city.toLowerCase() === city.toLowerCase());
    return res.json(filtered);
  }
  res.json(data.cinemas);
});

// 2. Get Sessions
app.get('/api/sessions', (req, res) => {
  const data = db.readDB();
  const { movie_id, cinema_id } = req.query;
  let filtered = data.sessions;
  if (movie_id) {
    filtered = filtered.filter(s => s.movie_id === movie_id);
  }
  if (cinema_id) {
    filtered = filtered.filter(s => s.cinema_id === cinema_id);
  }
  res.json(filtered);
});

// 3. Get Seats for a Session
app.get('/api/seats', (req, res) => {
  const data = db.readDB();
  const { session_id } = req.query;
  if (!session_id) {
    return res.status(400).json({ error: 'session_id is required' });
  }
  const sessionSeats = data.seats.filter(s => s.session_id === session_id);
  res.json(sessionSeats);
});

// 4. Create a Booking
app.post('/api/bookings', (req, res) => {
  const { customer_name, email, phone, session_id, seat_ids, promo_code } = req.body;
  
  // Validation
  if (!customer_name || !email || !phone || !session_id || !seat_ids || !Array.isArray(seat_ids)) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  if (seat_ids.length === 0) {
    return res.status(400).json({ error: 'At least one seat must be selected' });
  }
  
  if (seat_ids.length > 8) {
    return res.status(400).json({ error: 'Maximum 8 seats per booking' });
  }
  
  const database = db.readDB();
  
  // Verify session exists
  const session = database.sessions.find(s => s.id === session_id);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  // Verify seats availability
  const seatsToBook = [];
  for (const seatId of seat_ids) {
    const seat = database.seats.find(s => s.id === seatId && s.session_id === session_id);
    if (!seat) {
      return res.status(404).json({ error: `Seat ${seatId} not found for this session` });
    }
    if (seat.status !== 'available') {
      return res.status(400).json({ error: `Seat ${seat.row}-${seat.number} is no longer available` });
    }
    seatsToBook.push(seat);
  }
  
  // Calculate total price
  let original_amount = 0;
  let vipCount = 0;
  let economyAmount = 0;
  
  seatsToBook.forEach(seat => {
    original_amount += seat.price;
    if (seat.tier === 'vip') vipCount++;
    if (seat.tier === 'economy') economyAmount += seat.price;
  });

  // Calculate discount based on promo code
  let discount = 0;
  let promoApplied = '';

  if (promo_code) {
    const code = promo_code.toUpperCase().trim();
    if (code === 'DISC10') {
      discount = Math.round(original_amount * 0.1);
      promoApplied = 'DISC10 (10% Off)';
    } else if (code === 'BCA10K') {
      discount = 10000;
      promoApplied = 'BCA10K (Rp 10.000 Off)';
    } else if (code === 'VIPMAX') {
      if (vipCount > 0) {
        discount = 25000;
        promoApplied = 'VIPMAX (Rp 25.000 Off VIP)';
      }
    } else if (code === 'EKONOMI20') {
      if (economyAmount > 0) {
        discount = Math.round(economyAmount * 0.2);
        promoApplied = 'EKONOMI20 (20% Off Economy)';
      }
    } else if (code === 'POPCORNFREE') {
      discount = 0;
      promoApplied = 'POPCORNFREE (Gratis Popcorn)';
    }
  }

  const total_amount = Math.max(0, original_amount - discount);
  
  // Create booking object
  const booking_code = generateUniqueBookingCode(database.bookings);
  const newBooking = {
    id: `booking_${Date.now()}`,
    booking_code,
    customer_name,
    email,
    phone,
    session_id,
    seat_ids,
    original_amount,
    discount,
    promo_code: promoApplied || null,
    total_amount,
    status: 'pending',
    expiry_date: null,
    created_at: new Date().toISOString()
  };
  
  // Mark seats as booked in DB
  seatsToBook.forEach(seat => {
    seat.status = 'booked';
  });
  
  database.bookings.push(newBooking);
  db.writeDB(database);
  
  res.status(201).json(newBooking);
});

// 5. Get Booking by Code
app.get('/api/bookings/:code', (req, res) => {
  const { code } = req.params;
  const database = db.readDB();
  
  const booking = database.bookings.find(b => b.booking_code.toUpperCase() === code.toUpperCase());
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  
  // Fetch session & movie details for summary
  const session = database.sessions.find(s => s.id === booking.session_id);
  const movie = session ? database.movies.find(m => m.id === session.movie_id) : null;
  
  res.json({
    booking,
    session,
    movie
  });
});

// --- USER AUTHENTICATION ENDPOINTS ---

// Register User
app.post('/api/users/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ error: 'Semua field harus diisi' });
  }

  const database = db.readDB();
  if (!database.users) {
    database.users = [];
  }

  const emailExists = database.users.some(u => u.email.toLowerCase() === email.toLowerCase());
  const phoneExists = database.users.some(u => u.phone === phone);

  if (emailExists) {
    return res.status(400).json({ error: 'Email sudah terdaftar' });
  }
  if (phoneExists) {
    return res.status(400).json({ error: 'Nomor HP sudah terdaftar' });
  }

  const newUser = {
    id: `user_${Date.now()}`,
    name,
    email,
    phone,
    password, // Plain text mock authentication for client demonstration
    created_at: new Date().toISOString()
  };

  database.users.push(newUser);
  db.writeDB(database);

  const { password: _, ...userResponse } = newUser;
  res.status(201).json(userResponse);
});

// Login User
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password harus diisi' });
  }

  const database = db.readDB();
  if (!database.users) {
    database.users = [];
  }

  const user = database.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Email atau password salah' });
  }

  const { password: _, ...userResponse } = user;
  res.json(userResponse);
});

// Get User Bookings
app.get('/api/users/bookings', (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const database = db.readDB();
  const userBookings = database.bookings.filter(b => b.email.toLowerCase() === email.toLowerCase());
  
  // Enhance bookings with movie and session details
  const enhancedBookings = userBookings.map(booking => {
    const session = database.sessions.find(s => s.id === booking.session_id);
    const movie = session ? database.movies.find(m => m.id === session.movie_id) : null;
    return {
      ...booking,
      session,
      movie
    };
  });

  res.json(enhancedBookings);
});

// --- ADMIN ENDPOINTS (Mock Authentication Required) ---

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'cinemate2025') {
    res.json({ token: ADMIN_TOKEN });
  } else {
    res.status(401).json({ error: 'Invalid username or password' });
  }
});

// Get all bookings (admin)
app.get('/api/admin/bookings', checkAdminAuth, (req, res) => {
  const database = db.readDB();
  res.json(database.bookings);
});

// Update booking status (admin)
app.put('/api/admin/bookings/:id/status', checkAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  
  const database = db.readDB();
  const bookingIndex = database.bookings.findIndex(b => b.id === id);
  
  if (bookingIndex === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  
  const booking = database.bookings[bookingIndex];
  const oldStatus = booking.status;
  booking.status = status;
  
  // Handle seat status changes
  if (status === 'cancelled' && oldStatus !== 'cancelled') {
    // Make seats available again
    booking.seat_ids.forEach(seatId => {
      const seat = database.seats.find(s => s.id === seatId);
      if (seat && seat.status === 'booked') {
        seat.status = 'available';
      }
    });
  } else if ((status === 'confirmed' || status === 'pending') && oldStatus === 'cancelled') {
    // Reserve seats again (if they are not taken by another confirmed booking or maintenance)
    // For admin, we force reserve them, but let's be careful
    booking.seat_ids.forEach(seatId => {
      const seat = database.seats.find(s => s.id === seatId);
      if (seat) {
        seat.status = 'booked';
      }
    });
  }
  
  db.writeDB(database);
  res.json(booking);
});

// Update booking expiry date (admin)
app.put('/api/admin/bookings/:id/expiry', checkAdminAuth, (req, res) => {
  const { id } = req.params;
  const { expiry_date } = req.body; // Can be null or ISO string
  
  const database = db.readDB();
  const bookingIndex = database.bookings.findIndex(b => b.id === id);
  
  if (bookingIndex === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  
  database.bookings[bookingIndex].expiry_date = expiry_date;
  db.writeDB(database);
  res.json(database.bookings[bookingIndex]);
});

// Toggle Seat Maintenance State (admin)
app.put('/api/admin/seats/maintenance', checkAdminAuth, (req, res) => {
  const { seat_id, is_maintenance } = req.body;
  
  if (!seat_id) {
    return res.status(400).json({ error: 'seat_id is required' });
  }
  
  const database = db.readDB();
  const seat = database.seats.find(s => s.id === seat_id);
  
  if (!seat) {
    return res.status(404).json({ error: 'Seat not found' });
  }
  
  if (is_maintenance) {
    seat.status = 'maintenance';
  } else {
    // Return to available, unless it belongs to an active booking
    const isBooked = database.bookings.some(b => 
      (b.status === 'confirmed' || b.status === 'pending') && 
      b.seat_ids.includes(seat_id)
    );
    seat.status = isBooked ? 'booked' : 'available';
  }
  
  db.writeDB(database);
  res.json(seat);
});

// Serve frontend routing (Fallback for single page app)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`CineMate backend running on http://localhost:${PORT}`);
});
