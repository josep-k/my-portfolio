document.addEventListener('DOMContentLoaded', function () {
  const anchors = document.querySelectorAll('nav a');
  anchors.forEach(anchor => {
    anchor.addEventListener('click', function (event) {
      event.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  });

  const toggleBtn = document.getElementById('darkToggle');
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });

  const nav = document.querySelector('nav');
  const toggleNavBtn = document.createElement('button');
  toggleNavBtn.textContent = '☰';
  toggleNavBtn.setAttribute('aria-label', 'Toggle menu');
  nav.prepend(toggleNavBtn);

  toggleNavBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
  });

  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      formMessage.textContent = 'Please fill in all fields.';
      formMessage.style.color = '#cc0000';
      return;
    }

    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.style.color = '#cc0000';
      return;
    }

    formMessage.textContent = 'Thanks for your message! I will get back to you soon.';
    formMessage.style.color = '#0077cc';
    contactForm.reset();
  });

  const filterButtons = document.querySelectorAll('#filters button');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', function () {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      const filter = this.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = filter === 'all' || category === filter ? 'block' : 'none';
      });
    });
  });

  const projectModal = document.getElementById('projectModal');
  const closeModal = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalDescription = document.getElementById('modalDescription');
  const modalDemo = document.getElementById('modalDemo');
  const modalCode = document.getElementById('modalCode');

  const projectData = {
    '1': {
      title: 'Community Help Board',
      image: 'project1-thumbnail.svg',
      description: 'A web app built to connect volunteers with local community needs, featuring posting, filtering, and responsive design.',
      demo: '#',
      code: '#'
    },
    '2': {
      title: 'Finance Tracker',
      image: 'project2-thumbnail.svg',
      description: 'A tool to track income, expenses, and savings goals with a clean dashboard and built-in charts.',
      demo: '#',
      code: '#'
    }
  };

  projectCards.forEach(card => {
    card.addEventListener('click', function () {
      const projectId = this.getAttribute('data-project');
      const project = projectData[projectId];

      if (!project) return;

      modalTitle.textContent = project.title;
      modalImage.src = project.image;
      modalImage.alt = project.title;
      modalDescription.textContent = project.description;
      modalDemo.href = project.demo;
      modalCode.href = project.code;
      projectModal.style.display = 'block';
    });
  });

  closeModal.addEventListener('click', function () {
    projectModal.style.display = 'none';
  });

  window.addEventListener('click', function (event) {
    if (event.target === projectModal) {
      projectModal.style.display = 'none';
    }
  });
});
