const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  // If at the very top, highlight Home
  if (window.scrollY === 0) {
    current = 'home';
  } else {
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // adjust offset for sticky navbar
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
  }

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

const tabs = document.querySelectorAll(".skills-tabs .tab");
const groups = document.querySelectorAll(".skill-group");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    groups.forEach((g) => g.classList.remove("active"));

    tab.classList.add("active");
    const skillID = tab.getAttribute("data-skill");
    document.getElementById(skillID).classList.add("active");
  });
});