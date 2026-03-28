// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const navCollapse = document.querySelector('.navbar-collapse');
            if (navCollapse.classList.contains('show')) {
                navCollapse.classList.remove('show');
            }
        }
    });
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Navbar shadow on scroll
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Project details
const projects = [
    {
        title: "IT Helpdesk Ticket Management System",
        details: `
            <h6 class="mb-3">Key Features:</h6>
            <ul>
                <li>Responsive IT Helpdesk web application using React</li>
                <li>Ticket creation, status tracking (Open/In Progress/Closed)</li>
                <li>Priority management and search/filter functionality</li>
                <li>Reusable React components with React Hooks (useState, useEffect)</li>
                <li>REST API integration using Axios for dynamic data</li>
                <li>Role-based UI for Users and Admins</li>
                <li>Form validation and conditional rendering</li>
                <li>Routing using React Router</li>
                <li>Mobile-friendly layout with Bootstrap/Tailwind CSS</li>
            </ul>
        `
    },
    {
        title: "Advanced Task Manager Application",
        details: `
            <h6 class="mb-3">Key Features:</h6>
            <ul>
                <li>Full-stack application using Java, Spring Boot, React.js, MySQL</li>
                <li>REST APIs for CRUD operations</li>
                <li>JWT-based authentication and role-based access control</li>
                <li>Spring Security implementation</li>
                <li>Optimized backend services for performance and scalability</li>
                <li>AWS deployment with CI/CD pipelines</li>
                <li>Dynamic React UI with state management</li>
            </ul>
        `
    },
    {
        title: "E-Commerce Admin Dashboard",
        details: `
            <h6 class="mb-3">Key Features:</h6>
            <ul>
                <li>Web-based admin dashboard for product, user, and order management</li>
                <li>RESTful APIs using Spring Boot integrated with React</li>
                <li>Dynamic product management with image upload</li>
                <li>Pagination, search, sorting, and filtering</li>
                <li>Order management with status updates (Pending/Shipped/Delivered/Cancelled)</li>
                <li>Secure authentication using JWT and Spring Security</li>
                <li>Reusable React components with React Hooks</li>
                <li>Form validations and error handling</li>
                <li>Responsive UI with Bootstrap</li>
                <li>MVC architecture and clean code practices</li>
            </ul>
        `
    }
];

function showProject(index) {
    const project = projects[index];
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalBody').innerHTML = project.details;
    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
}

// Contact form
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    const btn = this.querySelector('button[type="submit"]');

    btn.disabled = true;
    btn.textContent = 'Sending...';
    feedback.innerHTML = '';

    try {
        const res = await fetch('https://formspree.io/f/mkopoygk', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(this)
        });

        if (res.ok) {
            feedback.innerHTML = '<div class="alert alert-success mt-2">Thank you! Your message has been sent.</div>';
            this.reset();
        } else {
            throw new Error();
        }
    } catch {
        feedback.innerHTML = '<div class="alert alert-danger mt-2">Something went wrong. Please try again.</div>';
    } finally {
        btn.disabled = false;
        btn.textContent = 'Send Message';
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card, .skill-category, .project-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
