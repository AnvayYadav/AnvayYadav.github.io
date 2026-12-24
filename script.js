// Sample project data - customize with your actual projects
const projectsData = [
    {
        id: 1,
        title: "Opioid Alterations in VTA–NAc Circuits",
        publication: "Research Project",
        description: "Hybrid biophysical-reinforcement model of reward prediction error",
        tags: ["Neuroscience", "Machine Learning", "Computational Biology"],
        github: "https://github.com/AnvayYadav/burisefinalproject",
        project: "https://drive.google.com/file/d/1AXUIsPgTcUx5KZnyFPoRoKXDoptSJ_Hp/view?usp=sharing"
    },
    {
        id: 2,
        title: "Colorectal Cancer Diagnostics via Generative Deep Learning",
        publication: "Research Project",
        description: "Generative deep learning for multiple modalities in medical imaging",
        tags: ["Computer Vision", "Deep Learning", "Healthcare"],
        github: "https://github.com/AnvayYadav/generative-ai-synthetic-data",
        project: "https://drive.google.com/file/d/1yYFOs1FFEHDqSBD7BLnNIRuFFMjsuQDp/view?usp=sharing"
    },
    {
        id: 3,
        title: "Federated Learning in Healthcare",
        publication: "Research Project",
        description: "Secure, unbiased machine learning framework for early diagnosis",
        tags: ["Federated Learning", "Privacy", "Healthcare"],
        github: "https://github.com/AnvayYadav/federated-learning",
        project: "https://drive.google.com/file/d/1Q9dDlH0AxfIL4DDpXhegPqI7WB8ooZcH/view?usp=sharing"
    },
    {
        id: 4,
        title: "Machine Learning for Plasma Permittivity Predictions",
        publication: "Research Project",
        description: "Frequency-dependent plasma permittivity in wireless communications",
        tags: ["Machine Learning", "Physics", "Telecommunications"],
        github: "https://github.com/AnvayYadav/plasma-permittivity",
        project: "#experience"
    },
    {
        id: 5,
        title: "Open Coding Society Contributor",
        publication: "Open Source",
        description: "Contributing to open-source projects and community development",
        tags: ["Open Source", "Community", "Development"],
        github: "https://github.com/Open-Coding-Society/pages",
        project: "#experience"
    }
];

// Render projects grid
function renderProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    projectsGrid.innerHTML = projectsData.map(project => `
        <div class="project-card">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.github}" class="project-link" target="_blank">View GitHub ↗</a>
                <a href="${project.project}" class="project-link" target="_blank">Project ↗</a>
            </div>
            <div class="project-publication">${project.publication}</div>
        </div>
    `).join('');
}

// Open project modal with detailed information
function openProjectModal(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;

    const projectDetail = document.getElementById('projectDetail');
    projectDetail.innerHTML = `
        <h2>${project.title}</h2>
        
        <div class="detail-section">
            <h3>Overview</h3>
            <p>${project.description}</p>
        </div>

        <div class="detail-section">
            <h3>Research Objectives</h3>
            <p>${project.objectives}</p>
        </div>

        <div class="detail-section">
            <h3>Methodology</h3>
            <p>${project.methodology}</p>
        </div>

        <div class="detail-section">
            <h3>Results</h3>
            <p>${project.results}</p>
        </div>

        <div class="detail-section">
            <h3>Visualizations</h3>
            <p>${project.visualizations}</p>
        </div>

        <div class="detail-section">
            <h3>Technologies</h3>
            <div class="detail-tags">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>

        ${project.awards.length > 0 ? `
            <div class="detail-section">
                <h3>Awards & Recognition</h3>
                <ul class="awards">
                    ${project.awards.map(award => `<li>${award}</li>`).join('')}
                </ul>
            </div>
        ` : ''}

        <div class="detail-section">
            <a href="${project.github}" class="btn btn-primary" target="_blank">View on GitHub</a>
        </div>
    `;

    document.getElementById('projectModal').style.display = 'block';
}

// Close modal
function closeProjectModal() {
    document.getElementById('projectModal').style.display = 'none';
}

// Navigation active state
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

// Close modal with X button
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProjectModal);
    }

    // Render projects on page load
    renderProjects();
    updateActiveNavLink();
});
