// Open House Data - Sydney Edition
const houses = [
    {
        address: "123 Harbour View Drive, Bondi",
        price: "$2.1M",
        features: "3 bed, 2 bath, ocean views, renovated kitchen",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop"
    },
    {
        address: "456 Beach Road, Coogee",
        price: "$1.8M",
        features: "2 bed, 1 bath, beachfront, tiny balcony",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
    },
    {
        address: "789 Suburban Lane, Parramatta",
        price: "$950,000",
        features: "4 bed, 2 bath, needs renovation, great bones",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
    },
    {
        address: "321 Hipster Avenue, Newtown",
        price: "$1.2M",
        features: "2 bed, 1 bath, exposed brick, no parking",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop"
    },
    {
        address: "555 Family Court, Castle Hill",
        price: "$1.6M",
        features: "5 bed, 3 bath, pool, massive backyard",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop"
    },
    {
        address: "888 Tiny Terrace, Surry Hills",
        price: "$1.1M",
        features: "1 bed, 1 bath, perfect for one person, maybe",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop"
    },
    {
        address: "999 Fixer Upper, Marrickville",
        price: "$850,000",
        features: "3 bed, 1 bath, needs everything, but character!",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop"
    },
    {
        address: "111 Overpriced Place, Vaucluse",
        price: "$4.5M",
        features: "4 bed, 3 bath, marble everywhere, harbour views",
        image: "https://images.unsplash.com/photo-1600607688969-a5dcd3172e22?w=800&h=600&fit=crop"
    },
    {
        address: "222 Modern Apartment, Pyrmont",
        price: "$1.3M",
        features: "2 bed, 2 bath, city views, modern finish",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
    },
    {
        address: "333 Heritage Home, Balmain",
        price: "$1.9M",
        features: "3 bed, 2 bath, period features, character home",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop"
    }
];

// Game State
let currentHouseIndex = 0;
let ratings = [];
let housesVisited = 0;
let totalRating = 0;
let agentFriendship = 0;

// Onion Responses
const onionResponses = [
    "Nope. Still not eating onion.",
    "Nice try, but I can smell it from here.",
    "Absolutely not. My taste buds have standards.",
    "I'd rather eat my own cold fried rice (which has no onion, by the way).",
    "Onion? In this economy? No thanks.",
    "I don't care if it's 'caramelized' - still onion.",
    "My body is a temple, and that temple is onion-free.",
    "I can taste onion from a mile away. Don't even try.",
    "Onion-free since forever. Not changing now.",
    "I'd rather go to another open house than eat onion."
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeOpenHouseGame();
    initializeInterestCards();
    initializeOnionButton();
    initializeRiceButton();
    initializeAgentButton();
    updateStats();
});

