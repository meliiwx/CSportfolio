// Skills with Progress Bars
const skills = [
  { name: "Python", level: 90 },
  { name: "C++", level: 70 },
  { name: "SQL", level: 75 },
  { name: "Machine Learning", level: 50 },
  { name: "Deep Learning", level: 40 },
  { name: "TensorFlow", level: 45 },
  { name: "PyTorch", level: 70 },
  { name: "Node.js", level: 70 },
  { name: "HTML", level: 80 },
  { name: "CSS", level: 70 }
];
const skillsContainer = document.getElementById("skills");

skills.forEach(skill => {
  const div = document.createElement("div");
  div.className = "bg-white p-6 rounded-lg shadow-lg";
  div.innerHTML = `
    <h3 class="text-lg font-bold mb-2">${skill.name}</h3>
    <div class="progress-bar">
      <div class="progress-fill" style="--progress: ${skill.level}%"></div>
    </div>
  `;
  skillsContainer.appendChild(div);
});

// Projects with Flip
const projects = [
  { name: "Evolutionary Algorithm Comparison", desc: "Compared Genetic Algorithm (GA) and Particle Swarm Optimization (PSO).", details: "Implemented benchmark tests in Python; analyzed convergence rate and performance metrics.", image: "image.png" },
  { name: "Gym Database Web App", desc: "Full-stack with Node.js and PostgreSQL.", details: "Handled user auth and data queries.", image: "image1.png" },
  { name: "Algorithm Design Projects", desc: "Implemented classic algorithms like Prim, Kruskal, and Dijkstra.", details: "Developed in Python and C++; analyzed computational complexity and runtime performance.", image: "image2.png" }
];
const projectsContainer = document.getElementById("projects");

projects.forEach(p => {
  const div = document.createElement("div");
  div.className = "flip-card";
  div.innerHTML = `
    <div class="flip-card-inner">
      <div class="flip-card-front text-center">
        <img src="${p.image || ''}" alt="${p.name}" class="w-full h-40 object-cover rounded-t-lg">
        <h3 class="text-xl font-bold mt-4">${p.name}</h3>
        <p>${p.desc}</p>
      </div>
      <div class="flip-card-back text-center flex flex-col justify-center">
        <p class="mb-4">${p.details}</p>
      </div>
    </div>
  `;
  projectsContainer.appendChild(div);
});