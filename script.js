// ===== Highlight Active Navbar Link =====
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
  if (link.href === window.location.href) {
    link.style.color = "#00bcd4";
  }
});


// ===== Welcome Message (only once) =====
if (!sessionStorage.getItem("visited")) {
  alert("Welcome to Mohammad Raza's website 🚀");
  sessionStorage.setItem("visited", "true");
}


// ===== LIVE CLOCK =====
function updateClock() {
  const now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  
  // Add leading zero
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  
  const timeString = `${hours}:${minutes}:${seconds}`;
  
  const clock = document.getElementById("clock");
  if (clock) {
    clock.textContent = timeString;
  }
}

// Update every second
setInterval(updateClock, 1000);

// Run immediately
updateClock();


// ===== Console Message =====
console.log("Website loaded successfully ✅");