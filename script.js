document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. EFEK MENGETIK (Halaman Home) ---
    const heroText = document.querySelector('.typing-effect');
    if (heroText) {
        const content = "Christian Yohannes Lobo"; 
        heroText.textContent = ''; 
        let i = 0;

        function typing() {
            if (i < content.length) {
                heroText.textContent += content.charAt(i);
                i++;
                setTimeout(typing, 100);
            }
        }
        typing();
    }

    // --- 2. MODAL LIGHTBOX (Halaman Gallery) ---
    const modal = document.getElementById("galleryModal");
    const modalImg = document.getElementById("imgFull");
    const captionText = document.getElementById("caption");
    // Gunakan selector yang lebih spesifik ke gambar di dalam gallery
    const galleryImages = document.querySelectorAll(".gallery-container img");

    if (modal) {
        galleryImages.forEach(img => {
            img.addEventListener('click', function() {
                // PAKAI 'flex' agar gambar otomatis berada di tengah layar (sesuai CSS baru)
                modal.style.display = "flex"; 
                modalImg.src = this.src;
                captionText.innerHTML = this.alt;
                
                // Kunci scroll body agar tidak gerak-gerak saat foto besar muncul
                document.body.style.overflow = "hidden";
            });
        });

        // Tombol Close (X)
        const closeBtn = document.querySelector(".close-modal");
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = "none";
                document.body.style.overflow = "auto"; // Aktifkan scroll lagi
            }
        }

        // Tutup modal jika user klik di area hitam (luar foto)
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    }

    // --- 3. FITUR SEARCH (Halaman Blog) ---
    const blogSearch = document.getElementById('blogSearch');
    const blogCards = document.querySelectorAll('.blog-card');

    if (blogSearch) {
        blogSearch.addEventListener('keyup', (e) => {
            const term = e.target.value.toLowerCase();
            
            blogCards.forEach(card => {
                const title = card.querySelector('h2').textContent.toLowerCase();
                const category = card.querySelector('.category').textContent.toLowerCase();
                
                if (title.includes(term) || category.includes(term)) {
                    card.style.display = 'flex'; 
                } else {
                    card.style.display = 'none'; 
                }
            });
        });
    }
});