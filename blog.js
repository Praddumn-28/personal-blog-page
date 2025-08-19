document.addEventListener("DOMContentLoaded", () => {
  const projectsSection = document.querySelector(".project-list");

  // Curated fallback images for variety
  const fallbackImages = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1581276879432-15a19d654956?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80"
  ];

  // Auto-generated descriptions based on repo name
  function generateDescription(name) {
    name = name.toLowerCase();
    if (name.includes("ecommerce")) return "A responsive e-commerce website showcasing modern UI/UX.";
    if (name.includes("php")) return "A backend project using PHP demonstrating server-side programming.";
    if (name.includes("html") || name.includes("css")) return "An assignment project built with HTML & CSS fundamentals.";
    if (name.includes("tracker")) return "A project for tracking and managing data efficiently.";
    return "A GitHub project built by Praddumn.";
  }

  // Fetch repos from GitHub dynamically
  fetch("https://api.github.com/users/Praddumn-28/repos?sort=updated")
    .then(res => res.json())
    .then(repos => {
      projectsSection.innerHTML = "";

      repos.forEach(repo => {
        // Skip unwanted repos
        if (["expense-tracker-using-react", "goal", "raw"].includes(repo.name.toLowerCase())) return;

        // Assign a random fallback image
        const imageUrl = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
        const description = repo.description || generateDescription(repo.name);

        // Create project card
        const project = document.createElement("div");
        project.classList.add("project");

        project.innerHTML = `
          <img src="${imageUrl}" alt="${repo.name}">
          <div class="project-info">
            <h3>${repo.name.replace(/-/g, " ")}</h3>
            <p>${description}</p>
            <div class="links">
              <a href="${repo.html_url}" target="_blank">🔗 GitHub</a>
              ${
                repo.has_pages 
                  ? `<a href="https://praddumn-28.github.io/${repo.name}/" target="_blank">🚀 Live Demo</a>` 
                  : ""
              }
            </div>
          </div>
        `;

        projectsSection.appendChild(project);
      });
    })
    .catch(err => console.error("Error fetching repos:", err));
});
