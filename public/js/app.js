// CineMate Client Application Logic

// --- i18n TRANSLATIONS DICTIONARY ---
const translations = {
  ID: {
    nav_home: "Beranda",
    nav_booking: "Pesan Tiket",
    nav_admin: "Admin",
    movie_selection_title: "Sedang Tayang",
    movie_selection_subtitle: "Pilih film dan jadwal tayang yang Anda inginkan",
    seat_select_title: "Pilih Kursi",
    seat_available: "Tersedia",
    seat_selected: "Dipilih",
    seat_booked: "Sudah Dipesan",
    seat_maintenance: "Tidak Tersedia",
    tier_vip: "VIP",
    tier_regular: "Regular",
    tier_economy: "Ekonomi",
    screen_label: "LAYAR",
    max_seats_warning: "Maksimal 8 kursi per pemesanan",
    btn_reserve: "Pesan Kursi",
    btn_confirm: "Konfirmasi Pemesanan",
    btn_back: "Kembali",
    btn_home: "Kembali ke Beranda",
    summary_title: "Ringkasan Pesanan",
    summary_movie: "Film",
    summary_session: "Jadwal",
    summary_seats: "Kursi",
    pricing_title: "Detail Harga Kursi:",
    summary_total: "Total Bayar",
    form_title: "Data Diri Pemesan",
    form_subtitle: "Silakan isi informasi kontak Anda untuk mengirimkan tiket",
    form_summary_header: "Rincian Tiket",
    form_name: "Nama Lengkap",
    form_email: "Email",
    form_phone: "Nomor HP",
    confirmation_success: "Pemesanan Berhasil!",
    confirmation_subtitle: "Simpan kode pemesanan Anda untuk verifikasi di loket bioskop",
    ticket_tag_receipt: "E-RECEIPT",
    booking_code_label: "Kode Pemesanan",
    confirm_status_label: "Status",
    ticket_name: "Nama Pemesan",
    ticket_phone: "Nomor HP",
    ticket_expiry: "Batas Waktu Pembayaran",
    print_btn: "Cetak / Unduh",
    booking_status_pending: "Menunggu Konfirmasi",
    booking_status_confirmed: "Dikonfirmasi",
    booking_status_cancelled: "Dibatalkan",
    expiry_pending: "Akan dikonfirmasi oleh admin",
    admin_login_title: "Admin CineMate",
    admin_login_subtitle: "Silakan login untuk mengelola pemesanan",
    admin_username: "Username",
    admin_password: "Password",
    admin_login_error: "Username atau password salah!",
    admin_dashboard_title: "Dashboard Admin",
    admin_dashboard_subtitle: "Kelola konfirmasi pemesanan, atur masa berlaku, dan atur pemeliharaan kursi bioskop.",
    admin_tab_bookings: "Kelola Pemesanan",
    admin_tab_maintenance: "Pemeliharaan Kursi",
    admin_col_code: "Kode",
    admin_col_name: "Nama",
    admin_col_movie: "Film & Sesi",
    admin_col_seats: "Kursi",
    admin_col_total: "Total",
    admin_col_status: "Status",
    admin_col_expiry: "Batas Waktu",
    admin_col_actions: "Aksi",
    admin_bookings_empty_msg: "Tidak ada pemesanan yang terdaftar.",
    admin_maintenance_header: "Kelola Pemeliharaan Kursi",
    admin_maintenance_desc: "Klik kursi pada studio untuk menandainya sebagai 'Tidak Tersedia' (Maintenance). Kursi tidak tersedia tidak dapat dipilih atau dipesan oleh pengguna umum.",
    admin_select_session_label: "Pilih Sesi Studio:",
    admin_maintenance_hint: "Klik pada kursi yang tersedia/maintenance untuk mengubah status pemeliharaan.",
    admin_edit_expiry: "Atur Tanggal",
    
    // XXI Home Page Additions
    tab_now_showing: "Sedang Tayang",
    tab_coming_soon: "Akan Datang",
    tab_theaters: "Bioskop",
    search_placeholder: "Cari film...",
    buy_ticket_btn: "Beli Tiket",
    coming_soon_label: "Segera Hadir",
    select_session_title: "Pilih Studio & Jam Tayang",
    see_all: "Lihat Semua",
    show_less: "Sembunyikan",
    all_movies_title: "Semua Film",
    coming_soon_header: "Segera Tayang di CineMate",
    see_all_link: "Lihat semua",
    promos_title: "Promo menarik untuk kamu",
    card_promo_1_tag: "KARTU CINEMATE",
    card_promo_1_title: "Cinema Collectible Card",
    card_promo_1_desc: "Miliki kartu koleksi edisi film Colony.",
    card_promo_2_tag: "EKSKLUSIF",
    card_promo_2_title: "The Mandalorian",
    card_promo_2_desc: "Dapatkan popcorn tin Yoda eksklusif.",
    card_promo_3_tag: "PROMO BCA",
    card_promo_3_title: "Popcorn Rp 10 Ribu",
    card_promo_3_desc: "Spesial transaksi kartu kredit BCA.",
    cfood_title: "Yuk, nyemil di c.food",
    cfood_banner_text: "Makanan & minuman enak siap nemenin nonton!",
    cfood_btn: "Pesan c.food",
    section_studios_title: "Cari studio CineMate, yuk!",
    studio_deluxe_title: "Studio Deluxe",
    studio_deluxe_desc: "Nikmati tontonan dengan kursi yang nyaman dan harga terjangkau.",
    read_more: "Baca lebih lanjut",
    studio_premiere_title: "Studio The Premiere",
    studio_premiere_desc: "Rasakan kemewahan kelas premium serta makanan ala restoran dengan servis terbaik.",
    studio_cmax_title: "Studio CMAX",
    studio_cmax_desc: "Rasakan bedanya nonton film high-definition dengan sistem proyeksi layar 4K.",
    
    // Dynamic alerts
    toast_max_seats: "Maksimal 8 kursi per pemesanan!",
    toast_no_seats: "Silakan pilih setidaknya satu kursi!",
    toast_booking_success: "Pemesanan Anda berhasil dibuat!",
    toast_admin_login_success: "Selamat datang! Berhasil login sebagai admin.",
    toast_admin_login_failed: "Login gagal! Periksa username dan password Anda.",
    toast_status_updated: "Status pemesanan berhasil diperbarui!",
    toast_expiry_updated: "Masa berlaku pembayaran berhasil diperbarui!",
    toast_maintenance_updated: "Status pemeliharaan kursi berhasil diperbarui!",
    toast_session_expired: "Sesi admin kedaluwarsa. Silakan login kembali."
  },
  EN: {
    nav_home: "Home",
    nav_booking: "Book Tickets",
    nav_admin: "Admin",
    movie_selection_title: "Now Showing",
    movie_selection_subtitle: "Select your movie and session",
    seat_select_title: "Select Seats",
    seat_available: "Available",
    seat_selected: "Selected",
    seat_booked: "Booked",
    seat_maintenance: "Unavailable",
    tier_vip: "VIP",
    tier_regular: "Regular",
    tier_economy: "Economy",
    screen_label: "SCREEN",
    max_seats_warning: "Maximum 8 seats per booking",
    btn_reserve: "Reserve Seats",
    btn_confirm: "Confirm Booking",
    btn_back: "Back",
    btn_home: "Return to Home",
    summary_title: "Booking Summary",
    summary_movie: "Movie",
    summary_session: "Session",
    summary_seats: "Seats",
    pricing_title: "Seat Pricing Details:",
    summary_total: "Total Price",
    form_title: "Customer Information",
    form_subtitle: "Please enter your contact details to deliver your tickets",
    form_summary_header: "Ticket Receipt",
    form_name: "Full Name",
    form_email: "Email",
    form_phone: "Phone Number",
    confirmation_success: "Booking Confirmed!",
    confirmation_subtitle: "Save your booking code for verification at the ticket counter",
    ticket_tag_receipt: "E-RECEIPT",
    booking_code_label: "Booking Code",
    confirm_status_label: "Status",
    ticket_name: "Customer Name",
    ticket_phone: "Phone Number",
    ticket_expiry: "Payment Expiry Time",
    print_btn: "Print / Download",
    booking_status_pending: "Awaiting Confirmation",
    booking_status_confirmed: "Confirmed",
    booking_status_cancelled: "Cancelled",
    expiry_pending: "To be confirmed by admin",
    admin_login_title: "CineMate Admin",
    admin_login_subtitle: "Please login to manage bookings",
    admin_username: "Username",
    admin_password: "Password",
    admin_login_error: "Invalid username or password!",
    admin_dashboard_title: "Admin Dashboard",
    admin_dashboard_subtitle: "Manage booking confirmations, set expiry dates, and configure seat maintenance.",
    admin_tab_bookings: "Manage Bookings",
    admin_tab_maintenance: "Seat Maintenance",
    admin_col_code: "Code",
    admin_col_name: "Name",
    admin_col_movie: "Movie & Session",
    admin_col_seats: "Seats",
    admin_col_total: "Total",
    admin_col_status: "Status",
    admin_col_expiry: "Expiry Date",
    admin_col_actions: "Actions",
    admin_bookings_empty_msg: "No bookings registered yet.",
    admin_maintenance_header: "Manage Seat Maintenance",
    admin_maintenance_desc: "Click seats in the studio layout to mark them as 'Unavailable' (Maintenance). Under-maintenance seats cannot be selected or booked by general users.",
    admin_select_session_label: "Select Studio Session:",
    admin_maintenance_hint: "Click on available or maintenance seats to toggle maintenance status.",
    admin_edit_expiry: "Set Date",
    
    // XXI Home Page Additions
    tab_now_showing: "Now Showing",
    tab_coming_soon: "Coming Soon",
    tab_theaters: "Theaters",
    search_placeholder: "Search movies...",
    buy_ticket_btn: "Buy Ticket",
    coming_soon_label: "Coming Soon",
    select_session_title: "Select Studio & Showtime",
    see_all: "See All",
    show_less: "Show Less",
    all_movies_title: "All Movies",
    coming_soon_header: "Coming Soon to CineMate",
    see_all_link: "See all",
    promos_title: "Special promotions for you",
    card_promo_1_tag: "CINEMATE CARD",
    card_promo_1_title: "Cinema Collectible Card",
    card_promo_1_desc: "Get your limited edition Colony card.",
    card_promo_2_tag: "EXCLUSIVE",
    card_promo_2_title: "The Mandalorian",
    card_promo_2_desc: "Get your exclusive Yoda popcorn tin.",
    card_promo_3_tag: "BCA PROMO",
    card_promo_3_title: "Popcorn for Rp 10k",
    card_promo_3_desc: "Special for BCA credit card holders.",
    cfood_title: "Grab snacks at c.food",
    cfood_banner_text: "Delicious snacks & drinks ready for your show!",
    cfood_btn: "Order c.food",
    section_studios_title: "Find a CineMate studio!",
    studio_deluxe_title: "Deluxe Studio",
    studio_deluxe_desc: "Enjoy your movies with comfortable seats at affordable prices.",
    read_more: "Read more",
    studio_premiere_title: "The Premiere Studio",
    studio_premiere_desc: "Experience premium luxury and restaurant-grade food with the best service.",
    studio_cmax_title: "CMAX Studio",
    studio_cmax_desc: "Experience high-definition movies with our 4K projection screens.",
    
    // Dynamic alerts
    toast_max_seats: "Maximum 8 seats per booking!",
    toast_no_seats: "Please select at least one seat!",
    toast_booking_success: "Your booking has been successfully created!",
    toast_admin_login_success: "Welcome! Successfully logged in as admin.",
    toast_admin_login_failed: "Login failed! Please check your username and password.",
    toast_status_updated: "Booking status successfully updated!",
    toast_expiry_updated: "Payment expiry date successfully updated!",
    toast_maintenance_updated: "Seat maintenance status successfully updated!",
    toast_session_expired: "Admin session expired. Please log in again."
  }
};

// --- APP STATE ---
const state = {
  currentLang: "ID",
  currentPage: "page-movie-selection",
  movies: [],
  sessions: [],
  cinemas: [],
  selectedCity: "jakarta",
  selectedMovie: null,
  selectedSession: null,
  selectedSeats: [], // Array of seat objects
  currentBooking: null,
  adminToken: null,
  adminBookings: [],
  adminSelectedSessionId: null,
  currentUser: null,
  activePromo: null,
  promoDiscount: 0,
  
  // XXI Category & Carousel states
  activeCategory: "now_showing",
  searchQuery: "",
  carouselIndex: 0,
  carouselInterval: null,
  allMoviesFilter: "all",
  allMoviesSearchQuery: ""
};

