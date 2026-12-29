// BRIDALGLOW - MAIN JAVASCRIPT

const artists = [
    {
        id: 1,
        name: "Ananya Bridal Studio",
        category: "Makeup",
        location: "Chennai",
        rating: 4.9,
        price: 8500,
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80",
        description: "Professional bridal makeup artist offering HD, traditional and reception makeup services."
    },
    {
        id: 2,
        name: "Meera Mehndi Arts",
        category: "Mehndi",
        location: "Chennai",
        rating: 4.8,
        price: 3500,
        image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=700&q=80",
        description: "Specialist in traditional Indian, Arabic and intricate bridal mehndi designs."
    },
    {
        id: 3,
        name: "The Wedding Frames",
        category: "Photography",
        location: "Chennai",
        rating: 5.0,
        price: 18000,
        image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=700&q=80",
        description: "Wedding photography team capturing candid moments and beautiful memories."
    },
    {
        id: 4,
        name: "Aaradhya Bridal Couture",
        category: "Bridal Wear",
        location: "Chennai",
        rating: 4.7,
        price: 12000,
        image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=700&q=80",
        description: "Bridal outfits, saree styling and wedding accessories."
    },
    {
        id: 5,
        name: "Blush & Bloom Hair",
        category: "Hair Styling",
        location: "Chennai",
        rating: 4.8,
        price: 4500,
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
        description: "Beautiful bridal hairstyles, elegant buns and reception hair styling."
    },
    {
        id: 6,
        name: "Petal Skin Studio",
        category: "Skincare",
        location: "Chennai",
        rating: 4.6,
        price: 2500,
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80",
        description: "Bridal skincare and relaxing pre-wedding beauty treatments."
    }
];

const reviews = [
    {
        text: "BridalGlow helped me discover amazing wedding professionals. The experience was wonderful!",
        name: "Priya S."
    },
    {
        text: "I found talented artists and explored their services easily. A lovely platform for wedding planning!",
        name: "Nandhini R."
    },
    {
        text: "The service categories made my wedding preparation much more organised and convenient.",
        name: "Aishwarya K."
    }
];

const artistGrid = document.getElementById("artistGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");


// SHOW TOAST MESSAGE

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// RENDER ARTISTS

function renderArtists() {

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const sort = sortFilter.value;

    let filteredArtists = artists.filter(artist => {

        const matchesSearch =
            artist.name.toLowerCase().includes(search) ||
            artist.category.toLowerCase().includes(search) ||
            artist.location.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || artist.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "rating") {
        filteredArtists.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "low") {
        filteredArtists.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filteredArtists.sort((a, b) => b.price - a.price);
    }

    artistGrid.innerHTML = filteredArtists.map(artist => `

        <div class="artist-card">

            <img src="${artist.image}" alt="${artist.name}" loading="lazy">

            <div class="artist-info">

                <h3>${artist.name}</h3>

                <p>
                    <i class="fas fa-map-marker-alt"></i>
                    ${artist.location} · ${artist.category}
                </p>

                <div class="artist-rating">
                    ★ ${artist.rating} / 5
                </div>

                <div class="artist-bottom">

                    <strong>₹${artist.price.toLocaleString("en-IN")}</strong>

                    <button onclick="showArtist(${artist.id})">
                        View Details
                    </button>

                </div>

            </div>

        </div>

    `).join("");

    document.getElementById("noResults").hidden =
        filteredArtists.length !== 0;
}


// ARTIST DETAILS

function showArtist(id) {

    const artist = artists.find(item => item.id === id);

    if (!artist) return;

    document.getElementById("artistDetails").innerHTML = `

        <img src="${artist.image}" alt="${artist.name}">

        <h3>${artist.name}</h3>

        <p>
            <i class="fas fa-map-marker-alt"></i>
            ${artist.location}
        </p>

        <p><strong>Category:</strong> ${artist.category}</p>

        <p><strong>Rating:</strong> ★ ${artist.rating}/5</p>

        <p><strong>Starting Price:</strong>
        ₹${artist.price.toLocaleString("en-IN")}</p>

        <p>${artist.description}</p>

        <button class="primary-btn" onclick="openBooking(${artist.id})">
            Book This Artist
        </button>

    `;

    openModal("artistModal");
}


// MODAL FUNCTIONS

function openModal(id) {

    document.getElementById(id).classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeModal(modal) {

    modal.classList.remove("active");

    if (!document.querySelector(".modal.active")) {
        document.body.style.overflow = "";
    }
}


// BOOKING

function openBooking(id) {

    const artist = artists.find(item => item.id === id);

    if (!artist) return;

    document.getElementById("bookingArtist").value = artist.id;

    closeModal(document.getElementById("artistModal"));

    openModal("bookingModal");
}

document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const formData = Object.fromEntries(
        new FormData(this).entries()
    );

    const bookings = JSON.parse(
        localStorage.getItem("bridalGlowBookings") || "[]"
    );

    bookings.push({
        ...formData,
        createdAt: new Date().toISOString()
    });

    localStorage.setItem(
        "bridalGlowBookings",
        JSON.stringify(bookings)
    );

    this.reset();

    closeModal(document.getElementById("bookingModal"));

    showToast("Your booking request has been saved successfully!");

});



// LOGIN AND LOGOUT FUNCTIONALITY

const loginButton = document.getElementById("loginBtn");

function updateLoginStatus() {

    const savedUser = JSON.parse(
        localStorage.getItem("bridalGlowUser") || "null"
    );

    if (savedUser) {
        loginButton.textContent = "Logout";
    } else {
        loginButton.textContent = "Login";
    }
}

loginButton.addEventListener("click", function(event) {

    event.preventDefault();

    const savedUser = JSON.parse(
        localStorage.getItem("bridalGlowUser") || "null"
    );

    if (savedUser) {

        localStorage.removeItem("bridalGlowUser");

        updateLoginStatus();

        showToast("You have logged out successfully!");

    } else {

        openModal("loginModal");

    }

});

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const user = Object.fromEntries(
        new FormData(this).entries()
    );

    localStorage.setItem(
        "bridalGlowUser",
        JSON.stringify(user)
    );

    this.reset();

    closeModal(document.getElementById("loginModal"));

    updateLoginStatus();

    showToast("Welcome to BridalGlow, " + user.name + "!");

});

// Restore login status after page refresh
updateLoginStatus();


// SEARCH AND FILTER

searchInput.addEventListener("input", renderArtists);

categoryFilter.addEventListener("change", renderArtists);

sortFilter.addEventListener("change", renderArtists);


// MOBILE NAVIGATION

document.getElementById("menuBtn").addEventListener("click", function() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

    this.innerHTML = navbar.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

});

document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navbar").classList.remove("active");

        document.getElementById("menuBtn").innerHTML =
            '<i class="fas fa-bars"></i>';

    });

});


// CLOSE MODALS

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", function() {

        closeModal(this.closest(".modal"));

    });

});

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === this) {
            closeModal(this);
        }

    });

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal.active").forEach(modal => {
            closeModal(modal);
        });

    }

});


// REVIEWS CAROUSEL

let currentReview = 0;

function updateReview() {

    const review = reviews[currentReview];

    document.getElementById("reviewText").textContent = review.text;

    document.getElementById("reviewName").textContent = review.name;

}

document.getElementById("nextReview").addEventListener("click", function() {

    currentReview = (currentReview + 1) % reviews.length;

    updateReview();

});

document.getElementById("prevReview").addEventListener("click", function() {

    currentReview =
        (currentReview - 1 + reviews.length) % reviews.length;

    updateReview();

});


// INITIALIZE WEBSITE

renderArtists();

updateReview();

