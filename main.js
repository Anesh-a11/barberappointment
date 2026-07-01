const db = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  bookings: JSON.parse(localStorage.getItem("bookings")) || [],
  barbers: [
    {
      id: "barber1",
      name: "Barber 1",
      services: { haircut: 25, shave: 15, haircut_and_shave: 35 },
    },
    {
      id: "barber2",
      name: "Barber 2",
      services: { haircut: 30, shave: 20, haircut_and_shave: 45 },
    },
    {
      id: "barber3",
      name: "Barber 3",
      services: { haircut: 35, shave: 25, haircut_and_shave: 55 },
    },
  ],
};

function saveData() {
  localStorage.setItem("users", JSON.stringify(db.users));
  localStorage.setItem("bookings", JSON.stringify(db.bookings));
}

function showSection(sectionId) {
  document.getElementById(sectionId).classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", function () {
    const sidebarLinks = document.querySelectorAll(".sidebar-link");
    const sections = document.querySelectorAll(".section");
  
    function showSection(sectionId) {
      sections.forEach((section) => section.classList.add("hidden"));
      document.getElementById(sectionId).classList.remove("hidden");
    }
  
    function setActiveLink(clickedLink) {
      sidebarLinks.forEach((link) => link.classList.remove("active"));
      clickedLink.classList.add("active");
    }
  
    sidebarLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const sectionId = this.getAttribute("data-section");
        showSection(sectionId);
        setActiveLink(this);
      });
    });
  
    // Show dashboard by default
    showSection("main-content");
  });

function registerUser(name, email, password, isAdmin) {
  const userExists = db.users.find((user) => user.email === email);
  if (userExists) {
    throw new Error("User already exists");
  }
  const newUser = {
    id: db.users.length + 1,
    name,
    email,
    password,
    isAdmin: isAdmin || false,
  };
  db.users.push(newUser);
  saveData();
  return newUser;
}

function loginUser(email, password) {
  const user = db.users.find(
    (user) => user.email === email && user.password === password
  );
  if (!user) {
    throw new Error("Invalid credentials");
  }
  return user;
}

function createBooking(userId, name, phone, service, date, time, barberId) {
  const newBooking = {
    id: db.bookings.length + 1,
    userId,
    name,
    phone,
    service,
    date,
    time,
    barberId,
  };
  db.bookings.push(newBooking);
  saveData();
  return newBooking;
}

function handleBarberSelection(event) {
  event.preventDefault();
  const barberId = document.getElementById("barber").value;
  const bookingDetails = JSON.parse(sessionStorage.getItem("bookingDetails"));
  const userId = 1;

  try {
    createBooking(userId, bookingDetails.name, bookingDetails.phone, bookingDetails.service, bookingDetails.date, bookingDetails.time, barberId);
    alert("Booking created successfully!");
    window.location.href = "index.html";
  } catch (error) {
    alert(error.message);
  }
}