// Real Estate Agent Button
function initializeAgentButton() {
    const agentBtn = document.getElementById('agentBtn');
    if (agentBtn) {
        agentBtn.addEventListener('click', function() {
            agentFriendship += 3;
            updateStats();
            
            // Show a fun message with Sydney/Australian humor
            const messages = [
                "Agent: 'This Bondi place is a steal at $2.1M!' You: 'Steal? More like armed robbery!' 😂 +3 friendship",
                "You asked if the 'coastal breeze' is code for 'can't afford heating'. Agent laughed! +3 friendship",
                "Agent: 'It's got character!' You: 'So does my ex, and I'm not buying that either!' 🤣 +3 friendship",
                "You mentioned Sydney house prices are more inflated than a pool floatie. Agent nodded knowingly. +3 friendship",
                "Agent: 'Great investment opportunity!' You: 'For who? The bank?' 😅 +3 friendship",
                "You asked if 'renovator's delight' means 'needs everything'. Agent: 'Pretty much, yeah.' +3 friendship",
                "You joked that Sydney real estate is the only thing more expensive than avo on toast. Agent chuckled! +3 friendship",
                "Agent showed you a 'studio apartment'. You: 'Mate, that's a cupboard with ambition!' 🏠 +3 friendship",
                "You asked if the 'harbour views' are visible with binoculars. Agent: 'Maybe on a clear day...' +3 friendship",
                "Agent: 'It's got potential!' You: 'So does my gym membership!' 💪 +3 friendship",
                "You joked that buying in Sydney requires selling a kidney. Agent: 'Or two!' 😂 +3 friendship",
                "You asked if 'cosy' means 'you'll hit your head on the ceiling'. Agent confirmed. +3 friendship",
                "Agent: 'It's a great starter home!' You: 'Starter? More like a finisher for my bank account!' +3 friendship",
                "You mentioned that Sydney prices make Melbourne look reasonable. Agent: 'Don't tell them that!' +3 friendship",
                "Agent: 'The location is unbeatable!' You: 'So is the price... unbeatable by me!' 😅 +3 friendship",
                "You asked if 'period features' means 'everything's broken'. Agent laughed nervously. +3 friendship",
                "You joked that Sydney real estate agents need therapy degrees. Agent: 'We do!' +3 friendship",
                "Agent: 'It's got great bones!' You: 'Does it come with the rest of the skeleton?' 🦴 +3 friendship",
                "You asked if 'fixer upper' is code for 'money pit'. Agent: 'Pretty much!' +3 friendship",
                "You joked that Sydney house prices are like a bad joke - nobody's laughing! Agent chuckled. +3 friendship",
                "Agent: 'It's a unique opportunity!' You: 'Unique as in uniquely expensive?' 😂 +3 friendship",
                "You asked if the 'lock-up garage' fits a car or a bicycle. Agent avoided eye contact. +3 friendship",
                "You mentioned that Sydney real estate makes you miss renting. Agent: 'Don't say that too loud!' +3 friendship",
                "Agent: 'It's got street appeal!' You: 'Does it appeal to my wallet? No.' 🚫 +3 friendship",
                "You joked that Sydney house hunting is like dating - lots of disappointment, occasional hope! +3 friendship",
                "Agent: 'The market's hot right now!' You: 'So is my frustration!' 🔥 +3 friendship",
                "You asked if 'original condition' means 'nothing's been fixed since 1985'. Agent nodded. +3 friendship",
                "You joked that Sydney prices are so high, even the agents can't afford them! +3 friendship",
                "Agent: 'It's a lifestyle property!' You: 'My lifestyle is not being broke!' 💸 +3 friendship",
                "You asked if 'potential' is the real estate word for 'needs work'. Agent: 'Bingo!' +3 friendship"
            ];
            const message = messages[Math.floor(Math.random() * messages.length)];
            
            showTemporaryMessage(message);
            
            // Animate button
            this.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    }
}

function showTemporaryMessage(message) {
    const tempMsg = document.createElement('div');
    tempMsg.textContent = message;
    tempMsg.style.cssText = `
        position: fixed;
        top: 25%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, var(--accent-color), var(--light-color));
        color: var(--dark-color);
        padding: 20px 25px;
        border-radius: 15px;
        font-size: 0.95rem;
        font-weight: 600;
        z-index: 1000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        animation: fadeIn 0.3s ease;
        max-width: 85%;
        text-align: center;
        line-height: 1.5;
        border: 2px solid var(--primary-color);
    `;
    
    document.body.appendChild(tempMsg);
    
    setTimeout(() => {
        tempMsg.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(tempMsg);
        }, 300);
    }, 3500);
}

// Open House Game
function initializeOpenHouseGame() {
    const stars = document.querySelectorAll('.star');
    const nextHouseBtn = document.getElementById('nextHouseBtn');
    const ratingFeedback = document.getElementById('ratingFeedback');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            setRating(rating);
        });
        
        star.addEventListener('touchstart', function(e) {
            e.preventDefault();
            const rating = parseInt(this.dataset.rating);
            setRating(rating);
        });
    });
    
    nextHouseBtn.addEventListener('click', function() {
        if (getCurrentRating() > 0) {
            nextHouse();
        } else {
            ratingFeedback.textContent = "Rate this house first!";
            ratingFeedback.style.color = 'var(--primary-color)';
            setTimeout(() => {
                ratingFeedback.textContent = "Tap a star to rate!";
                ratingFeedback.style.color = '';
            }, 2000);
        }
    });
    
    displayHouse(currentHouseIndex);
}

function setRating(rating) {
    const stars = document.querySelectorAll('.star');
    const ratingFeedback = document.getElementById('ratingFeedback');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
    
    const feedbacks = [
        "Not even close to buying this one!",
        "Maybe if it was free...",
        "It's okay, but not for me",
        "Actually pretty nice, but still not buying",
        "Wow, I'd actually consider this one!"
    ];
    
    ratingFeedback.textContent = feedbacks[rating - 1];
    ratingFeedback.style.color = rating >= 4 ? 'var(--primary-color)' : 'var(--text-color)';
}

function getCurrentRating() {
    const activeStars = document.querySelectorAll('.star.active');
    return activeStars.length;
}

function nextHouse() {
    const currentRating = getCurrentRating();
    ratings.push(currentRating);
    totalRating += currentRating;
    housesVisited++;
    
    // Increase agent friendship when visiting houses
    agentFriendship += 1;
    // Bonus friendship for high ratings (showing interest)
    if (currentRating >= 4) {
        agentFriendship += 2;
    }
    
    currentHouseIndex = (currentHouseIndex + 1) % houses.length;
    displayHouse(currentHouseIndex);
    
    // Reset stars
    document.querySelectorAll('.star').forEach(star => {
        star.classList.remove('active');
    });
    
    document.getElementById('ratingFeedback').textContent = "Tap a star to rate!";
    document.getElementById('ratingFeedback').style.color = '';
    
    updateStats();
    
    // Add a little celebration if they rated high
    if (currentRating >= 4) {
        celebrateRating();
    }
}