// --- DOM ELEMENTS CACHE ---
const elements = {
  // Navigation
  linkHome: document.getElementById("link-home"),
  linkBooking: document.getElementById("link-booking"),
  linkAdmin: document.getElementById("link-admin"),
  navLinks: document.querySelectorAll(".nav-link"),
  langBtnId: document.getElementById("lang-btn-id"),
  langBtnEn: document.getElementById("lang-btn-en"),
  headerCitySelect: document.getElementById("header-city-select"),
  
  // Page sections
  pages: document.querySelectorAll(".page-view"),
  pageMovieSelection: document.getElementById("page-movie-selection"),
  pageSeatSelection: document.getElementById("page-seat-selection"),
  pageBookingForm: document.getElementById("page-booking-form"),
  pageBookingConfirmation: document.getElementById("page-booking-confirmation"),
  pageAdminPanel: document.getElementById("page-admin-panel"),
  
  // XXI homepage elements
  carouselTrack: document.getElementById("carousel-track"),
  carouselIndicators: document.getElementById("carousel-indicators"),
  carouselPrevBtn: document.getElementById("carousel-prev-btn"),
  carouselNextBtn: document.getElementById("carousel-next-btn"),
  xxiTabs: document.querySelectorAll(".xxi-tab"),
  movieSearchInput: document.getElementById("movie-search-input"),
  theaterInfoCard: document.getElementById("theater-info-card"),
  moviesContainer: document.getElementById("movies-container"),
  
  // Seat selection view
  seatMovieTitle: document.getElementById("seat-movie-title"),
  seatSessionInfo: document.getElementById("seat-session-info"),
  seatRowsContainer: document.getElementById("seat-rows-container"),
  seatColumnsHeaderTop: document.getElementById("seat-columns-header-top"),
  seatColumnsHeaderBottom: document.getElementById("seat-columns-header-bottom"),
  seatBackBtn: document.getElementById("seat-back-btn"),
  
  // Sidebar seat selection summary
  summaryMovieTitle: document.getElementById("summary-movie-title"),
  summarySessionInfo: document.getElementById("summary-session-info"),
  summarySelectedSeats: document.getElementById("summary-selected-seats"),
  summaryTotalPrice: document.getElementById("summary-total-price"),
  seatLimitWarning: document.getElementById("seat-limit-warning"),
  btnReserveSeats: document.getElementById("btn-reserve-seats"),
  
  // Booking Form View
  formBackBtn: document.getElementById("form-back-btn"),
  formMovieTitle: document.getElementById("form-movie-title"),
  formSessionInfo: document.getElementById("form-session-info"),
  formSelectedSeats: document.getElementById("form-selected-seats"),
  formTotalPrice: document.getElementById("form-total-price"),
  ticketBookingForm: document.getElementById("ticket-booking-form"),
  inputName: document.getElementById("input-name"),
  inputEmail: document.getElementById("input-email"),
  inputPhone: document.getElementById("input-phone"),
  
  // Confirmation View
  ticketBookingCode: document.getElementById("ticket-booking-code"),
  ticketStatus: document.getElementById("ticket-status"),
  ticketMovieTitle: document.getElementById("ticket-movie-title"),
  ticketMovieGenre: document.getElementById("ticket-movie-genre"),
  ticketSessionTime: document.getElementById("ticket-session-time"),
  ticketSessionHall: document.getElementById("ticket-session-hall"),
  ticketSeats: document.getElementById("ticket-seats"),
  ticketCustomerName: document.getElementById("ticket-customer-name"),
  ticketCustomerPhone: document.getElementById("ticket-customer-phone"),
  ticketExpiryDate: document.getElementById("ticket-expiry-date"),
  ticketTotalPrice: document.getElementById("ticket-total-price"),
  ticketBarcodeNum: document.getElementById("ticket-barcode-num"),
  btnPrintTicket: document.getElementById("btn-print-ticket"),
  btnHomeReturn: document.getElementById("btn-home-return"),
  
  // Admin Login View
  adminLoginWrapper: document.getElementById("admin-login-wrapper"),
  adminLoginForm: document.getElementById("admin-login-form"),
  adminUsernameInput: document.getElementById("admin-username"),
  adminPasswordInput: document.getElementById("admin-password"),
  adminLoginError: document.getElementById("admin-login-error"),
  
  // Admin Dashboard View
  adminDashboardWrapper: document.getElementById("admin-dashboard-wrapper"),
  adminLogoutBtn: document.getElementById("btn-admin-logout"),
  adminTabs: document.querySelectorAll(".admin-tab"),
  adminTabContents: document.querySelectorAll(".admin-tab-content"),
  adminBookingsTbody: document.getElementById("admin-bookings-tbody"),
  adminBookingsEmpty: document.getElementById("admin-bookings-empty"),
  adminSessionSelect: document.getElementById("admin-session-select"),
  
  // Admin Maintenance seat map
  adminSeatRowsContainer: document.getElementById("admin-seat-rows-container"),
  adminSeatColumnsHeaderTop: document.getElementById("admin-seat-columns-header-top"),
  adminSeatColumnsHeaderBottom: document.getElementById("admin-seat-columns-header-bottom"),
  
  // Toast notifications
  toastContainer: document.getElementById("toast-container")
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // 1. Language Initialization
  const savedLang = localStorage.getItem("cinemate_lang");
  if (savedLang && (savedLang === "ID" || savedLang === "EN")) {
    state.currentLang = savedLang;
  } else {
    state.currentLang = "ID";
  }
  
  // Update switcher styling
  updateLanguageSwitcherUI();
  
  // 2. Auth Session Recovery
  const savedToken = localStorage.getItem("cinemate_admin_token");
  if (savedToken) {
    state.adminToken = savedToken;
  }
  
  const savedUser = localStorage.getItem("cinemate_current_user");
  if (savedUser) {
    state.currentUser = JSON.parse(savedUser);
    updateUserNavbarUI();
  }

  // 3. Render initial translations
  renderTranslations();

  // 4. Load Movies & Sessions
  fetchMoviesAndSessions();

  // 5. Setup Event Listeners
  setupEventListeners();

  // 6. Navigation Initial State
  navigateTo("page-movie-selection");
}

// --- NAVIGATION & ROUTING ---
function navigateTo(pageId) {
  state.currentPage = pageId;
  
  // Dynamic refresh of page list in case new elements are in DOM
  elements.pages = document.querySelectorAll(".page-view");
  
  // Update Navbar Active Link state
  elements.navLinks.forEach(link => {
    link.classList.remove("active");
  });
  
  // Clear active navbar action highlights
  const navPromo = document.getElementById("nav-promo-link");
  const navLogin = document.getElementById("nav-login-link");
  const navFastTicket = document.getElementById("nav-fast-ticket-btn");
  
  if (navPromo) navPromo.classList.remove("active");
  if (navLogin) navLogin.classList.remove("active");
  if (navFastTicket) navFastTicket.classList.remove("active");
  
  if (pageId === "page-movie-selection") {
    elements.linkHome.classList.add("active");
    elements.linkBooking.classList.add("active");
  } else if (pageId === "page-seat-selection" || pageId === "page-booking-form" || pageId === "page-booking-confirmation") {
    elements.linkBooking.classList.add("active");
  } else if (pageId === "page-admin-panel") {
    elements.linkAdmin.classList.add("active");
  } else if (pageId === "page-promotions") {
    if (navPromo) navPromo.classList.add("active");
  } else if (pageId === "page-user-login" || pageId === "page-user-profile") {
    if (navLogin) navLogin.classList.add("active");
  } else if (pageId === "page-fast-ticket") {
    if (navFastTicket) navFastTicket.classList.add("active");
  }

  // Transitions using cross-fade logic
  elements.pages.forEach(page => {
    if (page.id === pageId) {
      page.style.display = "block";
      // Flush rendering
      page.offsetHeight; 
      page.classList.add("active");
    } else {
      page.classList.remove("active");
      page.style.display = "none";
    }
  });

  // Special triggers for certain views
  if (pageId === "page-admin-panel") {
    if (state.adminToken) {
      showAdminDashboard();
    } else {
      showAdminLogin();
    }
  } else if (pageId === "page-user-profile") {
    loadUserProfileHistory();
  }
}

function changeLanguage(langCode) {
  if (langCode === state.currentLang) return;
  
  state.currentLang = langCode;
  localStorage.setItem("cinemate_lang", langCode);
  
  updateLanguageSwitcherUI();
  
  // Animate page text cross-fade
  document.body.style.opacity = "0.7";
  setTimeout(() => {
    renderTranslations();
    
    // Rerender lists/views affected by translation
    if (state.currentPage === "page-movie-selection") {
      renderMoviesGrid();
    } else if (state.currentPage === "page-all-movies") {
      renderAllMoviesPage();
    } else if (state.currentPage === "page-seat-selection") {
      updateSeatSummarySidebar();
    } else if (state.currentPage === "page-booking-form") {
      renderBookingFormSummary();
    } else if (state.currentPage === "page-booking-confirmation" && state.currentBooking) {
      renderConfirmationTicket();
    } else if (state.currentPage === "page-admin-panel" && state.adminToken) {
      renderAdminBookingsTable();
      renderAdminSeatMap();
    }
    
    document.body.style.opacity = "1";
  }, 100);
}

function updateLanguageSwitcherUI() {
  if (state.currentLang === "ID") {
    elements.langBtnId.classList.add("active");
    elements.langBtnEn.classList.remove("active");
    document.documentElement.setAttribute("lang", "id");
  } else {
    elements.langBtnId.classList.remove("active");
    elements.langBtnEn.classList.add("active");
    document.documentElement.setAttribute("lang", "en");
  }
}

function renderTranslations() {
  const t = translations[state.currentLang];
  
  // Translate elements with [data-i18n] attribute
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.innerText = t[key];
    }
  });

  // Translate placeholders with [data-i18n-placeholder]
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) {
      el.setAttribute("placeholder", t[key]);
    }
  });
}

function getTranslation(key) {
  return translations[state.currentLang][key] || key;
}

