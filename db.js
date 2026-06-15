const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'database.json');

// Helper to determine tier and price based on row letter
function getSeatDetails(rowLetter) {
  const charCode = rowLetter.charCodeAt(0);
  const rowA = 'A'.charCodeAt(0);
  const rowC = 'C'.charCodeAt(0);
  const rowK = 'K'.charCodeAt(0);
  
  if (charCode >= rowA && charCode <= rowC) {
    return { tier: 'vip', price: 75000 };
  } else if (charCode > rowC && charCode <= rowK) {
    return { tier: 'regular', price: 50000 };
  } else {
    return { tier: 'economy', price: 35000 };
  }
}

// Generate all 375 seats for a session
function generateSeatsForSession(sessionId) {
  const seats = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
  
  for (const row of rows) {
    const { tier, price } = getSeatDetails(row);
    for (let number = 1; number <= 25; number++) {
      seats.push({
        id: `${sessionId}-${row}-${number}`,
        session_id: sessionId,
        row: row,
        number: number,
        tier: tier,
        status: 'available',
        price: price
      });
    }
  }
  return seats;
}

// Seed Initial Data
function getSeedData() {
  const movies = [
    {
      id: 'movie_1',
      title: 'Colony',
      genre: 'Sci-Fi / Action / Horror',
      duration_minutes: 115,
      poster_url: '/assets/colony.png',
      age_rating: 'D 17+',
      synopsis: 'Sebuah koloni luar angkasa yang terisolasi menghadapi teror makhluk parasit pemangsa yang mematikan di kegelapan galaksi.',
      status: 'now_showing',
      advance_sales: false
    },
    {
      id: 'movie_2',
      title: 'Warkop DKI Reborn',
      genre: 'Comedy / Drama',
      duration_minutes: 118,
      poster_url: '/assets/warkop.png',
      age_rating: 'SU',
      synopsis: 'Trio legendaris Dono, Kasino, dan Indro kembali dalam misi konyol baru untuk menyelamatkan warisan komedi Indonesia yang penuh gelak tawa.',
      status: 'now_showing',
      advance_sales: true
    },
    {
      id: 'movie_3',
      title: 'Bedrooms',
      genre: 'Horror / Mystery',
      duration_minutes: 98,
      poster_url: '/assets/bedrooms.png',
      age_rating: 'R 13+',
      synopsis: 'Suatu malam di kamar tidur tua yang menyimpan misteri kelam masa lalu, rahasia menakutkan mulai terkuak satu per satu.',
      status: 'now_showing',
      advance_sales: false
    },
    {
      id: 'movie_4',
      title: 'Disclosure Day',
      genre: 'Mystery / Thriller',
      duration_minutes: 112,
      poster_url: '/assets/disclosure.png',
      age_rating: 'PG-13',
      synopsis: 'Seorang agen rahasia berpacu dengan waktu untuk mengungkap kebenaran konspirasi global sebelum seluruh dunia mengetahuinya.',
      status: 'now_showing',
      advance_sales: false
    },
    {
      id: 'movie_5',
      title: 'Garuda di Dadaku',
      genre: 'Drama / Family / Sport',
      duration_minutes: 116,
      poster_url: '/assets/garuda.png',
      age_rating: 'SU',
      synopsis: 'Kisah inspiratif tentang Bayu, seorang anak laki-laki yang bermimpi menjadi pemain sepak bola profesional untuk membela tim nasional Indonesia.',
      status: 'now_showing',
      advance_sales: true
    },
    {
      id: 'movie_6',
      title: 'Cerita Gila',
      genre: 'Comedy / Thriller',
      duration_minutes: 105,
      poster_url: '/assets/ceritagila.png',
      age_rating: 'D 17+',
      synopsis: 'Petualangan gila sekelompok sahabat yang terjebak dalam malam tak terduga penuh komedi hitam dan misteri kriminal.',
      status: 'now_showing',
      advance_sales: true
    },
    {
      id: 'movie_7',
      title: 'Jangan Buang Ibu',
      genre: 'Drama / Family',
      duration_minutes: 111,
      poster_url: '/assets/janganbuangibu.png',
      age_rating: 'R 13+',
      synopsis: 'Kisah drama keluarga yang menyentuh hati tentang pengorbanan seorang ibu dan perjuangan anak-anaknya di tengah ujian kehidupan.',
      status: 'now_showing',
      advance_sales: true
    },
    {
      id: 'movie_8',
      title: 'Toy Story 5',
      genre: 'Animation / Family / Comedy',
      duration_minutes: 102,
      poster_url: '/assets/toystory5.png',
      age_rating: 'SU',
      synopsis: 'Woody, Buzz, dan teman-teman mainan baru memulai petualangan seru melintasi dunia digital modern untuk mencari teman mereka yang hilang.',
      status: 'upcoming',
      advance_sales: true,
      release_date: 'Jumat, 17 Juni'
    },
    {
      id: 'movie_9',
      title: 'The Furious',
      genre: 'Action / Thriller',
      duration_minutes: 112,
      poster_url: '/assets/thefurious.png',
      age_rating: 'R 13+',
      synopsis: 'Aksi kejar-kejaran berkecepatan tinggi di jalanan kota megapolitan yang melibatkan sindikat balap liar internasional.',
      status: 'upcoming',
      advance_sales: true,
      release_date: 'Jumat, 17 Juni'
    },
    {
      id: 'movie_10',
      title: 'Dukun Magang',
      genre: 'Horror / Comedy',
      duration_minutes: 95,
      poster_url: '/assets/dukun.png',
      age_rating: 'R 13+',
      synopsis: 'Komedi horor tentang seorang pemuda yang tidak sengaja magang pada dukun terkenal dan harus menghadapi arwah-arwah penasaran yang kocak.',
      status: 'upcoming',
      advance_sales: false,
      release_date: 'Kamis, 18 Juni'
    },
    {
      id: 'movie_11',
      title: 'Saat Aku Bersuara',
      genre: 'Drama / Romance',
      duration_minutes: 105,
      poster_url: '/assets/saatakubersuara.png',
      age_rating: 'SU',
      synopsis: 'Dua orang musisi jalanan berjuang menggapai cinta dan karir mereka lewat harmoni melodi yang menyuarakan isi hati terdalam.',
      status: 'upcoming',
      advance_sales: false,
      release_date: 'Kamis, 18 Juni'
    },
    {
      id: 'movie_12',
      title: 'Power Ballad',
      genre: 'Music / Drama',
      duration_minutes: 120,
      poster_url: '/assets/powerballad.png',
      age_rating: 'SU',
      synopsis: 'Kisah jatuh bangun sebuah band rock legendaris dalam menciptakan album terakhir mereka yang akan mengubah sejarah musik selamanya.',
      status: 'upcoming',
      advance_sales: false,
      release_date: 'Jumat, 19 Juni'
    }
  ];

  const cinemas = [
    { id: 'cinema_jkt_1', name: 'CineMate Kelapa Gading XXI', address: 'Mall Kelapa Gading Lantai 3, Jakarta Utara', city: 'jakarta', ticket_prices: { vip: 75000, regular: 50000, economy: 35000 } },
    { id: 'cinema_jkt_2', name: 'CineMate Grand Indonesia Premiere', address: 'Grand Indonesia Mall Lantai 6, Jakarta Pusat', city: 'jakarta', ticket_prices: { vip: 90000, regular: 60000, economy: 45000 } },
    { id: 'cinema_jkt_3', name: 'CineMate Gandaria City IMAX', address: 'Gandaria City Lantai 2, Jakarta Selatan', city: 'jakarta', ticket_prices: { vip: 80000, regular: 55000, economy: 40000 } },
    
    { id: 'cinema_sby_1', name: 'CineMate Tunjungan Plaza XXI', address: 'Tunjungan Plaza 5 Lantai 4, Surabaya', city: 'surabaya', ticket_prices: { vip: 70000, regular: 45000, economy: 30000 } },
    { id: 'cinema_sby_2', name: 'CineMate Pakuwon Mall IMAX', address: 'Pakuwon Mall Lantai 2, Surabaya Barat', city: 'surabaya', ticket_prices: { vip: 75000, regular: 50000, economy: 35000 } },
    
    { id: 'cinema_bdg_1', name: 'CineMate Paris Van Java XXI', address: 'Paris Van Java Mall Lantai 2, Bandung', city: 'bandung', ticket_prices: { vip: 70000, regular: 45000, economy: 30000 } },
    { id: 'cinema_bdg_2', name: 'CineMate 23 Paskal Premiere', address: '23 Paskal Shopping Center Lantai 3, Bandung', city: 'bandung', ticket_prices: { vip: 75000, regular: 50000, economy: 35000 } },
    
    { id: 'cinema_mdn_1', name: 'CineMate Centre Point XXI', address: 'Mall Centre Point Lantai 5, Medan', city: 'medan', ticket_prices: { vip: 65000, regular: 40000, economy: 25000 } },
    { id: 'cinema_mdn_2', name: 'CineMate Ring Road City Walks', address: 'Ring Road City Walks Lantai 3, Medan', city: 'medan', ticket_prices: { vip: 60000, regular: 35000, economy: 25000 } },
    
    { id: 'cinema_mks_1', name: 'CineMate Trans Studio Mall XXI', address: 'Trans Studio Mall Lantai 2, Makassar', city: 'makassar', ticket_prices: { vip: 65000, regular: 40000, economy: 25000 } },
    { id: 'cinema_mks_2', name: 'CineMate Panakkukang XXI', address: 'Mall Panakkukang Lantai 4, Makassar', city: 'makassar', ticket_prices: { vip: 60000, regular: 35000, economy: 25000 } }
  ];

  const sessions = [
    // Movie 1 Showtimes (Colony)
    { id: 'session_1', movie_id: 'movie_1', cinema_id: 'cinema_jkt_1', date: '2026-06-15', time: '16:30', hall_name: 'Studio 1' },
    { id: 'session_2', movie_id: 'movie_1', cinema_id: 'cinema_jkt_1', date: '2026-06-15', time: '19:45', hall_name: 'Studio 1' },
    { id: 'session_15', movie_id: 'movie_1', cinema_id: 'cinema_jkt_2', date: '2026-06-15', time: '14:00', hall_name: 'Studio 2' },
    { id: 'session_16', movie_id: 'movie_1', cinema_id: 'cinema_jkt_2', date: '2026-06-15', time: '18:15', hall_name: 'Studio 2' },
    { id: 'session_17', movie_id: 'movie_1', cinema_id: 'cinema_jkt_3', date: '2026-06-15', time: '21:00', hall_name: 'Studio 3' },
    // Movie 2 Showtimes (Warkop DKI Reborn)
    { id: 'session_3', movie_id: 'movie_2', cinema_id: 'cinema_sby_1', date: '2026-06-15', time: '13:00', hall_name: 'Studio 1' },
    { id: 'session_4', movie_id: 'movie_2', cinema_id: 'cinema_sby_1', date: '2026-06-15', time: '18:00', hall_name: 'Studio 1' },
    { id: 'session_18', movie_id: 'movie_2', cinema_id: 'cinema_sby_2', date: '2026-06-15', time: '15:30', hall_name: 'Studio 2' },
    { id: 'session_19', movie_id: 'movie_2', cinema_id: 'cinema_sby_2', date: '2026-06-15', time: '20:45', hall_name: 'Studio 3' },
    // Movie 3 Showtimes (Bedrooms)
    { id: 'session_5', movie_id: 'movie_3', cinema_id: 'cinema_bdg_1', date: '2026-06-15', time: '15:00', hall_name: 'Studio 1' },
    { id: 'session_6', movie_id: 'movie_3', cinema_id: 'cinema_bdg_1', date: '2026-06-15', time: '20:30', hall_name: 'Studio 1' },
    { id: 'session_20', movie_id: 'movie_3', cinema_id: 'cinema_bdg_2', date: '2026-06-15', time: '17:30', hall_name: 'Studio 2' },
    { id: 'session_21', movie_id: 'movie_3', cinema_id: 'cinema_bdg_2', date: '2026-06-15', time: '22:00', hall_name: 'Studio 3' },
    // Movie 4 Showtimes (Disclosure Day)
    { id: 'session_7', movie_id: 'movie_4', cinema_id: 'cinema_mdn_1', date: '2026-06-15', time: '11:30', hall_name: 'Studio 1' },
    { id: 'session_8', movie_id: 'movie_4', cinema_id: 'cinema_mdn_1', date: '2026-06-15', time: '14:00', hall_name: 'Studio 1' },
    { id: 'session_22', movie_id: 'movie_4', cinema_id: 'cinema_mdn_2', date: '2026-06-15', time: '16:45', hall_name: 'Studio 2' },
    { id: 'session_23', movie_id: 'movie_4', cinema_id: 'cinema_mdn_2', date: '2026-06-15', time: '19:15', hall_name: 'Studio 2' },
    // Movie 5 Showtimes (Garuda di Dadaku)
    { id: 'session_9', movie_id: 'movie_5', cinema_id: 'cinema_mks_1', date: '2026-06-15', time: '12:15', hall_name: 'Studio 1' },
    { id: 'session_10', movie_id: 'movie_5', cinema_id: 'cinema_mks_1', date: '2026-06-15', time: '17:00', hall_name: 'Studio 1' },
    { id: 'session_24', movie_id: 'movie_5', cinema_id: 'cinema_mks_2', date: '2026-06-15', time: '14:30', hall_name: 'Studio 3' },
    { id: 'session_25', movie_id: 'movie_5', cinema_id: 'cinema_mks_2', date: '2026-06-15', time: '19:30', hall_name: 'Studio 3' },
    // Movie 6 Showtimes (Cerita Gila)
    { id: 'session_11', movie_id: 'movie_6', cinema_id: 'cinema_jkt_1', date: '2026-06-15', time: '14:45', hall_name: 'Studio 1' },
    { id: 'session_12', movie_id: 'movie_6', cinema_id: 'cinema_jkt_1', date: '2026-06-15', time: '19:15', hall_name: 'Studio 1' },
    { id: 'session_26', movie_id: 'movie_6', cinema_id: 'cinema_sby_1', date: '2026-06-15', time: '16:00', hall_name: 'Studio 3' },
    { id: 'session_27', movie_id: 'movie_6', cinema_id: 'cinema_sby_1', date: '2026-06-15', time: '21:30', hall_name: 'Studio 2' },
    // Movie 7 Showtimes (Jangan Buang Ibu)
    { id: 'session_13', movie_id: 'movie_7', cinema_id: 'cinema_bdg_1', date: '2026-06-15', time: '13:30', hall_name: 'Studio 1' },
    { id: 'session_14', movie_id: 'movie_7', cinema_id: 'cinema_bdg_1', date: '2026-06-15', time: '21:00', hall_name: 'Studio 1' },
    { id: 'session_28', movie_id: 'movie_7', cinema_id: 'cinema_mdn_1', date: '2026-06-15', time: '11:00', hall_name: 'Studio 2' },
    { id: 'session_29', movie_id: 'movie_7', cinema_id: 'cinema_mdn_1', date: '2026-06-15', time: '18:30', hall_name: 'Studio 3' }
  ];

  // Generate seats for all sessions dynamically
  const seats = [];
  sessions.forEach(session => {
    seats.push(...generateSeatsForSession(session.id));
  });

  // Predefined bookings representing various states
  // Current time context is 2026-06-14T20:02:40+07:00
  const bookings = [
    {
      id: 'booking_1',
      booking_code: 'CM-202606-1234',
      customer_name: 'Budi Santoso',
      email: 'budi.santoso@gmail.com',
      phone: '081234567890',
      session_id: 'session_1',
      seat_ids: ['session_1-C-12', 'session_1-C-13'],
      total_amount: 150000, // 2 VIP seats @ 75000
      status: 'confirmed',
      expiry_date: '2026-06-15T16:00:00.000Z',
      created_at: '2026-06-14T10:00:00.000Z'
    },
    {
      id: 'booking_2',
      booking_code: 'CM-202606-5678',
      customer_name: 'Alice Watson',
      email: 'alice@example.com',
      phone: '+628789012345',
      session_id: 'session_1',
      seat_ids: ['session_1-F-10', 'session_1-F-11', 'session_1-F-12'],
      total_amount: 150000, // 3 Regular seats @ 50000
      status: 'pending',
      expiry_date: null,
      created_at: '2026-06-14T12:00:00.000Z'
    },
    {
      id: 'booking_3',
      booking_code: 'CM-202606-9999',
      customer_name: 'Rian Wijaya',
      email: 'rian.wijaya@gmail.com',
      phone: '081987654321',
      session_id: 'session_1',
      seat_ids: ['session_1-L-5', 'session_1-L-6', 'session_1-L-7', 'session_1-L-8'],
      total_amount: 140000, // 4 Economy seats @ 35000
      status: 'pending',
      // Expired date in the past (current time is 2026-06-14T20:02:40)
      expiry_date: '2026-06-14T15:00:00.000Z',
      created_at: '2026-06-14T08:00:00.000Z'
    },
    {
      id: 'booking_4',
      booking_code: 'CM-202606-1111',
      customer_name: 'Dewi Lestari',
      email: 'dewi@example.com',
      phone: '085678901234',
      session_id: 'session_2',
      seat_ids: ['session_2-B-1', 'session_2-B-2', 'session_2-B-3', 'session_2-B-4'],
      total_amount: 300000, // 4 VIP seats @ 75000
      status: 'cancelled',
      expiry_date: null,
      created_at: '2026-06-14T09:00:00.000Z'
    },
    {
      id: 'booking_5',
      booking_code: 'CM-202606-2222',
      customer_name: 'Ahmad Faiz',
      email: 'ahmad.faiz@gmail.com',
      phone: '08129876543',
      session_id: 'session_2',
      seat_ids: ['session_2-D-1', 'session_2-D-2'],
      total_amount: 100000, // 2 Regular seats @ 50000
      status: 'confirmed',
      expiry_date: '2026-06-15T19:00:00.000Z',
      created_at: '2026-06-14T11:00:00.000Z'
    }
  ];

  // Set the seat statuses based on the bookings
  for (const booking of bookings) {
    if (booking.status === 'confirmed' || booking.status === 'pending') {
      for (const seatId of booking.seat_ids) {
        const seat = seats.find(s => s.id === seatId);
        if (seat) {
          seat.status = 'booked';
        }
      }
    }
  }

  // Double check that we have exactly 15 pre-booked seats
  // Booking 1: 2 seats
  // Booking 2: 3 seats
  // Booking 3: 4 seats
  // Booking 4: Cancelled, so seats are NOT booked
  // Booking 5: 2 seats
  // Total pre-booked from bookings: 2 + 3 + 4 + 2 = 11 seats.
  // We need 4 more random seats booked to make it exactly 15 pre-booked seats.
  // Let's mark session_1-H-12, session_1-H-13, session_2-K-10, session_2-K-11 as booked.
  const additionalBookedSeats = [
    'session_1-H-12', 'session_1-H-13',
    'session_2-K-10', 'session_2-K-11'
  ];
  for (const seatId of additionalBookedSeats) {
    const seat = seats.find(s => s.id === seatId);
    if (seat) {
      seat.status = 'booked';
    }
  }

  return {
    movies,
    sessions,
    seats,
    bookings,
    cinemas
  };
}

