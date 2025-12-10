// Sample data
const movies = [
    {
        id: 1,
        title: "Avengers: Endgame",
        genre: "Action, Adventure",
        rating: 4.8,
        price: 250,
        image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=300&h=400&fit=crop&crop=center",
        description: "The epic conclusion to the Infinity Saga"
    },
    {
        id: 2,
        title: "Spider-Man: No Way Home",
        genre: "Action, Adventure",
        rating: 4.7,
        price: 280,
        image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&h=400&fit=crop&crop=center",
        description: "Three Spider-Men unite against villains"
    },
    {
        id: 3,
        title: "The Batman",
        genre: "Action, Crime",
        rating: 4.6,
        price: 300,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop&crop=center",
        description: "Dark knight returns to Gotham"
    },
    {
        id: 4,
        title: "Top Gun: Maverick",
        genre: "Action, Drama",
        rating: 4.9,
        price: 320,
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=300&h=400&fit=crop&crop=center",
        description: "Maverick returns to the danger zone"
    },
    {
        id: 5,
        title: "Dune",
        genre: "Sci-Fi, Adventure",
        rating: 4.5,
        price: 290,
        image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=300&h=400&fit=crop&crop=center",
        description: "Epic sci-fi adventure on desert planet"
    },
    {
        id: 6,
        title: "Black Panther",
        genre: "Action, Adventure",
        rating: 4.7,
        price: 270,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop&crop=center",
        description: "Wakanda's hero protects his kingdom"
    }
];

const theaters = [
    {
        id: 1,
        name: "PVR Cinemas",
        location: "Mall Road",
        facilities: ["IMAX", "Dolby Atmos", "Recliner Seats"],
        image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 2,
        name: "INOX Multiplex",
        location: "City Center",
        facilities: ["4DX", "Premium Dining", "Parking"],
        image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 3,
        name: "Cinepolis",
        location: "Downtown Plaza",
        facilities: ["VIP Lounge", "Gourmet Food", "Valet Parking"],
        image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 4,
        name: "AMC Theater",
        location: "Grand Mall",
        facilities: ["Laser Projection", "Reserved Seating", "Concessions"],
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 5,
        name: "Regal Cinema",
        location: "Entertainment District",
        facilities: ["ScreenX", "Premium Sound", "Luxury Seating"],
        image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 6,
        name: "Multiplex Gold",
        location: "Central Square",
        facilities: ["Gold Class", "Butler Service", "Fine Dining"],
        image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=300&h=200&fit=crop&crop=center"
    }
];

const foodItems = [
    {
        id: 1,
        name: "Classic Popcorn",
        category: "snacks",
        price: 150,
        description: "Freshly popped buttery popcorn",
        image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 2,
        name: "Nachos with Cheese",
        category: "snacks",
        price: 200,
        description: "Crispy nachos with melted cheese",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 3,
        name: "Coca Cola",
        category: "beverages",
        price: 80,
        description: "Chilled soft drink",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 4,
        name: "Chicken Burger",
        category: "meals",
        price: 350,
        description: "Grilled chicken burger with fries",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 5,
        name: "Ice Cream Sundae",
        category: "desserts",
        price: 120,
        description: "Vanilla ice cream with chocolate sauce",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 6,
        name: "Hot Coffee",
        category: "beverages",
        price: 100,
        description: "Freshly brewed coffee",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 7,
        name: "Margherita Pizza",
        category: "meals",
        price: 450,
        description: "Classic pizza with fresh mozzarella and basil",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 8,
        name: "French Fries",
        category: "snacks",
        price: 120,
        description: "Golden crispy potato fries",
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 9,
        name: "Chocolate Brownie",
        category: "desserts",
        price: 180,
        description: "Rich chocolate brownie with nuts",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 10,
        name: "Fresh Orange Juice",
        category: "beverages",
        price: 90,
        description: "Freshly squeezed orange juice",
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 11,
        name: "Chicken Wings",
        category: "snacks",
        price: 280,
        description: "Spicy buffalo chicken wings",
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=300&h=200&fit=crop&crop=center"
    },
    {
        id: 12,
        name: "Cheesecake",
        category: "desserts",
        price: 220,
        description: "Creamy New York style cheesecake",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=200&fit=crop&crop=center"
    }
];

// Global variables
let currentBooking = {
    movie: null,
    theater: null,
    showTime: null,
    seats: [],
    food: [],
    total: 0
};

let currentStep = 1;
let cart = [];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadMovies();
    loadTheaters();
    loadFood();
    setupEventListeners();
});

// Load movies
function loadMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    moviesGrid.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });
}

