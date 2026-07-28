/* ==========================================================================
   TJKT SMART NETWORK - JAVASCRIPT LOGIC
   Kode ini dibuat dengan komentar yang rapi agar mudah dipelajari.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ----------------------------------------------------------------------
       1. NAVIGASI SMOOTH SCROLL & ACTIVE LINK
       Mengatur pergerakan halus saat link menu diklik.
       ---------------------------------------------------------------------- */
    const navLinks = document.querySelectorAll('nav ul a, .btn-scroll');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    /* ----------------------------------------------------------------------
       2. LOGIKA FITUR TOP UP PAKET / KUOTA
       Mengatur pemilihan nominal/paket top up & proses checkout.
       ---------------------------------------------------------------------- */
    const paketItems = document.querySelectorAll('.paket-card');
    const inputNomor = document.getElementById('nomor-pelanggan');
    const inputMetode = document.getElementById('metode-pembayaran');
    const btnSubmitTopup = document.getElementById('btn-submit-topup');
    
    // Element Modal Popup
    const modal = document.getElementById('modal-topup');
    const modalClose = document.getElementById('modal-close');
    const modalDetailNomor = document.getElementById('modal-detail-nomor');
    const modalDetailPaket = document.getElementById('modal-detail-paket');
    const modalDetailHarga = document.getElementById('modal-detail-harga');
    const modalDetailMetode = document.getElementById('modal-detail-metode');
    const btnKonfirmasiWa = document.getElementById('btn-konfirmasi-wa');

    let selectedPaketNama = '';
    let selectedPaketHarga = '';

    // Event listener untuk memilih kartu paket Top Up
    paketItems.forEach(item => {
        item.addEventListener('click', () => {
            // Hapus status 'selected' dari semua kartu
            paketItems.forEach(p => p.classList.remove('selected'));
            
            // Tambahkan status 'selected' pada kartu yang diklik
            item.classList.add('selected');

            // Simpan data paket yang dipilih
            selectedPaketNama = item.getAttribute('data-nama');
            selectedPaketHarga = item.getAttribute('data-harga');
        });
    });

    // Pilih paket pertama secara default
    if (paketItems.length > 0) {
        paketItems[0].click();
    }

    // Event saat tombol "Proses Top Up" diklik
    if (btnSubmitTopup) {
        btnSubmitTopup.addEventListener('click', (e) => {
            e.preventDefault();

            const nomor = inputNomor.value.trim();
            const metode = inputMetode.value;

            // Validasi Input
            if (!nomor) {
                alert('Silakan masukkan Nomor Telepon / ID Pelanggan terlebih dahulu!');
                inputNomor.focus();
                return;
            }

            if (!selectedPaketNama) {
                alert('Silakan pilih Paket Top Up terlebih dahulu!');
                return;
            }

            // Isi Data ke Modal Rincian
            modalDetailNomor.textContent = nomor;
            modalDetailPaket.textContent = selectedPaketNama;
            modalDetailHarga.textContent = selectedPaketHarga;
            modalDetailMetode.textContent = metode;

            // Tampilkan Modal
            modal.classList.add('active');
        });
    }

    // Tutup Modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Kirim Konfirmasi Transaksi via WhatsApp (Kontak Person Direct)
    if (btnKonfirmasiWa) {
        btnKonfirmasiWa.addEventListener('click', () => {
            const nomor = modalDetailNomor.textContent;
            const paket = modalDetailPaket.textContent;
            const harga = modalDetailHarga.textContent;
            const metode = modalDetailMetode.textContent;

            // Nomor CS TJKT (dapat disesuaikan)
            const phoneCS = '6285700522135';

            // Pesan Format WhatsApp
            const pesanWA = `Halo CS TJKT Smart Network,%0A%0ASaya ingin melakukan konfirmasi transaksi Top Up:%0A• ID Pelanggan: *${nomor}*%0A• Paket: *${paket}*%0A• Total: *${harga}*%0A• Pembayaran: *${metode}*%0A%0AMohon diproses, terima kasih!`;

            // Buka link WhatsApp
            window.open(`https://wa.me/${phoneCS}?text=${pesanWA}`, '_blank');
            modal.classList.remove('active');
        });
    }

    /* ----------------------------------------------------------------------
       3. LOGIKA FORM HUBUNGI KAMI (DIRECT CONTACT PERSON)
       ---------------------------------------------------------------------- */
    const formKontak = document.getElementById('form-kontak');
    if (formKontak) {
        formKontak.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nama = document.getElementById('kontak-nama').value;
            const pesan = document.getElementById('kontak-pesan').value;
            const phoneCS = '6285700522135';

            const textWA = `Halo TJKT Network, saya *${nama}*.%0A%0APesan/Pertanyaan:%0A"${pesan}"`;
            window.open(`https://wa.me/${phoneCS}?text=${textWA}`, '_blank');
            formKontak.reset();
        });
    }
});
