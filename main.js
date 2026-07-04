const projects = [
  {
    id: "project1",
    title: "How To Handle Modal",
    description: "",
    path: "/project1/" // Note the trailing slash
  },
  {
    id: "project2",
    title: "Pig Game",
    description: "",
    path: "/project2/"
  },
  {
    id: "project3",
    title: "Bankist",
    description: "",
    path: "/project3/"
  },
  {
    id: "project4",
    title: "Bankist",
    description: "",
    path: "/project4/"
  },
  {
    id: "project5",
    title: "Where Am I?",
    description: "Learning asynchronous JavaScript and APIs",
    path: "/project5/"
  },
  {
    id: "project6",
    title: "Mapty",
    description: "",
    path: "/project6/"
  },
  {
    id: "project7",
    title: "Forkify",
    description: "",
    path: "/project7/"
  }
];

const renderProjects = () => {
  const listContainer = document.getElementById("project-list");
  if (!listContainer) return;

  const fragment = document.createDocumentFragment();

  projects.forEach(({ title, description, path }) => {
    const li = document.createElement("li");
    li.className = "project-card";

    li.innerHTML = `
      <a href="${path}">
        <h2>${title}</h2>
        <p>${description}</p>
        <span class="view-link">View Project &rarr;</span>
      </a>
    `;

    fragment.appendChild(li);
  });

  listContainer.appendChild(fragment);
};

renderProjects();
