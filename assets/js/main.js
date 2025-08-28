// Flash Image Preview - Main JavaScript File

// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    // Initialize navigation
    initMobileMenu();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize animations
    initScrollAnimations();
    
    // Initialize image tools
    initImageTools();
    
    // Initialize games
    initGameHandlers();
    
    // Initialize newsletter form
    initNewsletterForm();
    
    // Initialize search functionality
    initSearchFunctionality();
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Initialize performance monitoring
    initPerformanceMonitoring();
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// Smooth Scrolling for Anchor Links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .tool-item, .game-card, .step, .benefit-item, .faq-item');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Image Tools Functionality
function initImageTools() {
    // Image viewer functionality
    initImageViewer();
    
    // Image converter functionality
    initImageConverter();
    
    // Image resizer functionality
    initImageResizer();
    
    // Batch processing functionality
    initBatchProcessor();
}

// Image Viewer
function initImageViewer() {
    const imageViewerElements = document.querySelectorAll('[data-image-viewer]');
    
    imageViewerElements.forEach(element => {
        element.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image-src') || this.src;
            if (imageSrc) {
                openImageModal(imageSrc);
            }
        });
    });
}

// Open Image Modal
function openImageModal(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <img src="${imageSrc}" alt="Image Preview" class="modal-image">
                <div class="modal-controls">
                    <button class="btn btn-secondary" onclick="downloadImage('${imageSrc}')">Download</button>
                    <button class="btn btn-secondary" onclick="shareImage('${imageSrc}')">Share</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => closeModal(modal));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(modal);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal(modal);
    });
}

// Close Modal
function closeModal(modal) {
    modal.classList.add('closing');
    setTimeout(() => {
        if (modal && modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// Download Image
function downloadImage(imageSrc) {
    const link = document.createElement('a');
    link.download = 'image_' + Date.now();
    link.href = imageSrc;
    link.click();
}

// Share Image
function shareImage(imageSrc) {
    if (navigator.share) {
        navigator.share({
            title: 'Check out this image from Flash Image Preview',
            url: imageSrc
        });
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(imageSrc).then(() => {
            showNotification('Image URL copied to clipboard!');
        });
    }
}

// Image Converter
function initImageConverter() {
    const converterForms = document.querySelectorAll('.image-converter-form');
    
    converterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fileInput = form.querySelector('input[type="file"]');
            const formatSelect = form.querySelector('select[name="format"]');
            const qualitySlider = form.querySelector('input[type="range"]');
            
            if (fileInput.files.length > 0) {
                const file = fileInput.files[0];
                const targetFormat = formatSelect.value;
                const quality = qualitySlider ? qualitySlider.value / 100 : 0.9;
                
                convertImage(file, targetFormat, quality);
            }
        });
    });
}

// Convert Image
function convertImage(file, targetFormat, quality) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = function() {
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx.drawImage(img, 0, 0);
        
        const mimeType = `image/${targetFormat}`;
        const dataURL = canvas.toDataURL(mimeType, quality);
        
        // Create download link
        const link = document.createElement('a');
        link.download = `converted_image.${targetFormat}`;
        link.href = dataURL;
        link.click();
        
        showNotification(`Image converted to ${targetFormat.toUpperCase()} successfully!`);
    };
    
    img.src = URL.createObjectURL(file);
}

// Image Resizer
function initImageResizer() {
    const resizerForms = document.querySelectorAll('.image-resizer-form');
    
    resizerForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fileInput = form.querySelector('input[type="file"]');
            const widthInput = form.querySelector('input[name="width"]');
            const heightInput = form.querySelector('input[name="height"]');
            const maintainAspect = form.querySelector('input[name="maintain-aspect"]');
            
            if (fileInput.files.length > 0) {
                const file = fileInput.files[0];
                const width = parseInt(widthInput.value);
                const height = parseInt(heightInput.value);
                const keepAspect = maintainAspect ? maintainAspect.checked : true;
                
                resizeImage(file, width, height, keepAspect);
            }
        });
    });
}

// Resize Image
function resizeImage(file, targetWidth, targetHeight, keepAspectRatio) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = function() {
        let { width, height } = img;
        
        if (keepAspectRatio) {
            const aspectRatio = width / height;
            
            if (targetWidth && !targetHeight) {
                height = targetWidth / aspectRatio;
                width = targetWidth;
            } else if (targetHeight && !targetWidth) {
                width = targetHeight * aspectRatio;
                height = targetHeight;
            } else if (targetWidth && targetHeight) {
                if (targetWidth / targetHeight > aspectRatio) {
                    width = targetHeight * aspectRatio;
                    height = targetHeight;
                } else {
                    width = targetWidth;
                    height = targetWidth / aspectRatio;
                }
            }
        } else {
            width = targetWidth || width;
            height = targetHeight || height;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        ctx.drawImage(img, 0, 0, width, height);
        
        const dataURL = canvas.toDataURL('image/png');
        
        // Create download link
        const link = document.createElement('a');
        link.download = 'resized_image.png';
        link.href = dataURL;
        link.click();
        
        showNotification(`Image resized to ${Math.round(width)}x${Math.round(height)} successfully!`);
    };
    
    img.src = URL.createObjectURL(file);
}

