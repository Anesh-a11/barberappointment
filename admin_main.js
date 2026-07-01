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
  showSection("dashboard");
});

document.addEventListener("DOMContentLoaded", function () {
  // Sidebar link click handler
  const sidebarLinks = document.querySelectorAll("#sidebar .sidebar-link");
  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const sectionId = this.getAttribute("data-section");
      showSection(sectionId);
      sidebarLinks.forEach((link) => link.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Sign out button click handler
  const signOutButton = document.getElementById("sign-out");
  signOutButton.addEventListener("click", function (event) {
    event.preventDefault();
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });

  // Set user name from session storage
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (loggedInUser) {
    document.getElementById("user-name").textContent = loggedInUser.name;
  }
});

function showSection(sectionId) {
  const sections = document.getElementsByClassName("section");
  for (let section of sections) {
    section.classList.add("hidden");
  }
  document.getElementById(sectionId).classList.remove("hidden");
}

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

let db = {
  bookings: localStorage.getItem('bookings') || [],
  appointments: localStorage.getItem('appointments') || [],
};

function saveData() {
  localStorage.setItem('bookings', JSON.stringify(db.bookings));
  localStorage.setItem('appointments', JSON.stringify(db.appointments));
}

function loadData() {
  const bookingsData = localStorage.getItem('bookings');
  const appointmentsData = localStorage.getItem('appointments');

  if (bookingsData) {
      db.bookings = JSON.parse(bookingsData);
  }

  if (appointmentsData) {
      db.appointments = JSON.parse(appointmentsData);
  }
}

function renderAppointments() {
  const appointmentsBody = document.getElementById('appointments-body');
  appointmentsBody.innerHTML = ''; // Clear previous rows

  db.bookings.forEach(booking => {
      const row = document.createElement('tr');

      row.innerHTML = `
          <td>${booking.time}</td>
          <td>${booking.name}</td>
          <td>${booking.service}</td>
          <td>Barber ${booking.barberId}</td>
          <td>
              <button onclick="acceptAppointment(${booking.id})">Accept</button>
              <button onclick="rescheduleAppointment(${booking.id})">Reschedule</button>
          </td>
      `;

      appointmentsBody.appendChild(row);
  });
}

document.addEventListener('DOMContentLoaded', function() {
  loadData();
  renderAppointments();
});


function acceptAppointment(bookingId) {
  // Find or create the appointment status entry
  let appointment = db.appointments.find(app => app.bookingId === bookingId);
  
  if (!appointment) {
      appointment = { bookingId: bookingId, status: 'pending' };
      db.appointments.push(appointment);
  }

  // Update the status to 'accepted'
  appointment.status = 'accepted';

  saveData();
  console.log(`Appointment ${bookingId} accepted.`);
}

function rescheduleAppointment(bookingId, newDate, newTime) {
  openRescheduleModal(bookingId);
  const booking = db.bookings.find(b => b.id === bookingId);
  
  if (booking) {
      // Update the booking's date and time
      booking.date = newDate;
      booking.time = newTime;

      // Update or create the appointment status entry
      let appointment = db.appointments.find(app => app.bookingId === bookingId);
      
      if (!appointment) {
          appointment = { bookingId: bookingId, status: 'pending' };
          db.appointments.push(appointment);
      }

      // Update the status to 'rescheduled'
      appointment.status = 'rescheduled';

      saveData();

      // Update the event in the calendar, if using FullCalendar
      const event = calendar.getEventById(bookingId);
      if (event) {
          event.setStart(`${newDate}T${newTime}`);
      }

      renderAppointments(); // Update the appointments table
      console.log(`Appointment ${bookingId} rescheduled to ${newDate} at ${newTime}.`);
  }
}

// Get the modal
var modal = document.getElementById("rescheduleModal");

// Get the button that opens the modal
function openRescheduleModal(bookingId) {
    modal.style.display = "block";
    document.getElementById('bookingId').value = bookingId;
}

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Handle form submission
document.getElementById('rescheduleForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    var bookingId = document.getElementById('bookingId').value;
    var newDate = document.getElementById('newDate').value;
    var newTime = document.getElementById('newTime').value;

    rescheduleAppointment(bookingId, newDate, newTime);
    modal.style.display = "none";
});

// Reschedule appointment function
function rescheduleAppointment(bookingId, newDate, newTime) {
    const booking = db.bookings.find(b => b.id == bookingId);
    if (booking) {
        booking.date = newDate;
        booking.time = newTime;
        saveData();

        const event = calendar.getEventById(bookingId);
        event.setStart(`${newDate}T${newTime}`);

        renderAppointments(); // Update the appointments table
    }
}


