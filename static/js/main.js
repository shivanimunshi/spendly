// main.js — students will add JavaScript here as features are built

// ------------------------------------------------------------------ //
// Demo video modal                                                    //
// ------------------------------------------------------------------ //

(function () {
    const overlay = document.getElementById('demo-modal');
    if (!overlay) return;

    const iframe  = document.getElementById('demo-iframe');
    const openBtn = document.getElementById('open-demo-modal');
    const closeBtn = document.getElementById('close-demo-modal');

    function openModal(e) {
        e.preventDefault();
        // Load the iframe src only when opening so video doesn't preload
        if (!iframe.src) iframe.src = iframe.dataset.src;
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        // Stop the video by clearing src, then restore data-src for next open
        iframe.src = '';
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    // Close when clicking the backdrop (not the modal box itself)
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal();
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    });
}());
