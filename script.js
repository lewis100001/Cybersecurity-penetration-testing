const form = document.getElementById('project-form');
const projectList = document.getElementById('project-list');
const clearAllButton = document.getElementById('clear-all');

const STORAGE_KEY = 'cybersecurity-projects';

function loadProjects() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function getStatusClass(status) {
  return status.toLowerCase().replace(/\s+/g, '-');
}

function renderProjects() {
  const projects = loadProjects();

  if (!projects.length) {
    projectList.innerHTML = '<div class="empty">No projects yet. Add your first cybersecurity project above.</div>';
    return;
  }

  projectList.innerHTML = projects
    .map(
      (project) => `
        <article class="project">
          <div class="project-header">
            <h3>${project.name}</h3>
            <span class="status ${getStatusClass(project.status)}">${project.status}</span>
          </div>
          <p class="meta">${project.category}</p>
          <p>${project.description}</p>
          ${project.link ? `<p><a href="${project.link}" target="_blank" rel="noopener">View project link</a></p>` : ''}
          <button class="delete" data-id="${project.id}">Delete</button>
        </article>
      `
    )
    .join('');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const project = {
    id: crypto.randomUUID(),
    name: document.getElementById('name').value.trim(),
    category: document.getElementById('category').value,
    status: document.getElementById('status').value,
    link: document.getElementById('link').value.trim(),
    description: document.getElementById('description').value.trim()
  };

  const projects = loadProjects();
  projects.unshift(project);
  saveProjects(projects);

  form.reset();
  renderProjects();
});

projectList.addEventListener('click', (event) => {
  const button = event.target.closest('button.delete');
  if (!button) return;

  const id = button.dataset.id;
  const projects = loadProjects().filter((project) => project.id !== id);
  saveProjects(projects);
  renderProjects();
});

clearAllButton.addEventListener('click', () => {
  if (!loadProjects().length) return;

  const confirmed = window.confirm('Delete all saved projects?');
  if (!confirmed) return;

  saveProjects([]);
  renderProjects();
});

renderProjects();
