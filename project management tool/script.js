let projects = [
{
  id: 1,
  name: "E-Commerce Website",
  description: "Online shopping platform",
  tasks: [
    {
      title: "Homepage Design",
      deadline: "2026-06-20",
      status: "Completed"
    },
    {
      title: "Product Page",
      deadline: "2026-06-25",
      status: "Pending"
    }
  ]
},
{
  id: 2,
  name: "Online Quiz Maker",
  description: "Create and take quizzes",
  tasks: [
    {
      title: "Quiz Form",
      deadline: "2026-06-18",
      status: "Completed"
    },
    {
      title: "Results Page",
      deadline: "2026-06-22",
      status: "In Progress"
    }
  ]
}
];

function renderProjects() {

  const container =
    document.getElementById("projectContainer");

  container.innerHTML = "";

  projects.forEach(project => {

    container.innerHTML += `
      <div class="project">
        <h2>${project.name}</h2>
        <p>${project.description}</p>

        <h3>Tasks</h3>

        ${project.tasks.map(task => `
          <div class="task">
            <p><strong>${task.title}</strong></p>
            <p>Deadline: ${task.deadline}</p>
            <p>Status: ${task.status}</p>
          </div>
        `).join("")}

      </div>
    `;

  });

}

renderProjects();