function displayHouse(index) {
    const house = houses[index];
    document.getElementById('houseAddress').textContent = house.address;
    document.getElementById('housePrice').textContent = house.price;
    document.getElementById('houseFeatures').textContent = house.features;
    
    // Update house image
    const houseImage = document.getElementById('houseImage');
    if (houseImage) {
        houseImage.src = house.image;
        houseImage.alt = `House at ${house.address}`;
    }
}

function updateStats() {
    document.getElementById('housesVisited').textContent = housesVisited;
    
    if (ratings.length > 0) {
        const avg = (totalRating / ratings.length).toFixed(1);
        document.getElementById('avgRating').textContent = avg;
    } else {
        document.getElementById('avgRating').textContent = '0';
    }
    
    const wantedToBuy = ratings.filter(r => r >= 4).length;
    document.getElementById('wantedToBuy').textContent = wantedToBuy;
    
    // Update agent friendship counter
    document.getElementById('agentFriendship').textContent = agentFriendship;
    
    // Update friendship status
    updateFriendshipStatus();
}

function updateFriendshipStatus() {
    const statusElement = document.getElementById('friendshipStatus');
    if (!statusElement) return;
    
    let status = '';
    let emoji = '👋';
    
    if (agentFriendship === 0) {
        status = 'Stranger';
        emoji = '👋';
    } else if (agentFriendship < 5) {
        status = 'Acquaintance';
        emoji = '🤝';
    } else if (agentFriendship < 10) {
        status = 'Friend';
        emoji = '😊';
    } else if (agentFriendship < 20) {
        status = 'Good Friend';
        emoji = '😄';
    } else if (agentFriendship < 30) {
        status = 'Best Friend';
        emoji = '🤗';
    } else {
        status = 'BFF Forever';
        emoji = '💕';
    }
    
    statusElement.textContent = `${emoji} ${status}`;
}

function celebrateRating() {
    const houseCard = document.getElementById('houseCard');
    houseCard.style.animation = 'none';
    setTimeout(() => {
        houseCard.style.animation = 'slideIn 0.5s ease';
    }, 10);
}

// Interest Cards
function initializeInterestCards() {
    const cards = document.querySelectorAll('.interest-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const interest = this.dataset.interest;
            showInterestMessage(interest);
        });
        
        card.addEventListener('touchstart', function(e) {
            e.preventDefault();
            const interest = this.dataset.interest;
            showInterestMessage(interest);
        });
    });
}

function showInterestMessage(interest) {
    const messages = {
        socialising: "Let's grab a drink! 🍷",
        gym: "Time to pump some iron! 💪",
        pilates: "Namaste, let's stretch! 🧘",
        'peter-alexander': "New PJs? Don't mind if I do! 👗",
        cooking: "Cold fried rice coming right up! (No onion, obviously) 🍚"
    };
    
    const message = messages[interest] || "That's one of my interests!";
    
    // Create a temporary message
    const tempMsg = document.createElement('div');
    tempMsg.textContent = message;
    tempMsg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--primary-color);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        font-size: 1.2rem;
        font-weight: 600;
        z-index: 1000;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        animation: fadeIn 0.3s ease;
    `;
    
    document.body.appendChild(tempMsg);
    
    setTimeout(() => {
        tempMsg.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(tempMsg);
        }, 300);
    }, 1500);
}

// Onion Button
function initializeOnionButton() {
    const onionBtn = document.getElementById('onionBtn');
    const onionResponse = document.getElementById('onionResponse');
    let clickCount = 0;
    
    onionBtn.addEventListener('click', function() {
        clickCount++;
        const response = onionResponses[Math.floor(Math.random() * onionResponses.length)];
        onionResponse.textContent = response;
        onionResponse.style.animation = 'fadeIn 0.3s ease';
        
        // After 5 clicks, add a special message
        if (clickCount === 5) {
            setTimeout(() => {
                onionResponse.textContent = "Okay, you're persistent. But still no onion. 😤";
            }, 2000);
        }
        
        // Make button shake
        this.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Rice Button
function initializeRiceButton() {
    const riceBtn = document.getElementById('riceBtn');
    const recipeReveal = document.getElementById('recipeReveal');
    
    riceBtn.addEventListener('click', function() {
        recipeReveal.classList.add('show');
        this.textContent = "Told you it's a secret! 😉";
        this.disabled = true;
        this.style.opacity = '0.6';
        this.style.cursor = 'not-allowed';
    });
}

// Smooth scroll for mobile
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

// Add parallax effect on scroll
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && currentScroll < window.innerHeight) {
        const parallax = currentScroll * 0.5;
        heroImage.style.transform = `translateY(${parallax}px) scale(${1 - currentScroll * 0.0005})`;
    }
    
    lastScroll = currentScroll;
});