// Create movie card
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card fade-in-up';
    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}">
        <div class="card-content">
            <h3>${movie.title}</h3>
            <p>${movie.description}</p>
            <div class="card-rating">
                <span class="rating-stars">${'★'.repeat(Math.floor(movie.rating))}</span>
                <span>${movie.rating}/5</span>
            </div>
            <div class="card-price">₹${movie.price}</div>
            <button class="btn-primary" onclick="bookMovie(${movie.id})">Book Now</button>
        </div>
    `;
    return card;
}

// Load theaters
function loadTheaters() {
    const theatersGrid = document.getElementById('theatersGrid');
    theatersGrid.innerHTML = '';
    
    theaters.forEach(theater => {
        const theaterCard = createTheaterCard(theater);
        theatersGrid.appendChild(theaterCard);
    });
}

// Create theater card
function createTheaterCard(theater) {
    const card = document.createElement('div');
    card.className = 'theater-card fade-in-up';
    card.innerHTML = `
        <img src="${theater.image}" alt="${theater.name}">
        <div class="card-content">
            <h3>${theater.name}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${theater.location}</p>
            <div class="facilities">
                ${theater.facilities.map(facility => `<span class="facility-tag">${facility}</span>`).join('')}
            </div>
            <button class="btn-primary" onclick="selectTheater(${theater.id})">Select Theater</button>
        </div>
    `;
    return card;
}

// Load food items
function loadFood(category = 'all') {
    const foodGrid = document.getElementById('foodGrid');
    foodGrid.innerHTML = '';
    
    const filteredFood = category === 'all' ? foodItems : foodItems.filter(item => item.category === category);
    
    filteredFood.forEach(item => {
        const foodCard = createFoodCard(item);
        foodGrid.appendChild(foodCard);
    });
}

// Create food card
function createFoodCard(item) {
    const card = document.createElement('div');
    card.className = 'food-card fade-in-up';
    card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="card-content">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="card-price">₹${item.price}</div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity-display" id="qty-${item.id}">0</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `;
    return card;
}

// Filter food by category
function filterFood(category) {
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    loadFood(category);
}

// Update food quantity
function updateQuantity(itemId, change) {
    const qtyElement = document.getElementById(`qty-${itemId}`);
    let currentQty = parseInt(qtyElement.textContent);
    let newQty = Math.max(0, currentQty + change);
    
    qtyElement.textContent = newQty;
    
    // Update cart
    const item = foodItems.find(f => f.id === itemId);
    const existingItem = cart.find(c => c.id === itemId);
    
    if (existingItem) {
        if (newQty === 0) {
            cart = cart.filter(c => c.id !== itemId);
        } else {
            existingItem.quantity = newQty;
        }
    } else if (newQty > 0) {
        cart.push({ ...item, quantity: newQty });
    }
    
    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const foodTotal = document.getElementById('foodTotal');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    if (foodTotal) {
        foodTotal.textContent = total;
    }
    
    updateGrandTotal();
}

// Book movie
function bookMovie(movieId) {
    const movie = movies.find(m => m.id === movieId);
    currentBooking.movie = movie;
    
    document.getElementById('bookingTitle').textContent = `Book ${movie.title}`;
    loadShowTimes();
    openModal('bookingModal');
    resetBookingSteps();
}

// Load show times
function loadShowTimes() {
    const showTimes = document.getElementById('showTimes');
    const times = ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'];
    
    showTimes.innerHTML = '';
    times.forEach(time => {
        const timeBtn = document.createElement('button');
        timeBtn.className = 'btn-secondary';
        timeBtn.textContent = time;
        timeBtn.onclick = () => selectShowTime(time);
        showTimes.appendChild(timeBtn);
    });
}

// Select show time
function selectShowTime(time) {
    currentBooking.showTime = time;
    document.querySelectorAll('#showTimes button').forEach(btn => btn.classList.remove('btn-primary'));
    event.target.classList.add('btn-primary');
}

// Generate seat map
function generateSeatMap() {
    const seatMap = document.getElementById('seatMap');
    seatMap.innerHTML = '';
    
    const rows = 8;
    const seatsPerRow = 12;
    
    for (let row = 0; row < rows; row++) {
        for (let seat = 0; seat < seatsPerRow; seat++) {
            const seatElement = document.createElement('div');
            const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
            
            seatElement.className = 'seat available';
            seatElement.textContent = seatId;
            seatElement.onclick = () => toggleSeat(seatId, seatElement);
            
            // Randomly make some seats occupied
            if (Math.random() < 0.2) {
                seatElement.classList.remove('available');
                seatElement.classList.add('occupied');
                seatElement.onclick = null;
            }
            
            seatMap.appendChild(seatElement);
        }
    }
}

// Toggle seat selection
function toggleSeat(seatId, element) {
    if (element.classList.contains('selected')) {
        element.classList.remove('selected');
        element.classList.add('available');
        currentBooking.seats = currentBooking.seats.filter(s => s !== seatId);
    } else {
        element.classList.remove('available');
        element.classList.add('selected');
        currentBooking.seats.push(seatId);
    }
    
    updateSeatDisplay();
}

// Update seat display
function updateSeatDisplay() {
    const selectedSeats = document.getElementById('selectedSeats');
    const ticketTotal = document.getElementById('ticketTotal');
    
    selectedSeats.textContent = currentBooking.seats.length > 0 ? currentBooking.seats.join(', ') : 'None';
    const total = currentBooking.seats.length * currentBooking.movie.price;
    ticketTotal.textContent = total;
    
    updateGrandTotal();
}