// --- EVENT LISTENERS BINDING ---
function setupEventListeners() {
  // Navigation Links
  elements.linkHome.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("page-movie-selection");
  });
  elements.linkBooking.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("page-movie-selection");
  });
  elements.linkAdmin.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("page-admin-panel");
  });
  elements.langBtnId.addEventListener("click", () => changeLanguage("ID"));
  elements.langBtnEn.addEventListener("click", () => changeLanguage("EN"));

  // City Selector Dropdown
  elements.headerCitySelect.addEventListener("change", (e) => {
    const selectedCity = e.target.value.toLowerCase();
    state.selectedCity = selectedCity;
    
    // Close any open showtimes modal
    closeShowtimesModal();
    
    // Clear cinema filter if it is from a different city
    if (state.selectedCinemaFilter && state.selectedCinemaFilter.city.toLowerCase() !== selectedCity) {
      state.selectedCinemaFilter = null;
      renderMoviesGrid();
    }
    
    // Refresh cinemas list
    renderCinemasList();
    
    const msg = state.currentLang === "ID" 
      ? `Kota terpilih: ${e.target.value.toUpperCase()}` 
      : `Selected city: ${e.target.value.toUpperCase()}`;
    showToast(msg, "success");
  });

  // XXI Category Tabs Replacement (4 Quick Tabs)
  const quickTabTheaters = document.getElementById("quick-tab-theaters");
  const quickTabMovies = document.getElementById("quick-tab-movies");
  const quickTabCfood = document.getElementById("quick-tab-cfood");
  const quickTabRent = document.getElementById("quick-tab-rent");
  const moviesLayoutGroups = document.getElementById("movies-layout-groups");

  if (quickTabTheaters && quickTabMovies && moviesLayoutGroups) {
    quickTabTheaters.addEventListener("click", () => {
      document.querySelectorAll(".quick-tab-btn").forEach(btn => btn.classList.remove("active"));
      quickTabTheaters.classList.add("active");
      elements.theaterInfoCard.classList.remove("hide");
      moviesLayoutGroups.classList.add("hide");
      state.activeCategory = "theaters";
      renderCinemasList();
    });

    quickTabMovies.addEventListener("click", () => {
      document.querySelectorAll(".quick-tab-btn").forEach(btn => btn.classList.remove("active"));
      quickTabMovies.classList.add("active");
      elements.theaterInfoCard.classList.add("hide");
      moviesLayoutGroups.classList.remove("hide");
      state.activeCategory = "movies";
      renderMoviesGrid();
    });
  }

  if (quickTabCfood) {
    quickTabCfood.addEventListener("click", () => {
      const banner = document.getElementById("section-cfood-banner");
      if (banner) banner.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (quickTabRent) {
    quickTabRent.addEventListener("click", () => {
      showToast(state.currentLang === "ID" ? "Fitur Sewa Tempat akan segera hadir!" : "Rent Theatre service is coming soon!", "success");
    });
  }

  // XXI Search Input Filter
  if (elements.movieSearchInput) {
    elements.movieSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      renderMoviesGrid();
    });
  }

  // Lagi Tayang Carousel Controls
  const showingPrevBtn = document.getElementById("showing-carousel-prev");
  const showingNextBtn = document.getElementById("showing-carousel-next");
  let lagiTayangScrollAmount = 0;

  // See All Showing Movies -> Go to page-all-movies
  const seeAllShowingBtn = document.getElementById("btn-see-all-showing");
  if (seeAllShowingBtn) {
    seeAllShowingBtn.addEventListener("click", () => {
      // Set state and render
      state.allMoviesFilter = "all";
      state.allMoviesSearchQuery = "";
      
      const searchInput = document.getElementById("all-movies-search-input");
      if (searchInput) searchInput.value = "";
      
      // Reset active tabs in all-movies
      document.querySelectorAll("#page-all-movies .fast-tab").forEach(tab => {
        tab.classList.remove("active");
      });
      const allTab = document.getElementById("all-movies-tab-all");
      if (allTab) allTab.classList.add("active");
      
      renderAllMoviesPage();
      navigateTo("page-all-movies");
    });
  }

  // All Movies Page back button
  const allMoviesBackBtn = document.getElementById("all-movies-back-btn");
  if (allMoviesBackBtn) {
    allMoviesBackBtn.addEventListener("click", () => {
      navigateTo("page-movie-selection");
    });
  }

  // All Movies Page category filter tabs
  const allMoviesTabs = document.querySelectorAll("#page-all-movies .fast-tab");
  allMoviesTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      allMoviesTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      state.allMoviesFilter = tab.getAttribute("data-filter") || "all";
      renderAllMoviesPage();
    });
  });

  // All Movies Page search input
  const allMoviesSearchInput = document.getElementById("all-movies-search-input");
  if (allMoviesSearchInput) {
    allMoviesSearchInput.addEventListener("input", (e) => {
      state.allMoviesSearchQuery = e.target.value.toLowerCase().trim();
      renderAllMoviesPage();
    });
  }

  // Seat selection page actions
  elements.seatBackBtn.addEventListener("click", () => {
    navigateTo("page-movie-selection");
  });
  
  elements.btnReserveSeats.addEventListener("click", () => {
    if (state.selectedSeats.length === 0) {
      showToast(getTranslation("toast_no_seats"), "error");
      return;
    }
    navigateTo("page-booking-form");
    renderBookingFormSummary();
  });

  // Booking Form actions
  elements.formBackBtn.addEventListener("click", () => {
    navigateTo("page-seat-selection");
  });

  elements.ticketBookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitBookingForm();
  });

  // Confirmation view actions
  elements.btnPrintTicket.addEventListener("click", () => {
    window.print();
  });
  elements.btnHomeReturn.addEventListener("click", () => {
    navigateTo("page-movie-selection");
  });

  // Admin login actions
  elements.adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitAdminLogin();
  });

  elements.adminLogoutBtn.addEventListener("click", () => {
    logoutAdmin();
  });

  // Admin tabs switching
  elements.adminTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      elements.adminTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetId = tab.getAttribute("data-target");
      elements.adminTabContents.forEach(content => {
        content.classList.remove("active-tab");
        if (content.id === targetId) {
          content.classList.add("active-tab");
        }
      });
      
      // Load relevant tab data
      if (targetId === "admin-bookings-tab") {
        fetchAdminBookings();
      } else if (targetId === "admin-maintenance-tab") {
        initAdminSeatMaintenance();
      }
    });
  });

  // Admin session selector change
  elements.adminSessionSelect.addEventListener("change", (e) => {
    state.adminSelectedSessionId = e.target.value;
    renderAdminSeatMap();
  });

  // Showtimes Modal close handlers
  const modalCloseBtn = document.getElementById("showtimes-modal-close");
  const modalOverlay = document.getElementById("showtimes-modal");
  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener("click", () => {
      closeShowtimesModal();
    });
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeShowtimesModal();
      }
    });
  }

  // --- NEW USER, PROMO, AND FAST TICKET BINDINGS ---
  
  // Navbar actions
  const navPromoLink = document.getElementById("nav-promo-link");
  const navLoginLink = document.getElementById("nav-login-link");
  const navFastTicketBtn = document.getElementById("nav-fast-ticket-btn");

  if (navPromoLink) {
    navPromoLink.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("page-promotions");
    });
  }

  if (navLoginLink) {
    navLoginLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (state.currentUser) {
        navigateTo("page-user-profile");
      } else {
        navigateTo("page-user-login");
      }
    });
  }

  if (navFastTicketBtn) {
    navFastTicketBtn.addEventListener("click", () => {
      navigateTo("page-fast-ticket");
      switchFastTab('retrieve');
    });
  }

  // Home promos see-all link
  const promoSeeAllLink = document.querySelector("#section-promos .see-all-link");
  if (promoSeeAllLink) {
    promoSeeAllLink.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("page-promotions");
    });
  }

  // User Login & Register tab button handlers
  const btnLoginTabSelect = document.getElementById("btn-login-tab-select");
  const btnRegisterTabSelect = document.getElementById("btn-register-tab-select");

  if (btnLoginTabSelect && btnRegisterTabSelect) {
    btnLoginTabSelect.addEventListener("click", () => switchLoginTab('login'));
    btnRegisterTabSelect.addEventListener("click", () => switchLoginTab('register'));
  }

  // Auth Forms submission handlers
  const userLoginForm = document.getElementById("user-login-form");
  const userRegisterForm = document.getElementById("user-register-form");

  if (userLoginForm) {
    userLoginForm.addEventListener("submit", handleUserLogin);
  }
  if (userRegisterForm) {
    userRegisterForm.addEventListener("submit", handleUserRegister);
  }

  // Profile Logout handler
  const btnUserLogout = document.getElementById("btn-user-logout");
  if (btnUserLogout) {
    btnUserLogout.addEventListener("click", handleUserLogout);
  }

  // Profile Empty State book now button
  const profileBookNowBtn = document.getElementById("profile-book-now-btn");
  if (profileBookNowBtn) {
    profileBookNowBtn.addEventListener("click", () => navigateTo("page-movie-selection"));
  }

  // Coupon Code application inside checkout form
  const btnApplyPromo = document.getElementById("btn-apply-promo");
  if (btnApplyPromo) {
    btnApplyPromo.addEventListener("click", applyCouponCode);
  }

  // Fast E-Ticket Retrieval form handler
  const fastRetrieveForm = document.getElementById("fast-retrieve-form");
  if (fastRetrieveForm) {
    fastRetrieveForm.addEventListener("submit", handleFastRetrieveSubmit);
  }

  // Fast Tab Switching handlers
  const btnFastTabRetrieve = document.getElementById("btn-fast-tab-retrieve");
  const btnFastTabExpress = document.getElementById("btn-fast-tab-express");

  if (btnFastTabRetrieve && btnFastTabExpress) {
    btnFastTabRetrieve.addEventListener("click", () => switchFastTab('retrieve'));
    btnFastTabExpress.addEventListener("click", () => switchFastTab('express'));
  }

  // Fast Express checkout select changes
  const expressMovieSelect = document.getElementById("express-movie-select");
  const expressSessionSelect = document.getElementById("express-session-select");
  const expressTicketQty = document.getElementById("express-ticket-qty");
  const fastExpressForm = document.getElementById("fast-express-form");

  if (expressMovieSelect) {
    expressMovieSelect.addEventListener("change", handleExpressMovieChange);
  }
  if (expressSessionSelect) {
    expressSessionSelect.addEventListener("change", handleExpressSessionOrQtyChange);
  }
  if (expressTicketQty) {
    expressTicketQty.addEventListener("change", handleExpressSessionOrQtyChange);
  }
  if (fastExpressForm) {
    fastExpressForm.addEventListener("submit", handleExpressSubmit);
  }

  // Initialize promotions copy code event listeners
  setupPromoCopyListeners();
}

// --- FETCHING DATA FROM API ---
function fetchMoviesAndSessions() {
  Promise.all([
    fetch("/api/movies").then(res => res.json()),
    fetch("/api/sessions").then(res => res.json()),
    fetch("/api/cinemas").then(res => res.json())
  ])
  .then(([moviesData, sessionsData, cinemasData]) => {
    state.movies = moviesData;
    state.sessions = sessionsData;
    state.cinemas = cinemasData;
    
    // Initialize XXI layout elements
    initHeroCarousel();
    renderMoviesGrid();
    renderCinemasList();
  })
  .catch(err => {
    console.error("Error fetching movie data:", err);
  });
}

// --- MOCK HERO CAROUSEL CONTROLLER ---
function initHeroCarousel() {
  if (!elements.carouselTrack) return;
  // Clear track and indicators
  elements.carouselTrack.innerHTML = "";
  elements.carouselIndicators.innerHTML = "";
  
  // Get active now showing movies for banners
  const bannerMovies = state.movies.filter(m => m.status === 'now_showing').slice(0, 3);
  if (bannerMovies.length === 0) return;
  
  bannerMovies.forEach((movie, index) => {
    // 1. Create slide
    const slide = document.createElement("div");
    slide.className = `carousel-slide ${index === 0 ? 'active-zoom' : ''}`;
    slide.style.transform = `translateX(${index * 100}%)`;
    
    slide.innerHTML = `
      <img src="${movie.poster_url}" alt="${movie.title}" class="carousel-img" onerror="this.src='https://via.placeholder.com/800x400/1A1D26/FFFFFF?text=Featured+Movie'">
      <div class="carousel-caption">
        <h2>${movie.title}</h2>
        <p>${movie.synopsis || ''}</p>
        <div class="carousel-btn-group">
          <button class="btn btn-primary" data-action-ticket="${movie.id}">
            <i class="fa-solid fa-ticket"></i> <span data-i18n="buy_ticket_btn">${getTranslation("buy_ticket_btn")}</span>
          </button>
        </div>
      </div>
    `;
    
    // Connect banner button to trigger showtimes drawer
    slide.querySelector("[data-action-ticket]").addEventListener("click", () => {
      const targetCard = document.getElementById(`movie-card-${movie.id}`);
      if (targetCard) {
        // Scroll to the card
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Trigger drawer opening
        setTimeout(() => {
          const buyBtn = targetCard.querySelector(".buy-ticket-btn");
          if (buyBtn) buyBtn.click();
        }, 400);
      }
    });

    elements.carouselTrack.appendChild(slide);
    
    // 2. Create indicator dot
    const indicator = document.createElement("button");
    indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
    indicator.addEventListener("click", () => {
      stopCarouselAutoplay();
      jumpToCarouselSlide(index);
      startCarouselAutoplay();
    });
    elements.carouselIndicators.appendChild(indicator);
  });
  
  state.carouselIndex = 0;
  startCarouselAutoplay();
}

function startCarouselAutoplay() {
  if (state.carouselInterval) clearInterval(state.carouselInterval);
  
  state.carouselInterval = setInterval(() => {
    navigateCarousel("next");
  }, 5000); // Cycle every 5 seconds
}

function stopCarouselAutoplay() {
  if (state.carouselInterval) {
    clearInterval(state.carouselInterval);
    state.carouselInterval = null;
  }
}

function navigateCarousel(direction) {
  const slides = document.querySelectorAll(".carousel-slide");
  if (slides.length <= 1) return;
  
  slides[state.carouselIndex].classList.remove("active-zoom");
  
  if (direction === "next") {
    state.carouselIndex = (state.carouselIndex + 1) % slides.length;
  } else {
    state.carouselIndex = (state.carouselIndex - 1 + slides.length) % slides.length;
  }
  
  updateCarouselTrack(slides);
}

function jumpToCarouselSlide(index) {
  const slides = document.querySelectorAll(".carousel-slide");
  if (slides.length <= index) return;
  
  slides[state.carouselIndex].classList.remove("active-zoom");
  state.carouselIndex = index;
  
  updateCarouselTrack(slides);
}

function updateCarouselTrack(slides) {
  // Move track slides
  slides.forEach((slide, idx) => {
    slide.style.transform = `translateX(${(idx - state.carouselIndex) * 100}%)`;
    if (idx === state.carouselIndex) {
      slide.classList.add("active-zoom");
    }
  });
  
  // Update indicator dots active state
  const indicators = document.querySelectorAll(".carousel-indicator");
  indicators.forEach((ind, idx) => {
    if (idx === state.carouselIndex) {
      ind.classList.add("active");
    } else {
      ind.classList.remove("active");
    }
  });
}

