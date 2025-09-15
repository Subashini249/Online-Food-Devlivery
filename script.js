let index = 0;
const slides = document.querySelectorAll('.carousel-slide');
function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.remove('active');
    if (idx === i) slide.classList.add('active');
  });
}
function autoSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}
setInterval(autoSlide, 3000); 

document.addEventListener("DOMContentLoaded", function(){
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  let navLinks = document.querySelector(".nav-links");

  if(currentUser){
    navLinks.querySelectorAll(".login, .signup").forEach(el => el.remove());

    let liWelcome = document.createElement("li");
    liWelcome.innerHTML = `<span style="color:white;">Welcome, ${currentUser.name}!</span>`;
    navLinks.appendChild(liWelcome);

    let liLogout = document.createElement("li");
    liLogout.innerHTML = `<button id="logoutBtn" class="btn" style="background-color:black;">Logout</button>`;
    navLinks.appendChild(liLogout);

    document.getElementById("logoutBtn").addEventListener("click", function(){
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  }
});

