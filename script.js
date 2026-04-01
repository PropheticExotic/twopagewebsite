function showMessage() {
  document.getElementById("message").innerText = "Welcome to My Portfolio I’m Angelo Bati, and welcome to my personal portfolio. Here, you’ll get to know more about me—my interests, hobbies, and passions. I created this space to share the things I love, from sports and music to fashion, and to show a glimpse of who I am. I hope you enjoy exploring my world!";
}

// simple scroll animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach(card => {
    const position = card.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    if(position < screenHeight - 100) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
});