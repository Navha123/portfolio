// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Navigation Link Highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Contact Form Validation and Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    
    // Validation
    if (!name) {
        showAlert('Please enter your name', 'error');
        return;
    }
    
    if (!email) {
        showAlert('Please enter your email', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    if (!message) {
        showAlert('Please enter your message', 'error');
        return;
    }
    
    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    try {
        // Submit form data to Web3Forms
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            showAlert('Thank you for your message! I will get back to you soon.', 'success');
            contactForm.reset();
        } else {
            showAlert('Oops! There was a problem. Please email me directly at sreenavhas2024csbs@sece.ac.in', 'error');
        }
    } catch (error) {
        showAlert('Oops! There was a problem. Please email me directly at sreenavhas2024csbs@sece.ac.in', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Alert function
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create new alert
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
        <span>${message}</span>
        <button class="alert-close">&times;</button>
    `;
    
    // Add styles
    alert.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideInRight 0.3s ease;
        ${type === 'success' ? 'background: #10b981;' : 'background: #ef4444;'}
    `;
    
    document.body.appendChild(alert);
    
    // Close button functionality
    const closeBtn = alert.querySelector('.alert-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
    `;
    
    closeBtn.addEventListener('click', () => {
        alert.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}

// Add CSS for alert animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Scroll to top functionality
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    
    // Show/hide scroll to top button
    let scrollBtn = document.querySelector('.scroll-top');
    if (!scrollBtn) {
        scrollBtn = document.createElement('button');
        scrollBtn.className = 'scroll-top';
        scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #4f46e5;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            transition: all 0.3s ease;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
        `;
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        document.body.appendChild(scrollBtn);
    }
    
    if (scrollTop > 300) {
        scrollBtn.style.opacity = '1';
        scrollBtn.style.visibility = 'visible';
    } else {
        scrollBtn.style.opacity = '0';
        scrollBtn.style.visibility = 'hidden';
    }
});

// Project and Blog Read More functionality using event delegation
document.addEventListener('click', function(e) {
    // Handle project Read More buttons
    if (e.target.classList.contains('btn-read-more')) {
        console.log('Read More button clicked!');
        const projectCard = e.target.closest('.project-card');
        if (projectCard) {
            const projectTitle = projectCard.querySelector('h3').textContent;
            console.log('Project title:', projectTitle);
            showProjectModal(projectTitle);
        }
    }
    
    // Handle blog Read More buttons
    if (e.target.classList.contains('btn-read-blog')) {
        // handled by inline onclick
    }
});

console.log('Portfolio script loaded successfully!');
console.log('Read More buttons found:', document.querySelectorAll('.btn-read-more').length);

// Function to open project links
function openProjectLink(projectTitle, type) {
    if (typeof projectLinks !== 'undefined' && projectLinks[projectTitle]) {
        const url = projectLinks[projectTitle][type];
        if (url && !url.includes('your-')) {
            window.open(url, '_blank');
        } else {
            showAlert(`${type === 'demo' ? 'Live demo' : 'Source code'} coming soon!`, 'success');
        }
    } else {
        showAlert(`${type === 'demo' ? 'Live demo' : 'Source code'} coming soon!`, 'success');
    }
}

// Project Modal
function showProjectModal(projectTitle) {
    // Remove any existing modal
    const existingModal = document.querySelector('.project-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2.5rem;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    `;
    
    modalContent.innerHTML = `
        <button class="modal-close" style="
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: #f3f4f6;
            border: none;
            font-size: 1.8rem;
            cursor: pointer;
            color: #666;
            width: 35px;
            height: 35px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        ">&times;</button>
        <h2 style="color: #4f46e5; margin-bottom: 1rem; padding-right: 2rem;">${projectTitle}</h2>
        <p style="margin-bottom: 1.5rem; color: #666; line-height: 1.6;">This is a detailed view of the ${projectTitle} project. More information and live demo links will be available soon.</p>
        <div style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
            <button onclick="openProjectLink('${projectTitle}', 'demo')" style="
                background: #4f46e5;
                color: white;
                border: none;
                padding: 0.8rem 1.5rem;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#3730a3'" onmouseout="this.style.background='#4f46e5'">View Live Demo</button>
            <button onclick="openProjectLink('${projectTitle}', 'github')" style="
                background: #e5e7eb;
                color: #333;
                border: none;
                padding: 0.8rem 1.5rem;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#d1d5db'" onmouseout="this.style.background='#e5e7eb'">View Source Code</button>
        </div>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modalContent.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    closeBtn.addEventListener('mouseover', () => {
        closeBtn.style.background = '#e5e7eb';
    });
    
    closeBtn.addEventListener('mouseout', () => {
        closeBtn.style.background = '#f3f4f6';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Add fade in animation for modal
const modalStyle = document.createElement('style');
modalStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(modalStyle);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.about-card, .project-card, .blog-card, .resume-section');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
});

// Typing effect for home section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const titleElement = document.querySelector('.home-text h2');
    if (titleElement) {
        const originalText = titleElement.textContent;
        typeWriter(titleElement, originalText, 150);
    }
});

// Animated Counter for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Blog Data
const blogData = {
    savor: {
        title: 'How I Built a Recipe App with Role-Based Access Using MERN Stack',
        date: 'Mar 10, 2025',
        tag: 'Web Dev',
        content: `
            <p>Building SAVOR SPHERE was one of my most exciting full-stack projects. The idea was simple — create a platform where food lovers can discover, contribute, and manage recipes easily. But the real challenge was making it secure and organized.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">🔐 Authentication & Role-Based Access</h4>
            <p>I implemented JWT-based authentication to ensure only registered users could access the platform. The role-based system differentiates between <strong>admins</strong> (who can manage all recipes and users) and <strong>regular users</strong> (who can add and browse recipes).</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">🍽️ Recipe Management</h4>
            <p>Users can create, edit, and delete their own recipes. Each recipe includes ingredients, steps, category tags, and images. Admins have full control over content moderation.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">⚙️ Tech Stack</h4>
            <p>The app is built using <strong>MongoDB</strong> for data storage, <strong>Express.js</strong> for the backend API, <strong>React</strong> for the frontend UI, and <strong>Node.js</strong> as the runtime — the complete MERN stack.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">📌 Key Takeaway</h4>
            <p>This project taught me how to design scalable REST APIs, handle authentication securely, and build a clean user experience with React.</p>
        `
    },
    skillsync: {
        title: 'Skill Bartering in the Digital Age: Building SKILLSYNC',
        date: 'Jan 20, 2026',
        tag: 'Community & Tech',
        content: `
            <p>What if you could learn graphic design by teaching someone Python? That's the core idea behind <strong>SKILLSYNC</strong> — a platform where skills are the currency.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">💡 The Problem</h4>
            <p>Not everyone can afford online courses or coaching. But most people have a skill someone else wants to learn. SKILLSYNC bridges this gap by enabling peer-to-peer skill exchange without any monetary transactions.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">👤 How It Works</h4>
            <p>Users create a profile listing the skills they can teach and the skills they want to learn. The platform matches them with compatible learners, and they can connect via built-in messaging and schedule sessions together.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">🛠️ Features Built</h4>
            <p>The platform includes <strong>user profiles</strong>, <strong>skill listings</strong>, <strong>real-time messaging</strong>, and a <strong>session scheduling</strong> system — all designed to make collaboration smooth and effective.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">📌 Key Takeaway</h4>
            <p>SKILLSYNC pushed me to think beyond just coding — it made me think about community, accessibility, and user experience.</p>
        `
    },
    guardian: {
        title: 'How AI Detects Motion & Voice Threats: Inside Guardian AI',
        date: 'Feb 5, 2025',
        tag: 'AI/ML',
        content: `
            <p>Security systems have evolved dramatically. Guardian AI is my attempt to bring intelligent, real-time surveillance using the power of AI — combining computer vision and natural language processing.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">👁️ Motion Detection with OpenCV</h4>
            <p>Using <strong>OpenCV</strong>, the system continuously monitors video frames and detects unusual motion patterns. It compares background frames with live feed to identify movement and trigger alerts instantly.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">🎙️ Voice Threat Detection</h4>
            <p>The NLP component analyzes audio input in real time to identify threatening keywords or distress signals. This adds an extra layer of security beyond what cameras alone can provide.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">🤖 AI Decision Making</h4>
            <p>Both motion and voice inputs feed into an AI decision engine that determines the threat level and sends appropriate alerts with minimal false alarms.</p>
            <h4 style="color:#4f46e5;margin:1rem 0 0.5rem">📌 Key Takeaway</h4>
            <p>Guardian AI was my deepest dive into AI/ML. It taught me how to work with real-time data streams, integrate multiple AI models, and build systems that make intelligent decisions autonomously.</p>
        `
    }
};

function showBlogModal(key) {
    const blog = blogData[key];
    const existing = document.querySelector('.blog-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'blog-modal';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); display: flex; align-items: center;
        justify-content: center; z-index: 10000; animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="background: white; padding: 2.5rem; border-radius: 15px; max-width: 650px;
            width: 90%; max-height: 80vh; overflow-y: auto; position: relative;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
            <button onclick="this.closest('.blog-modal').remove()" style="
                position: absolute; top: 1rem; right: 1rem; background: #f3f4f6;
                border: none; font-size: 1.8rem; cursor: pointer; color: #666;
                width: 35px; height: 35px; border-radius: 50%; display: flex;
                align-items: center; justify-content: center;">&times;</button>
            <div style="margin-bottom: 0.5rem; display: flex; gap: 1rem; font-size: 0.85rem; color: #888;">
                <span><i class="fas fa-calendar"></i> ${blog.date}</span>
                <span><i class="fas fa-tag"></i> ${blog.tag}</span>
            </div>
            <h2 style="color: #4f46e5; margin-bottom: 1.5rem; padding-right: 2rem; line-height: 1.4;">${blog.title}</h2>
            <div style="color: #444; line-height: 1.8; font-size: 0.95rem;">${blog.content}</div>
        </div>
    `;

    modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
    document.body.appendChild(modal);
}