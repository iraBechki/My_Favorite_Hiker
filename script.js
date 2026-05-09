document.addEventListener('DOMContentLoaded', () => {
    // Set the date to May 10, 2026 as requested
    const dateElement = document.getElementById('currentDate');
    dateElement.textContent = `Posted on May 10, 2026 • From your partner in adventure`;

    // Virtual Hug Button Logic
    const hugBtn = document.getElementById('hugBtn');
    const hugMessage = document.getElementById('hugMessage');
    let isMessageShowing = false;

    hugBtn.addEventListener('click', () => {
        if (!isMessageShowing) {
            hugMessage.classList.remove('hidden');
            hugBtn.textContent = 'Hug Sent!';
            hugBtn.style.backgroundColor = '#4CAF50';
            isMessageShowing = true;

            setTimeout(() => {
                hugMessage.classList.add('hidden');
                setTimeout(() => {
                    hugBtn.textContent = 'Send another?';
                    hugBtn.style.backgroundColor = '';
                    isMessageShowing = false;
                }, 500);
            }, 4000);
        }
    });

    // Audio Player Logic
    const audio = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playBtn');
    const progress = document.getElementById('progress');
    const entryOverlay = document.getElementById('entryOverlay');
    const enterBtn = document.getElementById('enterBtn');

    // Handle Entry and Autoplay
    enterBtn.addEventListener('click', () => {
        // Skip first 20 seconds
        audio.currentTime = 20;
        
        // Play song
        audio.play().then(() => {
            playBtn.textContent = '⏸ Pause Mixtape';
        }).catch(error => {
            console.log("Autoplay blocked or error:", error);
        });

        // Hide overlay
        entryOverlay.classList.add('fade-out');
    });

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playBtn.textContent = '⏸ Pause Mixtape';
        } else {
            audio.pause();
            playBtn.textContent = '▶ Play Mixtape';
        }
    });

    audio.addEventListener('timeupdate', () => {
        const percentage = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percentage + '%';
    });

    audio.addEventListener('ended', () => {
        playBtn.textContent = '▶ Play Mixtape';
        progress.style.width = '0%';
    });

    // Subtle parallax effect on the postcard
    document.addEventListener('mousemove', (e) => {
        const postcard = document.getElementById('mainPostcard');
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        
        // Only apply if screen is large enough
        if (window.innerWidth > 768) {
            postcard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    // Reset transform on mouse leave
    document.addEventListener('mouseleave', () => {
        const postcard = document.getElementById('mainPostcard');
        postcard.style.transform = `rotateY(0deg) rotateX(0deg)`;
        postcard.style.transition = 'transform 0.5s ease';
    });

    document.addEventListener('mouseenter', () => {
        const postcard = document.getElementById('mainPostcard');
        postcard.style.transition = 'none';
    });
});