// --- PAGE 1: NOW SHOWING / MOVIE SELECTION RENDERING ---
// Helper to resolve age badge class
function getAgeClass(ageRating) {
  let ageClass = "age-su"; // default green
  const ratingClean = ageRating.toUpperCase().replace(/\s/g, "");
  if (ratingClean.includes("R13") || ratingClean.includes("13")) {
    ageClass = "age-r13";
  } else if (ratingClean.includes("D17") || ratingClean.includes("17")) {
    ageClass = "age-d17";
  } else if (ratingClean.includes("PG13") || ratingClean.includes("PG-13")) {
    ageClass = "age-pg13";
  }
  return ageClass;
}

// Helper to build movie card element
function buildMovieCard(movie, sectionName, rankIndex = 0) {
  const movieSessions = state.sessions.filter(s => s.movie_id === movie.id);
  const ageClass = getAgeClass(movie.age_rating);
  
  // Sessions list rendering for drawers
  let sessionsHTML = "";
  if (movieSessions.length > 0) {
    movieSessions.forEach(session => {
      const dateObj = new Date(session.date);
      const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
        day: 'numeric',
        month: 'short'
      });
      
      sessionsHTML += `
        <button class="session-time-btn" data-session-id="${session.id}">
          <span>${session.time}</span>
          <span class="hall-subtext">${dateStr}</span>
        </button>
      `;
    });
  } else {
    sessionsHTML = `<p class="font-sm muted-text text-center w-100 p-2">Tidak ada jadwal tayang hari ini.</p>`;
  }

  const card = document.createElement("div");
  card.className = "movie-card";
  
  // Unique ID per card in each section
  card.setAttribute("id", `movie-card-${movie.id}-${sectionName}`);

  // Badges inside poster
  let posterBadges = `<span class="age-badge ${ageClass}">${movie.age_rating}</span>`;
  
  if (sectionName === "lagi-tayang") {
    posterBadges += `<div class="rank-badge">${rankIndex}</div>`;
  } else if (sectionName === "advance-sales") {
    posterBadges += `<span class="age-badge age-su" style="left: 8px; right: auto; background-color: #2E7D32 !important; width: auto; font-size: 0.65rem;">Advance ticket sales</span>`;
  } else if (sectionName === "coming-soon") {
    posterBadges += `<span class="age-badge age-pg13" style="left: 8px; right: auto; background-color: #FFA000 !important; color: #0D0F14 !important; width: auto; font-size: 0.65rem;">Tayang: ${movie.release_date || 'Segera'}</span>`;
  }

  // Details layout
  let detailsHTML = "";
  if (sectionName === "coming-soon") {
    // Coming soon metadata
    detailsHTML = `
      <h3 class="movie-card-title" title="${movie.title}">${movie.title}</h3>
      <div class="movie-card-metadata">
        <span class="tech-badge-sm">2D</span>
        <span class="duration-text-sm"><i class="fa-regular fa-clock"></i> ${movie.duration_minutes}m</span>
      </div>
      <div class="coming-soon-badge-label" style="background-color: rgba(255, 160, 0, 0.1); border-color: rgba(255, 160, 0, 0.2); color: #FFA000; margin-top: 0.75rem;">
        Tayang: ${movie.release_date || 'Segera'}
      </div>
    `;
  } else {
    // Now playing card details
    let buyBtnHTML = "";
    if (movie.status === "now_showing") {
      buyBtnHTML = `
        <button class="buy-ticket-btn" id="buy-btn-${movie.id}-${sectionName}">
          <i class="fa-solid fa-ticket"></i>
          <span data-i18n="buy_ticket_btn">${getTranslation("buy_ticket_btn")}</span>
        </button>
      `;
    } else {
      buyBtnHTML = `
        <div class="coming-soon-badge-label">
          ${getTranslation("coming_soon_label")}
        </div>
      `;
    }

    detailsHTML = `
      <h3 class="movie-card-title" title="${movie.title}">${movie.title}</h3>
      <div class="movie-card-metadata">
        <span class="age-badge-sm ${ageClass}">${movie.age_rating}</span>
        <span class="tech-badge-sm">2D</span>
        <span class="duration-text-sm"><i class="fa-regular fa-clock"></i> ${movie.duration_minutes}m</span>
      </div>
      <div class="movie-card-action-wrapper">
        ${buyBtnHTML}
      </div>
    `;
  }

  card.innerHTML = `
    <div class="movie-poster-wrapper">
      <img src="${movie.poster_url}" alt="${movie.title}" class="movie-poster" onerror="this.src='https://via.placeholder.com/400x600/1A1D26/FFFFFF?text=No+Poster'">
      ${posterBadges}
    </div>
    <div class="movie-details-content">
      ${detailsHTML}
    </div>
  `;

  // Click handler to open showtimes modal
  if (movie.status === "now_showing" && sectionName !== "coming-soon") {
    const buyBtn = card.querySelector(`#buy-btn-${movie.id}-${sectionName}`);
    if (buyBtn) {
      buyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openShowtimesModal(movie);
      });
    }
  }

  return card;
}

