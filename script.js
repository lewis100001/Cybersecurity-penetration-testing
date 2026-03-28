const form = document.getElementById('project-form');
const projectList = document.getElementById('project-list');
const clearAllButton = document.getElementById('clear-all');
const searchInput = document.getElementById('search');

const STORAGE_KEY = 'cybersecurity-projects';

function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function getStatusClass(status) {
  return status.toLowerCase().replace(/\s+/g, '-');
}

function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'project';

  const header = document.createElement('div');
  header.className = 'project-header';

  const title = document.createElement('h3');
  title.textContent = project.name;

  const status = document.createElement('span');
  status.className = `status ${getStatusClass(project.status)}`;
  status.textContent = project.status;

  header.append(title, status);

  const category = document.createElement('p');
  category.className = 'meta';
  category.textContent = project.category;

  const description = document.createElement('p');
  description.textContent = project.description;

  article.append(header, category, description);

  if (project.link) {
    const linkWrap = document.createElement('p');
    const link = document.createElement('a');
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View project link';
    linkWrap.appendChild(link);
    article.appendChild(linkWrap);
  }

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete';
  deleteButton.dataset.id = project.id;
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';

  article.appendChild(deleteButton);
  return article;
}

function renderProjects() {
  const query = searchInput.value.trim().toLowerCase();
  const projects = loadProjects().filter((project) => {
    const searchable = `${project.name} ${project.category} ${project.status} ${project.description}`.toLowerCase();
    return searchable.includes(query);
  });

  projectList.replaceChildren();

  if (!projects.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = query
      ? 'No projects match your search.'
      : 'No projects yet. Add your first cybersecurity project above.';
    projectList.appendChild(empty);
    return;
  }

  projects.forEach((project) => {
    projectList.appendChild(createProjectCard(project));
  });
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

  if (!project.name || !project.category || !project.status || !project.description) {
    return;
  }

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

searchInput.addEventListener('input', renderProjects);

renderProjects();