function setupBarberSelection() {
  const barberSelect = document.getElementById("barber");
  const priceDiv = document.getElementById("price");
  const barbers = getBarbers();

  barbers.forEach((barber) => {
    const option = document.createElement("option");
    option.value = barber.id;
    option.textContent = barber.name;
    barberSelect.appendChild(option);
  });

  barberSelect.addEventListener("change", function () {
    const selectedBarberId = this.value;
    const bookingDetails = JSON.parse(sessionStorage.getItem("bookingDetails"));
    if (selectedBarberId && bookingDetails) {
      const price = getPrice(bookingDetails.service, selectedBarberId);
      priceDiv.textContent = `Price: RM${price}`;
    } else {
      priceDiv.textContent = "Price: RM0";
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (loggedInUser) {
    document.getElementById("user-name").textContent = loggedInUser.name;
  }
  const selectBarberForm = document.getElementById("select-barber-form");
  if (selectBarberForm) {
    selectBarberForm.addEventListener("submit", handleBarberSelection);
  }

  if (window.location.pathname.includes("select_barber.html")) {
    setupBarberSelection();
  }
});

function getBarbers() {
  return db.barbers;
}

function getPrice(service, barberId) {
  const barber = db.barbers.find((b) => b.id === barberId);
  if (!barber) {
    throw new Error("Barber not found");
  }
  return barber.services[service];
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("login-password").value; 

  try {
    const user = loginUser(email, password); 
    sessionStorage.setItem("loggedInUser", JSON.stringify(user));
    alert("Login successful!");
    if (user.isAdmin) {
      window.location.href = "admin.html";
    } else {
      window.location.href = "index.html"; 
    }
  } catch (error) {
    alert(error.message); 
  }
}

function handleCreateAccount(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("register-email").value; 
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const isAdmin = document.getElementById("accountTypeToggle").checked; 

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const newUser = registerUser(name, email, password, isAdmin); 
    alert("Account created successfully!");
    window.location.href = "login.html"; 
  } catch (error) {
    alert(error.message);
  }
}

function handleBooking(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  const bookingDetails = { name, phone, service, date, time };
  sessionStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));
  showSection("select-barber-form");
}

document.addEventListener("DOMContentLoaded", function () {
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBooking);
  }
});

function getUserBookings(userId) {
  return db.bookings.filter((booking) => booking.userId === userId);
}

function displayUserBookings() {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    document.getElementById("user-bookings").innerHTML =
      "<p>Please log in to see your bookings.</p>";
    return;
  }

  const bookings = getUserBookings(loggedInUser.id);
  const bookingListElement = document.getElementById("booking-list");

  if (bookings.length === 0) {
    bookingListElement.innerHTML = "<p>No bookings found.</p>";
    return;
  }

  const bookingList = bookings
    .map((booking) => {
      const barber = db.barbers.find(
        (barber) => barber.id === booking.barberId
      );
      return `<li>${booking.date} - ${booking.service} with ${barber.name} at ${booking.time}</li>`;
    })
    .join("");

  bookingListElement.innerHTML = bookingList;
}

document.addEventListener("DOMContentLoaded", function () {
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const authLink = document.getElementById("auth-link");

  if (authLink) {
    if (loggedInUser) {
      // User is logged in, show Sign Out
      authLink.innerHTML = '<a href="#" id="sign-out">Sign Out</a>';
      
      document
        .getElementById("sign-out")
        .addEventListener("click", function (event) {
          event.preventDefault();
          sessionStorage.removeItem("loggedInUser");
          window.location.href = "index.html"; 
        });

      document.getElementById("main-content").classList.add("hidden");
      document.getElementById("user-bookings").classList.remove("hidden");
      displayUserBookings();
    } else {
      // No user is logged in, show Login and Register
      authLink.innerHTML = `
        <a href="login.html">Login</a> | 
        <a href="register.html">Register</a>
      `;
    }
  } else {
    console.error("Element with id 'auth-link' not found in the DOM.");
  }

  // Event listeners for forms
  const bookingForm = document.getElementById("booking-form");
  const selectBarberForm = document.getElementById("select-barber-form");

  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBooking);
  }

  if (selectBarberForm) {
    selectBarberForm.addEventListener("submit", handleBarberSelection);
  }

  if (window.location.pathname.includes("index.html")) {
    setupBarberSelection();
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }

  const createAccountForm = document.getElementById("create-account-form");
  if (createAccountForm) {
    createAccountForm.addEventListener("submit", handleCreateAccount);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const profileIcon = document.getElementById("profile-icon");
  const profileMenu = document.getElementById("profile-menu");
  const signOutLink = document.getElementById("sign-out");

  profileIcon.addEventListener("click", function (e) {
    e.stopPropagation();
    profileMenu.classList.toggle("hidden");
  });

  signOutLink.addEventListener("click", function (e) {
    e.preventDefault();
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
    console.log("Signing out...");
  });

  // Close the menu when clicking outside
  document.addEventListener("click", function () {
    profileMenu.classList.add("hidden");
  });
});