// --- PAGE 1: NOW SHOWING / MOVIE SELECTION RENDERING ---
function renderMoviesGrid() {
  const lagiTayangContainer = document.getElementById("lagi-tayang-container");
  const advanceSalesContainer = document.getElementById("advance-sales-container");
  const comingSoonContainer = document.getElementById("coming-soon-container");
  
  if (!lagiTayangContainer || !advanceSalesContainer || !comingSoonContainer) return;

  lagiTayangContainer.innerHTML = "";
  advanceSalesContainer.innerHTML = "";
  comingSoonContainer.innerHTML = "";

  // Dynamic filter banner setup
  const layoutGroups = document.getElementById("movies-layout-groups");
  if (layoutGroups) {
    let filterBanner = document.getElementById("cinema-filter-banner");
    if (state.selectedCinemaFilter) {
      if (!filterBanner) {
        filterBanner = document.createElement("div");
        filterBanner.id = "cinema-filter-banner";
        filterBanner.className = "card mb-4";
        filterBanner.style.background = "rgba(245, 166, 35, 0.1)";
        filterBanner.style.borderColor = "var(--color-gold)";
        filterBanner.style.display = "flex";
        filterBanner.style.justifyContent = "space-between";
        filterBanner.style.alignItems = "center";
        filterBanner.style.padding = "1rem 1.5rem";
        filterBanner.style.borderRadius = "var(--border-radius-md)";
        filterBanner.style.border = "1px solid var(--color-gold)";
        layoutGroups.insertBefore(filterBanner, layoutGroups.firstChild);
      }
      
      filterBanner.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="gold-text" style="font-weight: 600;"><i class="fa-solid fa-filter"></i> Filter Bioskop Aktif:</span>
          <span>${state.selectedCinemaFilter.name}</span>
        </div>
        <button class="btn btn-outline btn-sm" id="btn-clear-cinema-filter" style="padding: 4px 12px; font-size: 0.8rem; height: auto;">
          <i class="fa-solid fa-xmark"></i> Hapus Filter
        </button>
      `;
      
      document.getElementById("btn-clear-cinema-filter").addEventListener("click", () => {
        state.selectedCinemaFilter = null;
        renderMoviesGrid();
      });
    } else {
      if (filterBanner) {
        filterBanner.remove();
      }
    }
  }

  // 1. Render NOW SHOWING
  let showingMovies = state.movies.filter(m => m.status === 'now_showing');
  if (state.selectedCinemaFilter) {
    showingMovies = showingMovies.filter(movie => 
      state.sessions.some(s => s.movie_id === movie.id && s.cinema_id === state.selectedCinemaFilter.id)
    );
  }

  const filteredShowing = showingMovies.filter(movie => 
    movie.title.toLowerCase().includes(state.searchQuery) ||
    movie.genre.toLowerCase().includes(state.searchQuery)
  );

  if (filteredShowing.length === 0) {
    lagiTayangContainer.innerHTML = `
      <div class="empty-state text-center p-5 w-100">
        <i class="fa-solid fa-film empty-icon"></i>
        <p>${state.currentLang === 'ID' ? 'Tidak ada film ditemukan.' : 'No movies found.'}</p>
      </div>
    `;
  } else {
    // Render the movies in the horizontal carousel track
    filteredShowing.forEach((movie, index) => {
      const card = buildMovieCard(movie, "lagi-tayang", index + 1);
      lagiTayangContainer.appendChild(card);
    });
  }

  // 2. Render ADVANCE SALES
  let advanceMovies = state.movies.filter(m => m.advance_sales === true);
  if (state.selectedCinemaFilter) {
    advanceMovies = advanceMovies.filter(movie => 
      state.sessions.some(s => s.movie_id === movie.id && s.cinema_id === state.selectedCinemaFilter.id)
    );
  }

  const filteredAdvance = advanceMovies.filter(movie =>
    movie.title.toLowerCase().includes(state.searchQuery) ||
    movie.genre.toLowerCase().includes(state.searchQuery)
  );

  if (filteredAdvance.length === 0) {
    advanceSalesContainer.innerHTML = `
      <div class="empty-state text-center p-3 w-100">
        <p>${state.currentLang === 'ID' ? 'Tidak ada film.' : 'No movies.'}</p>
      </div>
    `;
  } else {
    filteredAdvance.forEach(movie => {
      const card = buildMovieCard(movie, "advance-sales");
      advanceSalesContainer.appendChild(card);
    });
  }

  // 3. Render COMING SOON
  const comingSoonMovies = state.movies.filter(m => m.status === 'upcoming');
  const filteredComing = comingSoonMovies.filter(movie =>
    movie.title.toLowerCase().includes(state.searchQuery) ||
    movie.genre.toLowerCase().includes(state.searchQuery)
  );

  if (filteredComing.length === 0) {
    comingSoonContainer.innerHTML = `
      <div class="empty-state text-center p-3 w-100">
        <p>${state.currentLang === 'ID' ? 'Tidak ada film.' : 'No movies.'}</p>
      </div>
    `;
  } else {
    filteredComing.forEach(movie => {
      const card = buildMovieCard(movie, "coming-soon");
      comingSoonContainer.appendChild(card);
    });
  }
}

// --- PAGE 2: SEAT SELECTION LOGIC ---
function startSeatSelection(movieId, sessionId) {
  const movie = state.movies.find(m => m.id === movieId);
  const session = state.sessions.find(s => s.id === sessionId);
  
  if (!movie || !session) return;
  
  state.selectedMovie = movie;
  state.selectedSession = session;
  state.selectedSeats = [];
  
  // Format details for the top header bar
  elements.seatMovieTitle.innerText = movie.title;
  const dateObj = new Date(session.date);
  const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  elements.seatSessionInfo.innerHTML = `${session.hall_name} &bull; ${dateStr}, <strong class="teal-text">${session.time}</strong>`;

  // Fetch seats availability from database
  fetch(`/api/seats?session_id=${sessionId}`)
    .then(res => res.json())
    .then(seats => {
      state.seatsData = seats;
      renderSeatMap();
      updateSeatSummarySidebar();
      navigateTo("page-seat-selection");
    })
    .catch(err => {
      console.error("Error fetching seats data:", err);
    });
}

function renderSeatMap() {
  elements.seatRowsContainer.innerHTML = "";
  elements.seatColumnsHeaderTop.innerHTML = "";
  elements.seatColumnsHeaderBottom.innerHTML = "";
  
  // Render column headers top and bottom (1 to 25 with aisle gap)
  const headerFragments = document.createDocumentFragment();
  for (let c = 1; c <= 25; c++) {
    const colLabel = document.createElement("div");
    colLabel.className = "column-num-label";
    colLabel.innerText = c;
    headerFragments.appendChild(colLabel);
    
    // Insert spacing for the center aisle after column 12
    if (c === 12) {
      const spacer = document.createElement("div");
      spacer.className = "column-num-label aisle-label-spacer";
      headerFragments.appendChild(spacer);
    }
  }
  
  elements.seatColumnsHeaderTop.appendChild(headerFragments.cloneNode(true));
  elements.seatColumnsHeaderBottom.appendChild(headerFragments);

  // Group seats by row to render rows A-O
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
  
  rows.forEach(rowLetter => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "seat-row";
    
    // Left row letter label
    const labelSpan = document.createElement("span");
    labelSpan.className = "row-letter-label";
    labelSpan.innerText = rowLetter;
    rowDiv.appendChild(labelSpan);
    
    // Render the 25 seats for this row
    for (let c = 1; c <= 25; c++) {
      const seat = state.seatsData.find(s => s.row === rowLetter && s.number === c);
      
      const seatBtn = document.createElement("button");
      seatBtn.className = "seat-btn";
      
      if (seat) {
        seatBtn.classList.add(seat.status);
        if (seat.tier === 'vip') {
          seatBtn.classList.add('vip');
        }
        
        // Detailed tooltip for accessibility
        const tierName = getTranslation(`tier_${seat.tier}`);
        const statusName = getTranslation(`seat_${seat.status}`);
        const priceFormatted = `Rp ${seat.price.toLocaleString('id-ID')}`;
        seatBtn.setAttribute("data-label", `${rowLetter}-${c} (${tierName}) - ${priceFormatted}`);
        seatBtn.setAttribute("id", `seat-elem-${seat.id}`);
        
        // Disabled attributes based on state
        if (seat.status === 'booked' || seat.status === 'maintenance') {
          seatBtn.setAttribute("disabled", "true");
        } else {
          // Available - Click handler
          seatBtn.classList.add('available');
          seatBtn.addEventListener("click", () => handleSeatClick(seat, seatBtn));
        }
      }
      
      rowDiv.appendChild(seatBtn);
      
      // Aisle gap spacer after column 12
      if (c === 12) {
        const gapDiv = document.createElement("div");
        gapDiv.className = "aisle-gap";
        rowDiv.appendChild(gapDiv);
      }
    }
    
    elements.seatRowsContainer.appendChild(rowDiv);
  });
}

function handleSeatClick(seat, seatBtn) {
  const index = state.selectedSeats.findIndex(s => s.id === seat.id);
  
  if (index > -1) {
    // Already selected, remove it
    state.selectedSeats.splice(index, 1);
    seatBtn.classList.remove("selected");
  } else {
    // Attempting to select new seat
    if (state.selectedSeats.length >= 8) {
      showToast(getTranslation("toast_max_seats"), "error");
      elements.seatLimitWarning.classList.remove("hide");
      return;
    }
    
    state.selectedSeats.push(seat);
    seatBtn.classList.add("selected");
  }
  
  // Hide/Show limit warning text
  if (state.selectedSeats.length < 8) {
    elements.seatLimitWarning.classList.add("hide");
  } else {
    elements.seatLimitWarning.classList.remove("hide");
  }
  
  updateSeatSummarySidebar();
}

function updateSeatSummarySidebar() {
  elements.summaryMovieTitle.innerText = state.selectedMovie ? state.selectedMovie.title : "-";
  
  if (state.selectedSession) {
    const dateObj = new Date(state.selectedSession.date);
    const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
      day: 'numeric',
      month: 'short'
    });
    elements.summarySessionInfo.innerText = `${dateStr} &bull; ${state.selectedSession.time} (${state.selectedSession.hall_name})`;
  } else {
    elements.summarySessionInfo.innerText = "-";
  }

  // Selected seats listing
  if (state.selectedSeats.length > 0) {
    const list = state.selectedSeats.map(s => `${s.row}-${s.number}`).join(", ");
    elements.summarySelectedSeats.innerText = list;
    
    // Calculate total price
    let total = 0;
    state.selectedSeats.forEach(s => total += s.price);
    elements.summaryTotalPrice.innerText = `Rp ${total.toLocaleString('id-ID')}`;
    
    elements.btnReserveSeats.removeAttribute("disabled");
  } else {
    elements.summarySelectedSeats.innerText = "-";
    elements.summaryTotalPrice.innerText = "Rp 0";
    elements.btnReserveSeats.setAttribute("disabled", "true");
  }
}

// --- PAGE 3: BOOKING FORM LOGIC ---
function renderBookingFormSummary() {
  elements.formMovieTitle.innerText = state.selectedMovie.title;
  
  const dateObj = new Date(state.selectedSession.date);
  const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  elements.formSessionInfo.innerHTML = `${state.selectedSession.hall_name} &bull; ${dateStr}, <strong class="teal-text">${state.selectedSession.time}</strong>`;
  
  // Seat listings
  const seatsList = state.selectedSeats.map(s => `${s.row}-${s.number}`).join(", ");
  elements.formSelectedSeats.innerText = seatsList;
  
  // Total
  let total = 0;
  state.selectedSeats.forEach(s => total += s.price);
  elements.formTotalPrice.innerText = `Rp ${total.toLocaleString('id-ID')}`;

  // Hide coupon visual modifications initially
  state.activePromo = null;
  state.promoDiscount = 0;
  const statusText = document.getElementById("promo-status-text");
  if (statusText) statusText.classList.add("hide");
  const promoInput = document.getElementById("input-promo");
  if (promoInput) promoInput.value = "";
  
  const origPriceRow = document.getElementById("form-original-price-row");
  const discRow = document.getElementById("form-discount-row");
  if (origPriceRow) origPriceRow.classList.add("hide");
  if (discRow) discRow.classList.add("hide");

  // Pre-fill user data if logged in
  if (state.currentUser) {
    elements.inputName.value = state.currentUser.name;
    elements.inputEmail.value = state.currentUser.email;
    elements.inputPhone.value = state.currentUser.phone;
  }
}

function submitBookingForm() {
  const customerName = elements.inputName.value.trim();
  const email = elements.inputEmail.value.trim();
  const phone = elements.inputPhone.value.trim();
  
  if (!customerName || !email || !phone) return;

  const payload = {
    customer_name: customerName,
    email: email,
    phone: phone,
    session_id: state.selectedSession.id,
    seat_ids: state.selectedSeats.map(s => s.id),
    promo_code: state.activePromo
  };

  // Submit via API
  fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(res => {
    if (!res.ok) {
      return res.json().then(data => { throw new Error(data.error || "Submission failed"); });
    }
    return res.json();
  })
  .then(booking => {
    // Success
    state.currentBooking = booking;
    
    // Clear forms and state
    elements.ticketBookingForm.reset();
    state.selectedSeats = [];

    // Reset active promos
    state.activePromo = null;
    state.promoDiscount = 0;
    
    showToast(getTranslation("toast_booking_success"), "success");
    
    // Load confirmation ticket page
    renderConfirmationTicket();
    navigateTo("page-booking-confirmation");
  })
  .catch(err => {
    console.error("Booking submission error:", err);
    showToast(err.message, "error");
  });
}

// --- PAGE 4: BOOKING CONFIRMATION ---
function renderConfirmationTicket() {
  const booking = state.currentBooking;
  if (!booking) return;

  elements.ticketBookingCode.innerText = booking.booking_code;
  elements.ticketBarcodeNum.innerText = booking.booking_code.replace(/-/g, '');
  
  // Get session & movie matching details
  const movie = state.selectedMovie || state.movies[0]; // fallback
  const session = state.selectedSession || state.sessions[0]; // fallback
  
  elements.ticketMovieTitle.innerText = movie.title;
  elements.ticketMovieGenre.innerText = `${movie.genre} &bull; ${movie.duration_minutes} Mins &bull; ${movie.age_rating}`;
  
  const dateObj = new Date(session.date);
  const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  elements.ticketSessionTime.innerText = `${dateStr}, ${session.time}`;
  elements.ticketSessionHall.innerText = session.hall_name;
  
  // Format Seat display
  // Booking seat IDs are e.g. "session_1-A-1". Extract the Row-Num details
  const seatLabels = booking.seat_ids.map(id => {
    const parts = id.split('-');
    return `${parts[1]}-${parts[2]}`;
  }).join(", ");
  
  elements.ticketSeats.innerText = seatLabels;
  elements.ticketCustomerName.innerText = booking.customer_name;
  elements.ticketCustomerPhone.innerText = booking.phone;
  elements.ticketTotalPrice.innerText = `Rp ${booking.total_amount.toLocaleString('id-ID')}`;

  // Status Badge Rendering
  elements.ticketStatus.innerText = getTranslation(`booking_status_${booking.status}`);
  elements.ticketStatus.className = `status-badge status-${booking.status}`;

  // Expiry Date rules
  if (booking.expiry_date) {
    const expObj = new Date(booking.expiry_date);
    elements.ticketExpiryDate.innerText = expObj.toLocaleString(state.currentLang === "ID" ? "id-ID" : "en-US", {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
    elements.ticketExpiryDate.className = "ticket-value-sm red-text";
  } else {
    elements.ticketExpiryDate.innerText = getTranslation("expiry_pending");
    elements.ticketExpiryDate.className = "ticket-value-sm gold-text";
  }
}

// --- PAGE 5: ADMIN LOGIN LOGIC ---
function showAdminLogin() {
  elements.adminLoginWrapper.classList.remove("hide");
  elements.adminDashboardWrapper.classList.add("hide");
  elements.adminLoginError.classList.add("hide");
}

function showAdminDashboard() {
  elements.adminLoginWrapper.classList.add("hide");
  elements.adminDashboardWrapper.classList.remove("hide");
  
  // Load bookings and set default active tab
  fetchAdminBookings();
}

function submitAdminLogin() {
  const username = elements.adminUsernameInput.value.trim();
  const password = elements.adminPasswordInput.value;
  
  fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Invalid credentials");
    }
    return res.json();
  })
  .then(data => {
    state.adminToken = data.token;
    localStorage.setItem("cinemate_admin_token", data.token);
    elements.adminLoginForm.reset();
    showToast(getTranslation("toast_admin_login_success"), "success");
    showAdminDashboard();
  })
  .catch(err => {
    console.error("Admin Login Failed:", err);
    elements.adminLoginError.classList.remove("hide");
    showToast(getTranslation("toast_admin_login_failed"), "error");
  });
}

function logoutAdmin() {
  state.adminToken = null;
  localStorage.removeItem("cinemate_admin_token");
  showAdminLogin();
}

// --- ADMIN DASHBOARD - TAB 1: MANAGE BOOKINGS ---
function fetchAdminBookings() {
  if (!state.adminToken) return;

  fetch("/api/admin/bookings", {
    headers: { "Authorization": `Bearer ${state.adminToken}` }
  })
  .then(res => {
    if (res.status === 401) {
      logoutAdmin();
      showToast(getTranslation("toast_session_expired"), "error");
      throw new Error("Unauthorized");
    }
    return res.json();
  })
  .then(bookings => {
    state.adminBookings = bookings;
    renderAdminBookingsTable();
  })
  .catch(err => {
    console.error("Error fetching admin bookings:", err);
  });
}

function renderAdminBookingsTable() {
  elements.adminBookingsTbody.innerHTML = "";
  
  if (state.adminBookings.length === 0) {
    elements.adminBookingsEmpty.classList.remove("hide");
    return;
  }
  
  elements.adminBookingsEmpty.classList.add("hide");

  // Sort bookings so newest are at the top
  const sortedBookings = [...state.adminBookings].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  sortedBookings.forEach(booking => {
    const tr = document.createElement("tr");
    
    // Check if Booking is expired + still Pending -> highlight red row
    let isExpiredPending = false;
    if (booking.status === 'pending' && booking.expiry_date) {
      const expiryTime = new Date(booking.expiry_date).getTime();
      const currentTime = new Date().getTime(); // Context is 2026-06-14T20:02:40+07:00
      if (expiryTime < currentTime) {
        isExpiredPending = true;
        tr.classList.add("expired-pending-row");
      }
    }

    // Resolve session & movie details for list display
    const session = state.sessions.find(s => s.id === booking.session_id);
    const movie = session ? state.movies.find(m => m.id === session.movie_id) : null;
    const movieTitle = movie ? movie.title : "Unknown Movie";
    
    let dateStr = "";
    if (session) {
      const sDate = new Date(session.date);
      dateStr = `${sDate.getDate()}/${sDate.getMonth() + 1} @ ${session.time}`;
    }

    // Seats label list extraction
    const seatsFormatted = booking.seat_ids.map(id => id.split('-').slice(1).join('-')).join(", ");
    
    // Calculate total price formatted
    const priceFormatted = `Rp ${booking.total_amount.toLocaleString('id-ID')}`;

    // Expiry Date input or value. Format to datetime-local friendly string (YYYY-MM-DDThh:mm)
    let expiryVal = "";
    if (booking.expiry_date) {
      const expDateObj = new Date(booking.expiry_date);
      // Adjust offset for input datetime-local rendering (local time)
      const tzOffset = expDateObj.getTimezoneOffset() * 60000;
      const localISOTime = (new Date(expDateObj.getTime() - tzOffset)).toISOString().slice(0, 16);
      expiryVal = localISOTime;
    }

    tr.innerHTML = `
      <td><strong class="font-mono">${booking.booking_code}</strong></td>
      <td>
        <div>${booking.customer_name}</div>
        <div class="font-sm muted-text">${booking.phone}</div>
      </td>
      <td>
        <div>${movieTitle}</div>
        <div class="font-sm muted-text">${dateStr} (${session ? session.hall_name : ''})</div>
      </td>
      <td><span class="font-mono teal-text">${seatsFormatted}</span></td>
      <td><strong class="font-mono">${priceFormatted}</strong></td>
      <td>
        <select class="admin-select-sm" data-booking-id="${booking.id}" id="admin-status-select-${booking.id}">
          <option value="pending" ${booking.status === 'pending' ? 'selected' : ''} data-i18n="booking_status_pending">${getTranslation("booking_status_pending")}</option>
          <option value="confirmed" ${booking.status === 'confirmed' ? 'selected' : ''} data-i18n="booking_status_confirmed">${getTranslation("booking_status_confirmed")}</option>
          <option value="cancelled" ${booking.status === 'cancelled' ? 'selected' : ''} data-i18n="booking_status_cancelled">${getTranslation("booking_status_cancelled")}</option>
        </select>
      </td>
      <td>
        <div class="admin-inline-group">
          <input type="datetime-local" class="admin-input-sm" id="admin-expiry-input-${booking.id}" value="${expiryVal}">
        </div>
      </td>
      <td>
        <button class="btn-icon btn-save-action" title="Save Expiry and Status" data-booking-id="${booking.id}">
          <i class="fa-solid fa-floppy-disk"></i>
        </button>
      </td>
    `;

    // Dropdown change list trigger (autosaves or updates on save click)
    // To make it very robust, we save BOTH changes when the save button icon is clicked!
    tr.querySelector(".btn-save-action").addEventListener("click", () => {
      saveBookingChanges(booking.id);
    });

    elements.adminBookingsTbody.appendChild(tr);
  });
}

function saveBookingChanges(bookingId) {
  const statusSelect = document.getElementById(`admin-status-select-${bookingId}`);
  const expiryInput = document.getElementById(`admin-expiry-input-${bookingId}`);
  
  if (!statusSelect || !expiryInput) return;
  
  const newStatus = statusSelect.value;
  let newExpiryVal = expiryInput.value;
  let expiryDatePayload = null;
  
  if (newExpiryVal) {
    expiryDatePayload = new Date(newExpiryVal).toISOString();
  }

  // Execute saves in parallel
  Promise.all([
    // 1. Save Status
    fetch(`/api/admin/bookings/${bookingId}/status`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${state.adminToken}`
      },
      body: JSON.stringify({ status: newStatus })
    }).then(res => res.json()),
    
    // 2. Save Expiry
    fetch(`/api/admin/bookings/${bookingId}/expiry`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${state.adminToken}`
      },
      body: JSON.stringify({ expiry_date: expiryDatePayload })
    }).then(res => res.json())
  ])
  .then(([updatedStatus, updatedExpiry]) => {
    showToast(getTranslation("toast_status_updated"), "success");
    // Reload bookings table
    fetchAdminBookings();
  })
  .catch(err => {
    console.error("Error saving booking updates:", err);
    showToast("Error updating booking details.", "error");
  });
}

// --- ADMIN DASHBOARD - TAB 2: SEAT MAINTENANCE LOGIC ---
function initAdminSeatMaintenance() {
  if (state.sessions.length === 0) return;
  
  // Populate sessions dropdown
  elements.adminSessionSelect.innerHTML = "";
  
  state.sessions.forEach(session => {
    const movie = state.movies.find(m => m.id === session.movie_id);
    const title = movie ? movie.title : "Movie";
    
    const dateObj = new Date(session.date);
    const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
      day: 'numeric',
      month: 'short'
    });
    
    const option = document.createElement("option");
    option.value = session.id;
    option.innerText = `${title} (${dateStr} - ${session.time}) - ${session.hall_name}`;
    elements.adminSessionSelect.appendChild(option);
  });
  
  // Select first session by default
  state.adminSelectedSessionId = elements.adminSessionSelect.value;
  renderAdminSeatMap();
}

function renderAdminSeatMap() {
  elements.adminSeatRowsContainer.innerHTML = "";
  elements.adminSeatColumnsHeaderTop.innerHTML = "";
  elements.adminSeatColumnsHeaderBottom.innerHTML = "";
  
  const sessionId = state.adminSelectedSessionId;
  if (!sessionId) return;
  
  // Fetch seats data from API
  fetch(`/api/seats?session_id=${sessionId}`)
    .then(res => res.json())
    .then(seats => {
      // 1. Column headers
      const headerFragments = document.createDocumentFragment();
      for (let c = 1; c <= 25; c++) {
        const colLabel = document.createElement("div");
        colLabel.className = "column-num-label";
        colLabel.innerText = c;
        headerFragments.appendChild(colLabel);
        
        if (c === 12) {
          const spacer = document.createElement("div");
          spacer.className = "column-num-label aisle-label-spacer";
          headerFragments.appendChild(spacer);
        }
      }
      elements.adminSeatColumnsHeaderTop.appendChild(headerFragments.cloneNode(true));
      elements.adminSeatColumnsHeaderBottom.appendChild(headerFragments);
      
      // 2. Row rows
      const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
      
      rows.forEach(rowLetter => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "seat-row";
        
        const labelSpan = document.createElement("span");
        labelSpan.className = "row-letter-label";
        labelSpan.innerText = rowLetter;
        rowDiv.appendChild(labelSpan);
        
        for (let c = 1; c <= 25; c++) {
          const seat = seats.find(s => s.row === rowLetter && s.number === c);
          
          const seatBtn = document.createElement("button");
          seatBtn.className = "seat-btn";
          
          if (seat) {
            seatBtn.classList.add(seat.status);
            if (seat.tier === 'vip') {
              seatBtn.classList.add('vip');
            }
            
            const tierName = getTranslation(`tier_${seat.tier}`);
            const statusName = getTranslation(`seat_${seat.status}`);
            seatBtn.setAttribute("data-label", `${rowLetter}-${c} (${tierName}) - ${statusName}`);
            
            // Interaction logic for Admin
            // Admin can only toggle seat to maintenance if it is 'available' OR 'maintenance'
            // If it is 'booked', we shouldn't allow it without warnings (or keep disabled)
            if (seat.status === 'booked') {
              seatBtn.setAttribute("disabled", "true");
            } else {
              seatBtn.addEventListener("click", () => toggleSeatMaintenance(seat.id, seat.status === 'maintenance'));
            }
          }
          
          rowDiv.appendChild(seatBtn);
          
          if (c === 12) {
            const gapDiv = document.createElement("div");
            gapDiv.className = "aisle-gap";
            rowDiv.appendChild(gapDiv);
          }
        }
        
        elements.adminSeatRowsContainer.appendChild(rowDiv);
      });
    })
    .catch(err => {
      console.error("Error loading admin seat map:", err);
    });
}

function toggleSeatMaintenance(seatId, isCurrentlyMaintenance) {
  if (!state.adminToken) return;

  fetch("/api/admin/seats/maintenance", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${state.adminToken}`
    },
    body: JSON.stringify({
      seat_id: seatId,
      is_maintenance: !isCurrentlyMaintenance
    })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Failed to toggle seat maintenance");
    }
    return res.json();
  })
  .then(() => {
    showToast(getTranslation("toast_maintenance_updated"), "success");
    // Reload seat map
    renderAdminSeatMap();
  })
  .catch(err => {
    console.error("Error toggling seat maintenance:", err);
    showToast("Error updating seat maintenance state.", "error");
  });
}

