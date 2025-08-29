menuDiv = document.getElementById('menu');
jumpButton = document.getElementById('jump-button');
projectsContainer = document.getElementById('projects-container');

jumpButton.addEventListener('click', () => {
    projectsContainer.scrollIntoView({ behavior: 'smooth' });
    menuDiv.classList.add('pop-out');
});
