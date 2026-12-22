document.addEventListener('DOMContentLoaded', () => {
    const rows = document.querySelectorAll('.chime-row');
    const closeBtn = document.getElementById('closeWelcomeBtn');
    let activeTimer = null;

    rows.forEach((row) => {
        row.addEventListener('click', () => {
            const preset = row.getAttribute('data-sound') || 'pro_chime';
            if (window.AIChimeAudio) {
                window.AIChimeAudio.playChime(preset, 0.85);
            }
            rows.forEach((r) => {
                r.classList.remove('is-playing');
                const cue = r.querySelector('.play-cue');
                if (cue) cue.textContent = 'Play';
            });
            row.classList.add('is-playing');
            const activeCue = row.querySelector('.play-cue');
            if (activeCue) activeCue.textContent = 'Playing';

            if (activeTimer) clearTimeout(activeTimer);
            activeTimer = setTimeout(() => {
                row.classList.remove('is-playing');
                if (activeCue) activeCue.textContent = 'Play';
            }, 900);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.close();
        });
    }
});
