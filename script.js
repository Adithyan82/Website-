// Fetch profile data
async function loadProfile() {
  try {
    const response = await fetch("http://localhost:3000/api/profile");
    const data = await response.json();

    document.querySelector(".hero h1").innerHTML = `Hello, I'm <span>${data.name}</span>`;
    document.querySelector(".hero p").textContent = data.bio;
    document.querySelector(".hero img").src = data.image_url;
  } catch (error) {
    console.error("Error loading profile:", error);
  }
}

// Fetch skills
async function loadSkills() {
  try {
    const response = await fetch("http://localhost:3000/api/skills");
    const skills = await response.json();

    const skillsContainer = document.querySelector(".skills");
    skillsContainer.innerHTML = "";

    skills.forEach(skill => {
      const card = document.createElement("div");
      card.className = "card";
      card.textContent = skill.skill_name;
      skillsContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading skills:", error);
  }
}

// Send contact form data
async function sendMessage(name, email, message) {
  try {
    const response = await fetch("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender_name: name, sender_email: email, message })
    });

    const result = await response.json();

    if (result.message) {
      alert(result.message);  // Will show "Message sent successfully!"
    } else {
      alert("Server did not return a message");
    }
  } catch (error) {
    console.error("Error sending message:", error);
    alert("Failed to send message. Please check backend connection.");
  }
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  loadProfile();
  loadSkills();
});