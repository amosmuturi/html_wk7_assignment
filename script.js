
// Global variable for animation duration
let globalFadeDuration = 1000;

// Function to fade in any element
function fadeInElement(selector, duration) {
    const el = document.querySelector(selector);
    if (el) {
        el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
        el.classList.add('visible');
    }
}

// Function to slide an element up or down
function slideElement(selector, direction = 'up', distance = 30) {
    const el = document.querySelector(selector);
    if (el) {
        let translateY = direction === 'up' ? `-${distance}px` : `${distance}px`;
        el.style.transform = `translateY(${translateY})`;
        setTimeout(() => {
            el.style.transform = 'translateY(0)';
        }, 300);
    }
}

// Function to calculate animation delay based on index
function getDelay(index, baseDelay = 200) {
    // Local scope: baseDelay only exists inside this function
    return index * baseDelay;
}

// Function to trigger a DOM change (toggle button color)
function toggleButtonColor(selector, color1, color2) {
    const btn = document.querySelector(selector);
    if (btn) {
        btn.style.backgroundColor = btn.style.backgroundColor === color1 ? color2 : color1;
    }
}

// Reusing functions for animation and DOM changes
document.addEventListener('DOMContentLoaded', function() {
    // Use globalFadeDuration
    fadeInElement('.intro', globalFadeDuration);

    // Slide the button up after fade-in
    setTimeout(() => {
        slideElement('#read-more-btn', 'up', 20);
    }, getDelay(1, 500)); // Delay based on index

    // Toggle button color on click
    document.getElementById('read-more-btn').addEventListener('click', function() {
        toggleButtonColor('#read-more-btn', 'rgb(76, 175, 80)', 'cyan');
    });
});
document.getElementById('animate-btn').addEventListener('click', function() {
    const box = document.getElementById('animate-box');
    box.classList.toggle('animated');
});
document.getElementById('flip-card').addEventListener('click', function() {
    this.classList.toggle('flipped');
});

document.getElementById('start-loader').addEventListener('click', function() {
    document.getElementById('loader').classList.add('active');
});
document.getElementById('stop-loader').addEventListener('click', function() {
    document.getElementById('loader').classList.remove('active');
});

document.getElementById('show-modal').addEventListener('click', function() {
    document.getElementById('modal').classList.add('active');
});
document.getElementById('close-modal').addEventListener('click', function() {
    document.getElementById('modal').classList.remove('active');
});