// Batch Processor
function initBatchProcessor() {
    const batchForms = document.querySelectorAll('.batch-processor-form');
    
    batchForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fileInput = form.querySelector('input[type="file"][multiple]');
            const operation = form.querySelector('select[name="operation"]').value;
            
            if (fileInput.files.length > 0) {
                processBatchFiles(Array.from(fileInput.files), operation);
            }
        });
    });
}

// Process Batch Files
function processBatchFiles(files, operation) {
    const totalFiles = files.length;
    let processedFiles = 0;
    
    showProgressBar(0, totalFiles);
    
    files.forEach((file, index) => {
        setTimeout(() => {
            switch (operation) {
                case 'convert':
                    convertImage(file, 'png', 0.9);
                    break;
                case 'resize':
                    resizeImage(file, 800, 600, true);
                    break;
                case 'compress':
                    convertImage(file, 'jpg', 0.7);
                    break;
            }
            
            processedFiles++;
            updateProgressBar(processedFiles, totalFiles);
            
            if (processedFiles === totalFiles) {
                hideProgressBar();
                showNotification(`Batch processing completed! ${totalFiles} files processed.`);
            }
        }, index * 100); // Stagger processing
    });
}

// Progress Bar
function showProgressBar(current, total) {
    let progressBar = document.querySelector('.progress-bar-container');
    
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'progress-bar-container';
        progressBar.innerHTML = `
            <div class="progress-bar">
                <div class="progress-bar-fill"></div>
                <span class="progress-text">0%</span>
            </div>
        `;
        document.body.appendChild(progressBar);
    }
    
    updateProgressBar(current, total);
}

function updateProgressBar(current, total) {
    const progressFill = document.querySelector('.progress-bar-fill');
    const progressText = document.querySelector('.progress-text');
    
    const percentage = Math.round((current / total) * 100);
    
    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${percentage}%`;
}

function hideProgressBar() {
    const progressBar = document.querySelector('.progress-bar-container');
    if (progressBar) {
        setTimeout(() => {
            progressBar.remove();
        }, 2000);
    }
}

// Game Handlers
function initGameHandlers() {
    const gameElements = document.querySelectorAll('.game-card, .game-item');
    
    gameElements.forEach(element => {
        element.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-game')) {
                e.preventDefault();
                const gameUrl = this.getAttribute('data-game-url') || e.target.href;
                if (gameUrl) {
                    openGameModal(gameUrl);
                }
            }
        });
    });
}

// Open Game Modal
function openGameModal(gameUrl) {
    const modal = document.createElement('div');
    modal.className = 'game-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content game-modal-content">
                <button class="modal-close">&times;</button>
                <iframe src="${gameUrl}" width="100%" height="500" frameborder="0" allowfullscreen></iframe>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', () => closeModal(modal));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(modal);
    });
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
                subscribeToNewsletter(email);
                emailInput.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    });
}

// Subscribe to Newsletter
function subscribeToNewsletter(email) {
    // Simulate API call
    showNotification('Processing subscription...', 'info');
    
    setTimeout(() => {
        // Simulate successful subscription
        showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
        
        // Track subscription event
        if (typeof gtag !== 'undefined') {
            gtag('event', 'newsletter_signup', {
                'event_category': 'engagement',
                'event_label': 'header_newsletter'
            });
        }
    }, 1000);
}

// Search Functionality
function initSearchFunctionality() {
    const searchInputs = document.querySelectorAll('input[type="search"], .search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', debounce(function() {
            const query = this.value.trim();
            if (query.length >= 3) {
                performSearch(query);
            }
        }, 300));
    });
}

// Perform Search
function performSearch(query) {
    // Implement search functionality
    console.log('Searching for:', query);
    
    // Track search event
    if (typeof gtag !== 'undefined') {
        gtag('event', 'search', {
            'event_category': 'engagement',
            'search_term': query
        });
    }
}

// Lazy Loading
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// Performance Monitoring
function initPerformanceMonitoring() {
    // Monitor Core Web Vitals
    if ('web-vitals' in window) {
        // LCP (Largest Contentful Paint)
        window.webVitals.getLCP((metric) => {
            console.log('LCP:', metric);
        });
        
        // FID (First Input Delay)
        window.webVitals.getFID((metric) => {
            console.log('FID:', metric);
        });
        
        // CLS (Cumulative Layout Shift)
        window.webVitals.getCLS((metric) => {
            console.log('CLS:', metric);
        });
    }
    
    // Monitor page load time
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page Load Time:', loadTime + 'ms');
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'timing_complete', {
                'name': 'load',
                'value': loadTime
            });
        }
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exception', {
            'description': e.error.toString(),
            'fatal': false
        });
    }
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        convertImage,
        resizeImage,
        isValidEmail,
        debounce
    };
}