// Read database from file
function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const seed = getSeedData();
      writeDB(seed);
      return seed;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const data = JSON.parse(raw);
    
    let migrated = false;
    
    // Migration: Add cinemas if not present
    if (!data.cinemas) {
      data.cinemas = [
        { id: 'cinema_jkt_1', name: 'CineMate Kelapa Gading XXI', address: 'Mall Kelapa Gading Lantai 3, Jakarta Utara', city: 'jakarta', ticket_prices: { vip: 75000, regular: 50000, economy: 35000 } },
        { id: 'cinema_jkt_2', name: 'CineMate Grand Indonesia Premiere', address: 'Grand Indonesia Mall Lantai 6, Jakarta Pusat', city: 'jakarta', ticket_prices: { vip: 90000, regular: 60000, economy: 45000 } },
        { id: 'cinema_jkt_3', name: 'CineMate Gandaria City IMAX', address: 'Gandaria City Lantai 2, Jakarta Selatan', city: 'jakarta', ticket_prices: { vip: 80000, regular: 55000, economy: 40000 } },
        
        { id: 'cinema_sby_1', name: 'CineMate Tunjungan Plaza XXI', address: 'Tunjungan Plaza 5 Lantai 4, Surabaya', city: 'surabaya', ticket_prices: { vip: 70000, regular: 45000, economy: 30000 } },
        { id: 'cinema_sby_2', name: 'CineMate Pakuwon Mall IMAX', address: 'Pakuwon Mall Lantai 2, Surabaya Barat', city: 'surabaya', ticket_prices: { vip: 75000, regular: 50000, economy: 35000 } },
        
        { id: 'cinema_bdg_1', name: 'CineMate Paris Van Java XXI', address: 'Paris Van Java Mall Lantai 2, Bandung', city: 'bandung', ticket_prices: { vip: 70000, regular: 45000, economy: 30000 } },
        { id: 'cinema_bdg_2', name: 'CineMate 23 Paskal Premiere', address: '23 Paskal Shopping Center Lantai 3, Bandung', city: 'bandung', ticket_prices: { vip: 75000, regular: 50000, economy: 35000 } },
        
        { id: 'cinema_mdn_1', name: 'CineMate Centre Point XXI', address: 'Mall Centre Point Lantai 5, Medan', city: 'medan', ticket_prices: { vip: 65000, regular: 40000, economy: 25000 } },
        { id: 'cinema_mdn_2', name: 'CineMate Ring Road City Walks', address: 'Ring Road City Walks Lantai 3, Medan', city: 'medan', ticket_prices: { vip: 60000, regular: 35000, economy: 25000 } },
        
        { id: 'cinema_mks_1', name: 'CineMate Trans Studio Mall XXI', address: 'Trans Studio Mall Lantai 2, Makassar', city: 'makassar', ticket_prices: { vip: 65000, regular: 40000, economy: 25000 } },
        { id: 'cinema_mks_2', name: 'CineMate Panakkukang XXI', address: 'Mall Panakkukang Lantai 4, Makassar', city: 'makassar', ticket_prices: { vip: 60000, regular: 35000, economy: 25000 } }
      ];
      migrated = true;
    }
    
    // Migration: Update sessions to have cinema_id
    if (data.sessions && data.sessions.length > 0 && !data.sessions[0].cinema_id) {
      const cinemaMapping = {
        session_1: 'cinema_jkt_1', session_2: 'cinema_jkt_1',
        session_15: 'cinema_jkt_2', session_16: 'cinema_jkt_2',
        session_17: 'cinema_jkt_3',
        session_3: 'cinema_sby_1', session_4: 'cinema_sby_1',
        session_18: 'cinema_sby_2', session_19: 'cinema_sby_2',
        session_5: 'cinema_bdg_1', session_6: 'cinema_bdg_1',
        session_20: 'cinema_bdg_2', session_21: 'cinema_bdg_2',
        session_7: 'cinema_mdn_1', session_8: 'cinema_mdn_1',
        session_22: 'cinema_mdn_2', session_23: 'cinema_mdn_2',
        session_9: 'cinema_mks_1', session_10: 'cinema_mks_1',
        session_24: 'cinema_mks_2', session_25: 'cinema_mks_2',
        session_11: 'cinema_jkt_1', session_12: 'cinema_jkt_1',
        session_26: 'cinema_sby_1', session_27: 'cinema_sby_1',
        session_13: 'cinema_bdg_1', session_14: 'cinema_bdg_1',
        session_28: 'cinema_mdn_1', session_29: 'cinema_mdn_1'
      };
      
      data.sessions.forEach(s => {
        s.cinema_id = cinemaMapping[s.id] || 'cinema_jkt_1';
      });
      migrated = true;
    }
    
    if (migrated) {
      writeDB(data);
    }
    
    return data;
  } catch (error) {
    console.error('Error reading database file, using seed data:', error);
    return getSeedData();
  }
}

// Write database to file (atomic operation)
function writeDB(data) {
  try {
    const tempPath = `${DB_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempPath, DB_PATH);
    return true;
  } catch (error) {
    console.error('Error writing database file:', error);
    return false;
  }
}

module.exports = {
  readDB,
  writeDB,
  getSeatDetails
};
