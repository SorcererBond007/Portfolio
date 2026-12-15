const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.getElementById('modal-close');

function openProject(projectId, pushHash = true) {
  const template = document.getElementById(`${projectId}`);
  if (!template) return;

  modalBody.innerHTML = '';
  modalBody.appendChild(template.content.cloneNode(true));
  modal.scrollTop = 0;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Prevents background grid from scrolling

  if (pushHash) {
    history.pushState(null, '', `#${projectId}`);
  }
}

function closeProject(updateHash = true) {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (updateHash && window.location.hash) {
    history.pushState(null, '', window.location.pathname + window.location.search);
  }
}

// Intercept clicks on project cards
document.querySelectorAll('.projects[data-project]').forEach((card) => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    openProject(card.dataset.project);
  });
});

// Close on X click or Escape key
closeBtn.addEventListener('click', () => closeProject());
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closeProject();
  }
});

// Support browser Back/Forward buttons & direct #project links
window.addEventListener('popstate', () => {
  const id = window.location.hash.slice(1);
  if (id && document.getElementById(`project-${id}`)) {
    openProject(id, false);
  } else {
    closeProject(false);
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const initialId = window.location.hash.slice(1);
  if (initialId) openProject(initialId, false);
});