// --- UTILITIES: TOAST NOTIFICATIONS ---
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type === "error" ? "toast-error" : ""}`;
  
  const iconClass = type === "error" ? "fa-solid fa-circle-exclamation" : "fa-solid fa-circle-check";
  
  toast.innerHTML = `
    <i class="${iconClass} toast-icon"></i>
    <span class="toast-message">${message}</span>
  `;
  
  elements.toastContainer.appendChild(toast);
  
  // Trigger animations
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  // Remove toast after 3.5s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// --- SHOWTIMES MODAL CONTROLLER (CINEMA XXI STYLE) ---
function openShowtimesModal(movie) {
  const modal = document.getElementById("showtimes-modal");
  const poster = document.getElementById("modal-movie-poster");
  const title = document.getElementById("modal-movie-title");
  const age = document.getElementById("modal-movie-age");
  const genre = document.getElementById("modal-movie-genre");
  const duration = document.getElementById("modal-movie-duration");
  const studiosContainer = document.getElementById("modal-studios-container");

  if (!modal || !studiosContainer) return;

  // Set movie details
  poster.src = movie.poster_url;
  poster.alt = movie.title;
  title.innerText = movie.title;
  age.innerText = movie.age_rating;
  
  // Resolve class for rating color
  let ageClass = "age-su";
  const ratingClean = movie.age_rating.toUpperCase().replace(/\s/g, "");
  if (ratingClean.includes("R13") || ratingClean.includes("13")) {
    ageClass = "age-r13";
  } else if (ratingClean.includes("D17") || ratingClean.includes("17")) {
    ageClass = "age-d17";
  } else if (ratingClean.includes("PG13") || ratingClean.includes("PG-13")) {
    ageClass = "age-pg13";
  }
  age.className = `age-badge ${ageClass}`;
  
  genre.innerText = movie.genre;
  duration.innerText = movie.duration_minutes;

  // Render sessions grouped by Cinema in selected city
  studiosContainer.innerHTML = "";
  
  const movieSessions = state.sessions.filter(s => {
    if (s.movie_id !== movie.id) return false;
    const cinema = state.cinemas.find(c => c.id === s.cinema_id);
    return cinema && cinema.city.toLowerCase() === state.selectedCity.toLowerCase();
  });

  if (movieSessions.length > 0) {
    // Group by cinema_id
    const sessionsByCinema = {};
    movieSessions.forEach(session => {
      if (!sessionsByCinema[session.cinema_id]) {
        sessionsByCinema[session.cinema_id] = [];
      }
      sessionsByCinema[session.cinema_id].push(session);
    });

    Object.keys(sessionsByCinema).forEach(cinemaId => {
      const cinema = state.cinemas.find(c => c.id === cinemaId);
      if (!cinema) return;

      const sessions = sessionsByCinema[cinemaId];
      const studioGroup = document.createElement("div");
      studioGroup.className = "studio-group";

      // Sort sessions by time
      sessions.sort((a, b) => a.time.localeCompare(b.time));

      let showtimesHTML = "";
      sessions.forEach(session => {
        const dateObj = new Date(session.date);
        const dateStr = dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
          day: 'numeric',
          month: 'short'
        });

        showtimesHTML += `
          <button class="session-time-btn" data-session-id="${session.id}">
            <span>${session.time}</span>
            <span class="hall-subtext">${dateStr} (${session.hall_name})</span>
          </button>
        `;
      });

      studioGroup.innerHTML = `
        <div class="studio-name-header">
          <i class="fa-solid fa-hotel" style="color: var(--color-gold);"></i> ${cinema.name}
          <div class="font-sm muted-text" style="font-weight: normal; margin-top: 2px; text-transform: none;">${cinema.address}</div>
        </div>
        <div class="studio-showtimes-grid">
          ${showtimesHTML}
        </div>
      `;

      // Set event listeners on buttons inside the group
      studioGroup.querySelectorAll(".session-time-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const sessionId = btn.getAttribute("data-session-id");
          closeShowtimesModal();
          startSeatSelection(movie.id, sessionId);
        });
      });

      studiosContainer.appendChild(studioGroup);
    });
  } else {
    const emptyMsg = state.currentLang === "ID" 
      ? `Tidak ada jadwal tayang untuk film ini di ${state.selectedCity.toUpperCase()} hari ini.` 
      : `No showtimes available for this movie in ${state.selectedCity.toUpperCase()} today.`;
    studiosContainer.innerHTML = `<p class="font-sm muted-text text-center w-100 p-3">${emptyMsg}</p>`;
  }

  // Show modal with animation
  modal.classList.remove("hide");
  modal.offsetHeight; // force reflow
  modal.classList.add("show");
}

function closeShowtimesModal() {
  const modal = document.getElementById("showtimes-modal");
  if (!modal) return;
  modal.classList.remove("show");
  setTimeout(() => {
    modal.classList.add("hide");
  }, 300);
}

// --- USER AUTHENTICATION UI & LOGIC ---

function switchLoginTab(tab) {
  const btnLogin = document.getElementById("btn-login-tab-select");
  const btnRegister = document.getElementById("btn-register-tab-select");
  const loginWrapper = document.getElementById("login-form-wrapper");
  const registerWrapper = document.getElementById("register-form-wrapper");

  if (!btnLogin || !btnRegister) return;

  if (tab === 'login') {
    btnLogin.classList.add("active");
    btnRegister.classList.remove("active");
    loginWrapper.classList.remove("hide");
    registerWrapper.classList.add("hide");
  } else {
    btnLogin.classList.remove("active");
    btnRegister.classList.add("active");
    loginWrapper.classList.add("hide");
    registerWrapper.classList.remove("hide");
  }
}

// Bind to window so inline triggers work
window.switchLoginTab = switchLoginTab;

function updateUserNavbarUI() {
  const loginLinkSpan = document.querySelector("#nav-login-link span");
  const loginLinkIcon = document.querySelector("#nav-login-link i");
  if (!loginLinkSpan) return;
  
  if (state.currentUser) {
    loginLinkSpan.innerText = state.currentUser.name;
    loginLinkIcon.className = "fa-solid fa-circle-user teal-text";
  } else {
    loginLinkSpan.innerText = state.currentLang === "ID" ? "Login" : "Login";
    loginLinkIcon.className = "fa-regular fa-user";
  }
}

function handleUserLogin(e) {
  e.preventDefault();
  const email = document.getElementById("user-login-email").value.trim();
  const password = document.getElementById("user-login-password").value;

  fetch("/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Email atau password salah");
    }
    return res.json();
  })
  .then(user => {
    state.currentUser = user;
    localStorage.setItem("cinemate_current_user", JSON.stringify(user));
    showToast(state.currentLang === "ID" ? `Selamat datang kembali, ${user.name}!` : `Welcome back, ${user.name}!`, "success");
    updateUserNavbarUI();
    document.getElementById("user-login-form").reset();
    navigateTo("page-movie-selection");
  })
  .catch(err => {
    console.error("Login error:", err);
    showToast(err.message, "error");
  });
}

function handleUserRegister(e) {
  e.preventDefault();
  const name = document.getElementById("user-register-name").value.trim();
  const email = document.getElementById("user-register-email").value.trim();
  const phone = document.getElementById("user-register-phone").value.trim();
  const password = document.getElementById("user-register-password").value;

  fetch("/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, password })
  })
  .then(res => {
    if (!res.ok) {
      return res.json().then(data => { throw new Error(data.error || "Pendaftaran gagal"); });
    }
    return res.json();
  })
  .then(user => {
    state.currentUser = user;
    localStorage.setItem("cinemate_current_user", JSON.stringify(user));
    showToast(state.currentLang === "ID" ? "Pendaftaran berhasil & otomatis masuk!" : "Registration successful and logged in!", "success");
    updateUserNavbarUI();
    document.getElementById("user-register-form").reset();
    navigateTo("page-movie-selection");
  })
  .catch(err => {
    console.error("Registration error:", err);
    showToast(err.message, "error");
  });
}

function handleUserLogout() {
  state.currentUser = null;
  localStorage.removeItem("cinemate_current_user");
  showToast(state.currentLang === "ID" ? "Anda berhasil keluar" : "You have logged out successfully", "success");
  updateUserNavbarUI();
  navigateTo("page-movie-selection");
}

function loadUserProfileHistory() {
  if (!state.currentUser) return;

  document.getElementById("profile-name-display").innerText = state.currentUser.name;
  document.getElementById("profile-email-display").innerText = state.currentUser.email;
  document.getElementById("profile-phone-display").innerText = state.currentUser.phone;

  const container = document.getElementById("user-bookings-container");
  const emptyState = document.getElementById("user-bookings-empty");
  if (!container) return;
  
  container.innerHTML = "";

  fetch(`/api/users/bookings?email=${encodeURIComponent(state.currentUser.email)}`)
  .then(res => res.json())
  .then(bookings => {
    if (bookings.length === 0) {
      emptyState.classList.remove("hide");
      return;
    }
    emptyState.classList.add("hide");

    // Sort newest first
    bookings.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    bookings.forEach(booking => {
      const card = document.createElement("div");
      card.className = "user-booking-card card";
      
      const movieTitle = booking.movie ? booking.movie.title : "Film";
      const sessionTime = booking.session ? `${booking.session.time} (${booking.session.hall_name})` : "";
      const dateObj = booking.session ? new Date(booking.session.date) : null;
      const dateStr = dateObj ? dateObj.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
        weekday: 'long', day: 'numeric', month: 'short'
      }) : "";

      const seatLabels = booking.seat_ids.map(id => id.split('-').slice(1).join('-')).join(", ");
      
      let promoAppliedBadge = "";
      if (booking.promo_code) {
        promoAppliedBadge = `<span class="promo-badge-mini" style="background: rgba(245, 166, 35, 0.15); color: #F5A623; font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; margin-left: 10px;">Promo: ${booking.promo_code}</span>`;
      }

      card.innerHTML = `
        <div class="user-booking-header">
          <div>
            <span class="booking-code font-mono">${booking.booking_code}</span>
            ${promoAppliedBadge}
          </div>
          <span class="status-badge status-${booking.status}">${getTranslation("booking_status_" + booking.status)}</span>
        </div>
        <div class="user-booking-details">
          <div>
            <strong>${movieTitle}</strong>
            <p>${dateStr} &bull; ${sessionTime}</p>
            <p class="font-sm muted-text">Kursi: <span class="teal-text font-mono">${seatLabels}</span></p>
          </div>
          <div class="text-right">
            <p class="font-sm muted-text">Total Bayar</p>
            <strong class="gold-text">Rp ${booking.total_amount.toLocaleString('id-ID')}</strong>
          </div>
        </div>
        <div class="user-booking-actions">
          <button class="btn btn-secondary btn-sm" onclick="viewUserBookingFull('${booking.booking_code}')">Lihat E-Ticket</button>
        </div>
      `;
      container.appendChild(card);
    });
  })
  .catch(err => {
    console.error("Error loading user profile bookings:", err);
    showToast("Gagal memuat riwayat e-ticket", "error");
  });
}

function viewUserBookingFull(bookingCode) {
  fetch(`/api/bookings/${bookingCode}`)
  .then(res => {
    if (!res.ok) throw new Error("Ticket not found");
    return res.json();
  })
  .then(data => {
    state.currentBooking = data.booking;
    state.selectedMovie = data.movie;
    state.selectedSession = data.session;
    renderConfirmationTicket();
    navigateTo("page-booking-confirmation");
  })
  .catch(err => {
    showToast("E-Ticket tidak ditemukan", "error");
  });
}

window.viewUserBookingFull = viewUserBookingFull;

// --- PROMOTIONS & COUPONS LOGIC ---

function applyCouponCode() {
  const promoInput = document.getElementById("input-promo");
  const statusText = document.getElementById("promo-status-text");
  
  if (!promoInput) return;
  
  const code = promoInput.value.toUpperCase().trim();
  if (!code) {
    showToast("Silakan masukkan kode promo!", "error");
    return;
  }

  // Calculate total price based on selected seats
  let originalAmount = 0;
  let vipCount = 0;
  let economyAmount = 0;
  
  state.selectedSeats.forEach(s => {
    originalAmount += s.price;
    if (s.tier === 'vip') vipCount++;
    if (s.tier === 'economy') economyAmount += s.price;
  });

  let discount = 0;
  let isValid = false;
  let hintMsg = "";

  if (code === 'DISC10') {
    discount = Math.round(originalAmount * 0.1);
    isValid = true;
    hintMsg = "Kode DISC10 berhasil digunakan! Diskon 10% berhasil diterapkan.";
  } else if (code === 'BCA10K') {
    if (originalAmount >= 50000) {
      discount = 10000;
      isValid = true;
      hintMsg = "Kode BCA10K berhasil digunakan! Potongan Rp 10.000 berhasil diterapkan.";
    } else {
      isValid = false;
      hintMsg = "Promo ini membutuhkan transaksi minimal Rp 50.000.";
    }
  } else if (code === 'VIPMAX') {
    if (vipCount > 0) {
      discount = 25000;
      isValid = true;
      hintMsg = "Kode VIPMAX berhasil digunakan! Diskon VIP Rp 25.000 berhasil diterapkan.";
    } else {
      isValid = false;
      hintMsg = "Promo ini hanya berlaku untuk pemesanan kursi VIP.";
    }
  } else if (code === 'EKONOMI20') {
    if (economyAmount > 0) {
      discount = Math.round(economyAmount * 0.2);
      isValid = true;
      hintMsg = "Kode EKONOMI20 berhasil digunakan! Diskon 20% Kursi Ekonomi berhasil diterapkan.";
    } else {
      isValid = false;
      hintMsg = "Promo ini hanya berlaku untuk pemesanan kursi Ekonomi.";
    }
  } else if (code === 'POPCORNFREE') {
    discount = 0;
    isValid = true;
    hintMsg = "Kupon POPCORNFREE berhasil digunakan! Anda berhak mendapatkan Popcorn Gratis.";
  } else {
    isValid = false;
    hintMsg = "Kode promo tidak valid. Periksa kembali ejaan kode.";
  }

  if (isValid) {
    state.activePromo = code;
    state.promoDiscount = discount;

    statusText.innerText = hintMsg;
    statusText.className = "promo-hint-text success-text";
    statusText.classList.remove("hide");
    
    // Update booking form price summary
    document.getElementById("form-original-price-row").classList.remove("hide");
    document.getElementById("form-original-price").innerText = `Rp ${originalAmount.toLocaleString('id-ID')}`;
    
    document.getElementById("form-discount-row").classList.remove("hide");
    document.getElementById("form-discount").innerText = `-Rp ${discount.toLocaleString('id-ID')}`;
    
    const finalTotal = Math.max(0, originalAmount - discount);
    document.getElementById("form-total-price").innerText = `Rp ${finalTotal.toLocaleString('id-ID')}`;
    
    showToast("Kode promo berhasil diterapkan!", "success");
  } else {
    state.activePromo = null;
    state.promoDiscount = 0;
    
    statusText.innerText = hintMsg;
    statusText.className = "promo-hint-text error-text";
    statusText.classList.remove("hide");
    
    // Reset pricing view
    document.getElementById("form-original-price-row").classList.add("hide");
    document.getElementById("form-discount-row").classList.add("hide");
    document.getElementById("form-total-price").innerText = `Rp ${originalAmount.toLocaleString('id-ID')}`;
    
    showToast(hintMsg, "error");
  }
}

function setupPromoCopyListeners() {
  document.querySelectorAll(".btn-copy-code").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-code");
      navigator.clipboard.writeText(code).then(() => {
        showToast(state.currentLang === "ID" ? `Kode promo ${code} berhasil disalin!` : `Promo code ${code} copied!`, "success");
      }).catch(err => {
        console.error("Clipboard copy error:", err);
      });
    });
  });
}

// --- FAST E-TICKET RETRIEVAL & EXPRESS BOOKING ---

function switchFastTab(tab) {
  const btnRetrieve = document.getElementById("btn-fast-tab-retrieve");
  const btnExpress = document.getElementById("btn-fast-tab-express");
  const retrieveWrapper = document.getElementById("fast-retrieve-wrapper");
  const expressWrapper = document.getElementById("fast-express-wrapper");

  if (!btnRetrieve || !btnExpress) return;

  if (tab === 'retrieve') {
    btnRetrieve.classList.add("active");
    btnExpress.classList.remove("active");
    retrieveWrapper.classList.remove("hide");
    expressWrapper.classList.add("hide");
  } else {
    btnRetrieve.classList.remove("active");
    btnExpress.classList.add("active");
    retrieveWrapper.classList.add("hide");
    expressWrapper.classList.remove("hide");
    
    // Load express details
    populateExpressMovies();
  }
}

window.switchFastTab = switchFastTab;

function handleFastRetrieveSubmit(e) {
  e.preventDefault();
  const code = document.getElementById("retrieve-booking-code").value.toUpperCase().trim();
  const phone = document.getElementById("retrieve-booking-phone").value.trim();
  
  if (!code || !phone) return;

  fetch(`/api/bookings/${code}`)
  .then(res => {
    if (!res.ok) throw new Error("Kode pemesanan tidak ditemukan.");
    return res.json();
  })
  .then(data => {
    const booking = data.booking;
    const dbPhone = booking.phone.replace(/[^0-9]/g, '');
    const inputPhone = phone.replace(/[^0-9]/g, '');
    if (dbPhone.slice(-8) !== inputPhone.slice(-8)) {
      throw new Error("Nomor HP terdaftar tidak cocok!");
    }

    // Displays quick results
    document.getElementById("fast-retrieve-result").classList.remove("hide");
    
    document.getElementById("fast-result-status").innerText = getTranslation("booking_status_" + booking.status);
    document.getElementById("fast-result-status").className = `status-badge status-${booking.status} d-inline-block`;
    
    document.getElementById("fast-result-movie").innerText = data.movie ? data.movie.title : "Film";
    
    if (data.session) {
      const sDate = new Date(data.session.date);
      const sDateStr = sDate.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
        day: 'numeric', month: 'short'
      });
      document.getElementById("fast-result-session").innerText = `${sDateStr} &bull; ${data.session.time} (${data.session.hall_name})`;
    } else {
      document.getElementById("fast-result-session").innerText = "-";
    }

    const seatLabels = booking.seat_ids.map(id => id.split('-').slice(1).join('-')).join(", ");
    document.getElementById("fast-result-seats").innerText = seatLabels;
    document.getElementById("fast-result-price").innerText = `Rp ${booking.total_amount.toLocaleString('id-ID')}`;

    // Link the view full button to show confirmation page
    const viewFullBtn = document.getElementById("btn-fast-view-full");
    const newBtn = viewFullBtn.cloneNode(true);
    viewFullBtn.replaceWith(newBtn);
    newBtn.addEventListener("click", () => {
      state.currentBooking = booking;
      state.selectedMovie = data.movie;
      state.selectedSession = data.session;
      renderConfirmationTicket();
      navigateTo("page-booking-confirmation");
    });

    showToast("E-Ticket berhasil ditemukan!", "success");
  })
  .catch(err => {
    console.error("Retrieve error:", err);
    showToast(err.message, "error");
    document.getElementById("fast-retrieve-result").classList.add("hide");
  });
}

function populateExpressMovies() {
  const movieSelect = document.getElementById("express-movie-select");
  if (!movieSelect) return;

  movieSelect.innerHTML = `<option value="">-- Pilih Film --</option>`;
  
  const activeMovies = state.movies.filter(m => m.status === 'now_showing');
  activeMovies.forEach(movie => {
    const opt = document.createElement("option");
    opt.value = movie.id;
    opt.innerText = movie.title;
    movieSelect.appendChild(opt);
  });

  if (state.currentUser) {
    document.getElementById("express-user-name").value = state.currentUser.name;
    document.getElementById("express-user-email").value = state.currentUser.email;
    document.getElementById("express-user-phone").value = state.currentUser.phone;
  }
}

function handleExpressMovieChange() {
  const movieSelect = document.getElementById("express-movie-select");
  const sessionSelect = document.getElementById("express-session-select");
  
  if (!movieSelect || !sessionSelect) return;

  const movieId = movieSelect.value;
  sessionSelect.innerHTML = `<option value="">-- Pilih Jadwal --</option>`;
  document.getElementById("express-allocation-preview").classList.add("hide");
  document.getElementById("btn-express-submit").setAttribute("disabled", "true");

  if (!movieId) {
    sessionSelect.setAttribute("disabled", "true");
    return;
  }

  const movieSessions = state.sessions.filter(s => s.movie_id === movieId);
  if (movieSessions.length === 0) {
    sessionSelect.innerHTML = `<option value="">Tidak ada jadwal tersedia</option>`;
    sessionSelect.setAttribute("disabled", "true");
    return;
  }

  movieSessions.forEach(session => {
    const sDate = new Date(session.date);
    const dateStr = sDate.toLocaleDateString(state.currentLang === "ID" ? "id-ID" : "en-US", {
      day: 'numeric', month: 'short'
    });
    const opt = document.createElement("option");
    opt.value = session.id;
    opt.innerText = `${dateStr} - ${session.time} (${session.hall_name})`;
    sessionSelect.appendChild(opt);
  });
  sessionSelect.removeAttribute("disabled");
}

let expressAllocatedSeatIds = [];

function handleExpressSessionOrQtyChange() {
  const sessionSelect = document.getElementById("express-session-select");
  const qtySelect = document.getElementById("express-ticket-qty");
  
  if (!sessionSelect || !qtySelect) return;

  const sessionId = sessionSelect.value;
  const qty = parseInt(qtySelect.value);
  
  const previewDiv = document.getElementById("express-allocation-preview");
  const submitBtn = document.getElementById("btn-express-submit");

  if (!sessionId || !qty) {
    previewDiv.classList.add("hide");
    submitBtn.setAttribute("disabled", "true");
    return;
  }

  fetch(`/api/seats?session_id=${sessionId}`)
  .then(res => res.json())
  .then(seats => {
    function getSeatScore(seat) {
      let rowScore = 0;
      const r = seat.row;
      if (['F', 'G', 'H'].includes(r)) rowScore = 10;
      else if (['C', 'D', 'E', 'I', 'J'].includes(r)) rowScore = 8;
      else if (['A', 'B'].includes(r)) rowScore = 6;
      else rowScore = 4;

      const colDist = Math.abs(seat.number - 13);
      const colScore = 25 - colDist;

      return rowScore * 10 + colScore;
    }

    const availableSeats = seats.filter(s => s.status === 'available');
    
    if (availableSeats.length < qty) {
      previewDiv.innerHTML = `<p class="red-text font-sm">Kursi yang tersedia tidak mencukupi untuk ${qty} tiket!</p>`;
      previewDiv.classList.remove("hide");
      submitBtn.setAttribute("disabled", "true");
      return;
    }

    availableSeats.sort((a, b) => getSeatScore(b) - getSeatScore(a));

    const seatsByRow = {};
    availableSeats.forEach(s => {
      if (!seatsByRow[s.row]) seatsByRow[s.row] = [];
      seatsByRow[s.row].push(s);
    });

    let allocated = [];
    for (const rowLetter of Object.keys(seatsByRow)) {
      const rowSeats = seatsByRow[rowLetter];
      rowSeats.sort((a, b) => a.number - b.number);
      
      for (let i = 0; i <= rowSeats.length - qty; i++) {
        let isContiguous = true;
        for (let j = 0; j < qty - 1; j++) {
          if (rowSeats[i + j + 1].number - rowSeats[i + j].number !== 1) {
            isContiguous = false;
            break;
          }
        }
        if (isContiguous) {
          allocated = rowSeats.slice(i, i + qty);
          break;
        }
      }
      if (allocated.length > 0) break;
    }

    if (allocated.length === 0) {
      allocated = availableSeats.slice(0, qty);
    }

    expressAllocatedSeatIds = allocated.map(s => s.id);
    
    const seatNames = allocated.map(s => `${s.row}-${s.number}`).join(", ");
    let totalPrice = 0;
    allocated.forEach(s => totalPrice += s.price);

    document.getElementById("express-allocated-seats").innerText = seatNames;
    document.getElementById("express-estimated-price").innerText = `Rp ${totalPrice.toLocaleString('id-ID')}`;
    
    previewDiv.classList.remove("hide");
    submitBtn.removeAttribute("disabled");
  })
  .catch(err => {
    console.error("Error auto-allocating seats:", err);
    showToast("Gagal mengalokasikan kursi otomatis.", "error");
  });
}

function handleExpressSubmit(e) {
  e.preventDefault();
  
  const movieSelect = document.getElementById("express-movie-select");
  const sessionSelect = document.getElementById("express-session-select");
  const name = document.getElementById("express-user-name").value.trim();
  const email = document.getElementById("express-user-email").value.trim();
  const phone = document.getElementById("express-user-phone").value.trim();

  if (!movieSelect.value || !sessionSelect.value || !name || !email || !phone || expressAllocatedSeatIds.length === 0) {
    showToast("Harap isi semua field formulir!", "error");
    return;
  }

  const payload = {
    customer_name: name,
    email: email,
    phone: phone,
    session_id: sessionSelect.value,
    seat_ids: expressAllocatedSeatIds
  };

  fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(res => {
    if (!res.ok) {
      return res.json().then(data => { throw new Error(data.error || "Pemesanan ekspres gagal"); });
    }
    return res.json();
  })
  .then(booking => {
    state.currentBooking = booking;
    state.selectedMovie = state.movies.find(m => m.id === movieSelect.value);
    state.selectedSession = state.sessions.find(s => s.id === sessionSelect.value);
    
    document.getElementById("fast-express-form").reset();
    document.getElementById("express-allocation-preview").classList.add("hide");
    document.getElementById("btn-express-submit").setAttribute("disabled", "true");
    
    showToast(state.currentLang === "ID" ? "Pemesanan Ekspres berhasil!" : "Express Booking successful!", "success");
    renderConfirmationTicket();
    navigateTo("page-booking-confirmation");
  })
  .catch(err => {
    console.error("Express booking submit error:", err);
    showToast(err.message, "error");
  });
}

function renderCinemasList() {
  const container = document.getElementById("theaters-list-container");
  if (!container) return;

  container.innerHTML = "";

  const filteredCinemas = state.cinemas.filter(c => c.city.toLowerCase() === state.selectedCity.toLowerCase());

  if (filteredCinemas.length === 0) {
    const emptyMsg = state.currentLang === "ID"
      ? `Tidak ada bioskop di kota ${state.selectedCity.toUpperCase()}.`
      : `No theaters found in ${state.selectedCity.toUpperCase()}.`;
    container.innerHTML = `
      <div class="empty-state text-center p-5 w-100">
        <i class="fa-solid fa-hotel empty-icon" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
        <p>${emptyMsg}</p>
      </div>
    `;
    return;
  }

  filteredCinemas.forEach(cinema => {
    const card = document.createElement("div");
    card.className = "theater-card-item card";

    // Format prices
    const vipPrice = cinema.ticket_prices.vip ? `Rp ${cinema.ticket_prices.vip.toLocaleString('id-ID')}` : '-';
    const regPrice = cinema.ticket_prices.regular ? `Rp ${cinema.ticket_prices.regular.toLocaleString('id-ID')}` : '-';
    const econPrice = cinema.ticket_prices.economy ? `Rp ${cinema.ticket_prices.economy.toLocaleString('id-ID')}` : '-';

    // Label translated
    const viewScheduleText = state.currentLang === "ID" ? "Lihat Film & Jadwal" : "View Movies & Showtimes";
    const addressLabel = state.currentLang === "ID" ? "Alamat" : "Address";
    const priceLabel = state.currentLang === "ID" ? "Harga Tiket" : "Ticket Prices";

    card.innerHTML = `
      <div class="theater-card-header">
        <div class="theater-card-title-wrap">
          <i class="fa-solid fa-hotel theater-logo-icon"></i>
          <h3>${cinema.name}</h3>
        </div>
      </div>
      <div class="theater-card-body">
        <div class="theater-card-info-row">
          <i class="fa-solid fa-location-dot info-icon"></i>
          <p class="theater-address">${cinema.address}</p>
        </div>
        <div class="theater-card-prices">
          <h4 class="price-header">${priceLabel}:</h4>
          <div class="prices-pills">
            <div class="price-pill-item econ">
              <span class="pill-label">Econ</span>
              <span class="pill-value font-mono">${econPrice}</span>
            </div>
            <div class="price-pill-item reg">
              <span class="pill-label">Regular</span>
              <span class="pill-value font-mono">${regPrice}</span>
            </div>
            <div class="price-pill-item vip">
              <span class="pill-label">VIP</span>
              <span class="pill-value font-mono">${vipPrice}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="theater-card-footer">
        <button class="btn btn-primary btn-block btn-view-theater-movies" data-cinema-id="${cinema.id}">
          <i class="fa-solid fa-calendar-days"></i>
          <span>${viewScheduleText}</span>
        </button>
      </div>
    `;

    // Click handler for Lihat Film & Jadwal
    card.querySelector(".btn-view-theater-movies").addEventListener("click", () => {
      // Set filter
      state.selectedCinemaFilter = cinema;

      // Switch Tab programmatically
      const quickTabMovies = document.getElementById("quick-tab-movies");
      const quickTabTheaters = document.getElementById("quick-tab-theaters");
      const moviesLayoutGroups = document.getElementById("movies-layout-groups");

      if (quickTabMovies && quickTabTheaters && moviesLayoutGroups) {
        document.querySelectorAll(".quick-tab-btn").forEach(btn => btn.classList.remove("active"));
        quickTabMovies.classList.add("active");
        elements.theaterInfoCard.classList.add("hide");
        moviesLayoutGroups.classList.remove("hide");
        state.activeCategory = "movies";
      }

      // Rerender movies grid with filter banner active
      renderMoviesGrid();

      // Smooth scroll to film section
      const moviesSection = document.getElementById("movies-layout-groups");
      if (moviesSection) {
        moviesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      showToast(
        state.currentLang === "ID"
          ? `Menampilkan film di ${cinema.name}`
          : `Showing movies at ${cinema.name}`,
        "success"
      );
    });

    container.appendChild(card);
  });
}

function renderAllMoviesPage() {
  const container = document.getElementById("all-movies-grid-container");
  if (!container) return;

  container.innerHTML = "";

  // 1. Filter movies by category tab
  let filtered = [...state.movies];
  if (state.allMoviesFilter === "now_showing") {
    filtered = filtered.filter(m => m.status === "now_showing");
  } else if (state.allMoviesFilter === "upcoming") {
    filtered = filtered.filter(m => m.status === "upcoming");
  }

  // 2. Filter movies by search query
  if (state.allMoviesSearchQuery) {
    filtered = filtered.filter(m => 
      m.title.toLowerCase().includes(state.allMoviesSearchQuery) ||
      m.genre.toLowerCase().includes(state.allMoviesSearchQuery)
    );
  }

  // 3. Render
  if (filtered.length === 0) {
    const emptyMsg = state.currentLang === "ID"
      ? "Tidak ada film yang cocok dengan pencarian Anda."
      : "No movies match your search.";
    container.innerHTML = `
      <div class="empty-state text-center p-5 w-100">
        <i class="fa-solid fa-film empty-icon" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
        <p>${emptyMsg}</p>
      </div>
    `;
    return;
  }

  filtered.forEach(movie => {
    const card = buildMovieCard(movie, "all-movies");
    container.appendChild(card);
  });
}