// Update grand total
function updateGrandTotal() {
    const ticketTotal = parseInt(document.getElementById('ticketTotal')?.textContent || 0);
    const foodTotal = parseInt(document.getElementById('foodTotal')?.textContent || 0);
    const grandTotal = document.getElementById('grandTotal');
    
    if (grandTotal) {
        grandTotal.textContent = ticketTotal + foodTotal;
    }
}

// Load food menu for booking
function loadFoodMenu() {
    const foodMenu = document.getElementById('foodMenu');
    foodMenu.innerHTML = '';
    
    foodItems.forEach(item => {
        const foodItem = document.createElement('div');
        foodItem.className = 'food-item';
        foodItem.innerHTML = `
            <div class="food-info">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="food-price">₹${item.price}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity-display" id="qty-${item.id}">0</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        foodMenu.appendChild(foodItem);
    });
}

// Booking navigation
function nextStep() {
    if (currentStep === 1 && !currentBooking.showTime) {
        alert('Please select a show time');
        return;
    }
    
    if (currentStep === 2 && currentBooking.seats.length === 0) {
        alert('Please select at least one seat');
        return;
    }
    
    if (currentStep < 4) {
        currentStep++;
        updateBookingStep();
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateBookingStep();
    }
}

function updateBookingStep() {
    // Hide all steps
    document.querySelectorAll('.booking-step').forEach(step => step.classList.add('hidden'));
    
    // Show current step
    document.getElementById(`step${currentStep}`).classList.remove('hidden');
    
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.toggle('active', index + 1 === currentStep);
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').classList.toggle('hidden', currentStep === 1);
    document.getElementById('nextBtn').classList.toggle('hidden', currentStep === 4);
    document.getElementById('payBtn').classList.toggle('hidden', currentStep !== 4);
    
    // Load content for specific steps
    if (currentStep === 2) {
        generateSeatMap();
    } else if (currentStep === 3) {
        loadFoodMenu();
        updateCartDisplay();
    } else if (currentStep === 4) {
        updateBookingSummary();
    }
}

// Update booking summary
function updateBookingSummary() {
    const summary = document.getElementById('bookingSummary');
    const ticketTotal = currentBooking.seats.length * currentBooking.movie.price;
    const foodTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    summary.innerHTML = `
        <div class="cart-item">
            <span>Movie: ${currentBooking.movie.title}</span>
            <span></span>
        </div>
        <div class="cart-item">
            <span>Show Time: ${currentBooking.showTime}</span>
            <span></span>
        </div>
        <div class="cart-item">
            <span>Seats: ${currentBooking.seats.join(', ')}</span>
            <span>₹${ticketTotal}</span>
        </div>
        ${cart.map(item => `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `).join('')}
    `;
    
    updateGrandTotal();
}

// Reset booking steps
function resetBookingSteps() {
    currentStep = 1;
    currentBooking.seats = [];
    cart = [];
    updateBookingStep();
}

// Process payment
function processPayment() {
    const form = document.getElementById('paymentForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Simulate payment processing
    const payBtn = document.getElementById('payBtn');
    payBtn.innerHTML = '<span class="loading"></span> Processing...';
    payBtn.disabled = true;
    
    setTimeout(() => {
        alert('Payment successful! Your booking is confirmed.');
        closeModal('bookingModal');
        resetBookingSteps();
        payBtn.innerHTML = 'Pay Now';
        payBtn.disabled = false;
    }, 2000);
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Search functionality
function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    
    // Filter movies
    const filteredMovies = movies.filter(movie => 
        movie.title.toLowerCase().includes(query) || 
        movie.genre.toLowerCase().includes(query)
    );
    
    // Update movies grid
    const moviesGrid = document.getElementById('moviesGrid');
    moviesGrid.innerHTML = '';
    filteredMovies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });
    
    // Scroll to movies section
    document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
}

// Setup event listeners
function setupEventListeners() {
    // Close modals when clicking outside
    window.onclick = function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    };
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Login functionality would be implemented here');
        closeModal('loginModal');
    });
    
    document.getElementById('signupForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Signup functionality would be implemented here');
        closeModal('signupModal');
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Select theater function
function selectTheater(theaterId) {
    const theater = theaters.find(t => t.id === theaterId);
    currentBooking.theater = theater;
    alert(`Selected ${theater.name}. Now you can book movies from this theater.`);
}

// Add some CSS for facility tags and hero background
const style = document.createElement('style');
style.textContent = `
    .facility-tag {
        display: inline-block;
        background: var(--primary-color);
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 15px;
        font-size: 0.8rem;
        margin: 0.25rem 0.25rem 0.25rem 0;
    }
    
    .facilities {
        margin: 1rem 0;
    }
    
    .hero {
        background-image: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1489599735734-79b4fc8c4c8a?w=1920&h=1080&fit=crop&crop=center');
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
    }
`;
document.head.appendChild(style);