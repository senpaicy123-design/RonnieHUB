document.addEventListener('DOMContentLoaded', () => {
    const ageCheckbox = document.getElementById('ageVerifiedToggle');
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    try {
        if (sessionStorage.getItem('ronniehub_verified') === 'true' && ageCheckbox) {
            ageCheckbox.checked = true;
        }
        if (ageCheckbox) {
            ageCheckbox.addEventListener('change', () => {
                if (ageCheckbox.checked) {
                    sessionStorage.setItem('ronniehub_verified', 'true');
                }
            });
        }
    } catch (e) {}

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    function filterVideos() {
        const query = searchInput.value.toLowerCase();
        document.querySelectorAll('.video-card').forEach(card => {
            const title = card.querySelector('.video-title').textContent.toLowerCase();
            card.style.display = title.includes(query) ? 'block' : 'none';
        });
    }

    if (searchInput) searchInput.addEventListener('keyup', filterVideos);
    if (searchBtn) searchBtn.addEventListener('click', filterVideos);
});