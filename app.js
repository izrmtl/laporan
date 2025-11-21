// Fungsi untuk memuat komponen HTML secara async
async function loadComponent(id, file) {
    try {
        // Mengambil file HTML menggunakan Fetch API
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error(`Gagal memuat ${file}: ${response.statusText}`);
        }
        // Mengambil respons sebagai teks HTML
        const html = await response.text();
        // Menyisipkan HTML ke dalam elemen dengan ID yang sesuai
        document.getElementById(id).innerHTML = html;
    } catch (error) {
        console.error(error);
        // Menampilkan pesan error di kontainer jika gagal dimuat
        document.getElementById(id).innerHTML = `<p style="color: red;">Gagal memuat komponen: ${error.message}</p>`;
    }
}

// Event listener yang menjalankan fungsi setelah seluruh DOM dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Memuat setiap komponen ke dalam kontainer yang sesuai
    loadComponent('header-container', 'components/header.html');
    loadComponent('content-container', 'components/content.html');
    loadComponent('footer-container', 'components/footer.html');
});