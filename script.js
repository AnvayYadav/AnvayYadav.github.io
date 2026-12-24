// Sample project data - customize with your actual projects
const projectsData = [
    {
        id: 1,
        title: "Machine Learning Research",
        description: "Advanced ML models for predictive analytics and data classification",
        tags: ["Python", "TensorFlow", "Data Science"],
        objectives: "Develop and optimize machine learning models for real-world applications",
        methodology: "Implemented various algorithms including Random Forests, XGBoost, and Neural Networks",
        results: "Achieved 94% accuracy on test dataset with significantly improved training efficiency",
        visualizations: "Confusion matrices, ROC curves, feature importance plots",
        awards: ["Best Paper Award 2024", "Innovation Prize"],
        github: "https://github.com"
    },
    {
        id: 2,
        title: "Data Visualization Platform",
        description: "Interactive dashboards for real-time data analysis and insights",
        tags: ["React", "D3.js", "Node.js"],
        objectives: "Create an intuitive platform for data exploration and visualization",
        methodology: "Built full-stack application with React frontend and Express backend",
        results: "Successfully deployed with 10K+ monthly active users",
        visualizations: "Interactive charts, heatmaps, real-time graphs",
        awards: ["User Choice Award"],
        github: "https://github.com"
    },
    {
        id: 3,
        title: "Deep Learning Applications",
        description: "Computer vision and NLP projects using state-of-the-art models",
        tags: ["PyTorch", "Computer Vision", "NLP"],
        objectives: "Apply deep learning to solve complex vision and language problems",
        methodology: "Trained custom CNN and transformer models on large datasets",
        results: "Outperformed baseline models by 25% on key metrics",
        visualizations: "Attention maps, activation visualizations, t-SNE plots",
        awards: ["Technical Excellence Award"],
        github: "https://github.com"
    },
    {
        id: 4,
        title: "Web Performance Optimization",
        description: "Tools and strategies for optimizing web application performance",
        tags: ["JavaScript", "Performance", "Optimization"],
        objectives: "Create tools to analyze and improve web performance metrics",
        methodology: "Developed benchmarking suite and optimization framework",
        results: "50% average improvement in Core Web Vitals for tested sites",
        visualizations: "Performance metrics dashboard, waterfall charts",
        awards: ["Developer Impact Award"],
        github: "https://github.com"
    },
    {
        id: 5,
        title: "Natural Language Processing",
        description: "Advanced NLP models for text analysis and understanding",
        tags: ["NLP", "BERT", "Transformers"],
        objectives: "Build NLP solutions for text classification and generation",
        methodology: "Fine-tuned transformer models on domain-specific datasets",
        results: "F1 score of 0.92 on multi-class classification task",
        visualizations: "Word embeddings, attention patterns, classification reports",
        awards: ["Innovation in NLP"],
        github: "https://github.com"
    },
    {
        id: 6,
        title: "Cloud Infrastructure",
        description: "Scalable infrastructure solutions for modern applications",
        tags: ["AWS", "Docker", "Kubernetes"],
        objectives: "Design and implement cloud-native infrastructure",
        methodology: "Containerized applications and orchestrated with Kubernetes",
        results: "99.9% uptime with 40% cost reduction",
        visualizations: "Architecture diagrams, monitoring dashboards",
        awards: ["Efficiency Award"],
        github: "https://github.com"
    }
];

// Render projects grid
function renderProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    projectsGrid.innerHTML = projectsData.map(project => `
        <div class="project-card" onclick="openProjectModal(${project.id})">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.github}" class="project-link" target="_blank" onclick="event.stopPropagation()">View GitHub</a>
                <a href="#" class="project-link" onclick="event.stopPropagation(); openProjectModal(${project.id}); return false;">Learn More</a>
            </div>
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
