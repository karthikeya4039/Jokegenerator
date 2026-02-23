// Joke Generator JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const jokeButton = document.getElementById('jokeButton');
    const buttonText = document.getElementById('buttonText');
    const jokeContainer = document.querySelector('.joke-container');

    // Loading state management
    function setLoadingState(loading) {
        if (loading) {
            buttonText.textContent = '⏳ Loading...';
            jokeButton.classList.add('loading');
            jokeContainer.style.opacity = '0.7';
        } else {
            buttonText.textContent = '🤣 Get Another Joke';
            jokeButton.classList.remove('loading');
            jokeContainer.style.opacity = '1';
        }
    }

    // Add click handler
    jokeButton.addEventListener('click', function(e) {
        // Add visual feedback
        setLoadingState(true);

        // Add click ripple effect
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        this.appendChild(ripple);

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size/2 + 'px';
        ripple.style.top = e.clientY - rect.top - size/2 + 'px';

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });

    // Add fade-in animation to jokes on load
    const jokeElements = document.querySelectorAll('.joke-setup, .joke-punchline');
    jokeElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
        element.classList.add('animate-in');
    });

    // Add keyboard support
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space' || e.code === 'Enter') {
            e.preventDefault();
            jokeButton.click();
        }
    });

    // Add joke rating system (visual only)
    function addJokeRating() {
        const ratingContainer = document.createElement('div');
        ratingContainer.className = 'rating-container';
        ratingContainer.innerHTML = `
            <div class="rating">
                <span class="rating-text">Rate this joke:</span>
                <button class="rating-btn" data-rating="1">😄</button>
                <button class="rating-btn" data-rating="2">😂</button>
                <button class="rating-btn" data-rating="3">🤣</button>
            </div>
        `;

        // Insert after joke container
        jokeContainer.parentNode.insertBefore(ratingContainer, jokeContainer.nextSibling);

        // Add rating button handlers
        const ratingBtns = document.querySelectorAll('.rating-btn');
        ratingBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                ratingBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');

                // Show thank you message
                const thankYou = document.createElement('div');
                thankYou.className = 'thank-you';
                thankYou.textContent = 'Thanks for rating! 🎉';
                this.parentNode.appendChild(thankYou);

                setTimeout(() => {
                    thankYou.remove();
                }, 2000);
            });
        });
    }

    // Add rating system after a short delay
    setTimeout(addJokeRating, 1000);

    // Add some fun animations
    function addFloatingEmojis() {
        const emojis = ['😂', '🤣', '😄', '😆', '🙃'];
        const container = document.querySelector('.container');

        function createFloatingEmoji() {
            const emoji = document.createElement('div');
            emoji.className = 'floating-emoji';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.animationDuration = (Math.random() * 3 + 2) + 's';
            emoji.style.fontSize = (Math.random() * 20 + 20) + 'px';

            container.appendChild(emoji);

            setTimeout(() => {
                emoji.remove();
            }, 5000);
        }

        // Create floating emojis occasionally
        setInterval(createFloatingEmoji, 3000);
    }

    // Add floating emojis for extra fun
    addFloatingEmojis();
});