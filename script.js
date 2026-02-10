// ========================================
// RAPHVELLE HOTEL - JAVASCRIPT
// ========================================

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add smooth scroll to all nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        smoothScroll(target);
    });
});

// ========== BOOKING MODAL ==========
function showBooking() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBooking() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBooking();
    }
});

// Handle booking form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    
    // Here you would normally send data to a server
    // For now, we'll show an alert
    alert('Thank you for your reservation request! Our team will contact you shortly to confirm your booking.');
    closeBooking();
    this.reset();
});

// Set minimum date for check-in to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkin').setAttribute('min', today);

// Update checkout minimum date when check-in changes
document.getElementById('checkin').addEventListener('change', function() {
    const checkinDate = new Date(this.value);
    checkinDate.setDate(checkinDate.getDate() + 1);
    const minCheckout = checkinDate.toISOString().split('T')[0];
    document.getElementById('checkout').setAttribute('min', minCheckout);
});

// ========== MENU SIDEBAR ==========
const menuBtn = document.getElementById('menuBtn');
const menuSidebar = document.getElementById('menuSidebar');

menuBtn.addEventListener('click', function() {
    menuSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeMenu() {
    menuSidebar.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close menu when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === menuSidebar) {
        closeMenu();
    }
});

// ========== ROOM DETAILS ==========
function showRoomDetails(roomType) {
    const roomDetails = {
        deluxe: {
            title: 'Deluxe Room',
            description: 'Our Deluxe Rooms offer 35 square meters of refined comfort with modern amenities.',
            amenities: [
                'King or Twin Beds',
                'Air Conditioning',
                'Flat-screen TV',
                'Complimentary Wi-Fi',
                'Mini Bar',
                'Safe',
                'Work Desk',
                'En-suite Bathroom',
                'Premium Toiletries',
                '24-hour Room Service'
            ],
            price: '₦45,000'
        },
        executive: {
            title: 'Executive Suite',
            description: 'The Executive Suite provides 55 square meters of sophisticated space with separate living area.',
            amenities: [
                'King Bed',
                'Separate Living Room',
                'Air Conditioning',
                'Large Flat-screen TV',
                'Complimentary Wi-Fi',
                'Mini Bar & Coffee Machine',
                'Safe',
                'Executive Work Desk',
                'Luxury Bathroom with Bathtub',
                'Premium Toiletries',
                'Complimentary Breakfast',
                '24-hour Room Service'
            ],
            price: '₦75,000'
        },
        presidential: {
            title: 'Presidential Suite',
            description: 'The Presidential Suite offers 85 square meters of unparalleled luxury with panoramic views.',
            amenities: [
                'Master Bedroom with King Bed',
                'Spacious Living & Dining Areas',
                'Guest Bathroom',
                'Air Conditioning',
                'Multiple Flat-screen TVs',
                'High-speed Wi-Fi',
                'Full Bar & Espresso Machine',
                'Safe',
                'Executive Office Area',
                'Master Bathroom with Jacuzzi',
                'Premium Amenities',
                'Private Balcony',
                'Butler Service',
                'Complimentary Breakfast & Minibar',
                '24-hour Concierge'
            ],
            price: '₦150,000'
        }
    };
    
    const room = roomDetails[roomType];
    
    let amenitiesList = room.amenities.map(amenity => `<li>${amenity}</li>`).join('');
    
    const modalContent = `
        <div class="modal active" id="roomDetailsModal" onclick="if(event.target === this) closeRoomDetails()">
            <div class="modal-content">
                <span class="close-modal" onclick="closeRoomDetails()">&times;</span>
                <h2>${room.title}</h2>
                <p style="font-size: 1.1rem; color: #666; margin-bottom: 2rem;">${room.description}</p>
                <h3 style="font-family: 'Playfair Display', serif; color: #4A1D6B; margin-bottom: 1rem;">Amenities</h3>
                <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
                    ${amenitiesList}
                </ul>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 2px solid #E5E5E5; padding-top: 2rem;">
                    <div style="font-size: 1.8rem; font-weight: 600; color: #D4AF37;">
                        From ${room.price}/night
                    </div>
                    <button class="btn-submit" onclick="closeRoomDetails(); showBooking();" style="width: auto; padding: 1rem 2rem;">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = modalContent;
    document.body.appendChild(modalDiv.firstElementChild);
    document.body.style.overflow = 'hidden';
}

function closeRoomDetails() {
    const modal = document.getElementById('roomDetailsModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// ========== CONTACT FORM ==========
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Here you would normally send data to a server
    alert('Thank you for your message! We will get back to you shortly.');
    this.reset();
});

// ========== GALLERY LIGHTBOX ==========
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${img.src}" alt="${img.alt}">
            </div>
        `;
        
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 3000;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        `;
        
        const content = lightbox.querySelector('.lightbox-content');
        content.style.cssText = `
            position: relative;
            max-width: 90%;
            max-height: 90%;
        `;
        
        const close = lightbox.querySelector('.lightbox-close');
        close.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            font-size: 40px;
            color: white;
            cursor: pointer;
        `;
        
        const lightboxImg = lightbox.querySelector('img');
        lightboxImg.style.cssText = `
            max-width: 100%;
            max-height: 90vh;
            border-radius: 8px;
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox || e.target === close) {
                lightbox.remove();
                document.body.style.overflow = 'auto';
            }
        });
    });
});

// ========== ANIMATION ON SCROLL ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.feature-card, .room-card, .gallery-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ========== PRELOADER (Optional) ==========
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

console.log('Raphvelle Hotel Website Loaded Successfully! 🏨');
