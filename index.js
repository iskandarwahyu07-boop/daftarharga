/* ========================================
   JavaScript - TXTRAVEL Application
   ======================================== */

// Key untuk LocalStorage
const STORAGE_KEY = 'txtravel_data';

// ========================================
// Fungsi Format Rupiah
// ========================================
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        minimumFractionDigits: 0 
    }).format(angka);
}

// ========================================
// Fungsi Tampilkan Notifikasi
// ========================================
function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// ========================================
// Fungsi Ambil Data dari LocalStorage
// ========================================
function getData() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// ========================================
// Fungsi Simpan Data ke LocalStorage
// ========================================
function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ========================================
// Fungsi Render Tabel
// ========================================
function renderTabel() {
    const data = getData();
    const tabel = document.getElementById('tabelData').getElementsByTagName('tbody')[0];
    tabel.innerHTML = '';

    data.forEach((item, index) => {
        const barisBaru = tabel.insertRow();

        const selTgl = barisBaru.insertCell(0);
        const selNama = barisBaru.insertCell(1);
        const selDasar = barisBaru.insertCell(2);
        const selVisa = barisBaru.insertCell(3);
        const selTipping = barisBaru.insertCell(4);
        const selPpn = barisBaru.insertCell(5);
        const selTotal = barisBaru.insertCell(6);
        const selAksi = barisBaru.insertCell(7);

        selTgl.innerHTML = item.tanggal;
        selNama.innerHTML = item.nama;
        selDasar.innerHTML = formatRupiah(item.hargaDasar);
        selVisa.innerHTML = formatRupiah(item.visa);
        selTipping.innerHTML = formatRupiah(item.tipping);
        selPpn.innerHTML = formatRupiah(item.ppn);
        selTotal.innerHTML = `<strong>${formatRupiah(item.total)}</strong>`;
        selAksi.innerHTML = `<button class="btn-hapus" onclick="hapusData(${index})">Hapus</button>`;

        // Styling
        [selDasar, selVisa, selTipping, selPpn].forEach(sel => sel.className = 'currency');
        selTotal.className = 'currency total-column';
        selAksi.className = 'action-column';
    });
}

// ========================================
// Fungsi Hitung dan Tambah Data
// ========================================
function hitungDanTambah() {
    const nama = document.getElementById('namaProduk').value;
    const tanggal = document.getElementById('tanggal').value;
    const hargaDasar = parseFloat(document.getElementById('hargaDasar').value) || 0;
    const visa = parseFloat(document.getElementById('visa').value) || 0;
    const tipping = parseFloat(document.getElementById('tipping').value) || 0;

    if (nama === "" || tanggal === "") {
        showNotification('Mohon isi Nama Produk dan Tanggal Keberangkatan!', 'error');
        return;
    }

    // Format tanggal
    const tglObj = new Date(tanggal);
    const tglFormat = tglObj.toLocaleDateString('id-ID', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
    });

    // Kalkulasi PPN 1.1%
    const ppn = hargaDasar * 0.011;
    const total = hargaDasar + visa + tipping + ppn;

    // Ambil data lama, tambahkan data baru
    const data = getData();
    data.push({
        tanggal: tglFormat,
        nama: nama,
        hargaDasar: hargaDasar,
        visa: visa,
        tipping: tipping,
        ppn: ppn,
        total: total
    });

    // Simpan dan render
    saveData(data);
    renderTabel();
    showNotification('Data berhasil disimpan!', 'success');

    // Reset form
    document.getElementById('namaProduk').value = '';
    document.getElementById('tanggal').value = '';
    document.getElementById('hargaDasar').value = '';
    document.getElementById('visa').value = '';
    document.getElementById('tipping').value = '';
}

// ========================================
// Fungsi Hapus Data per Baris
// ========================================
function hapusData(index) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        const data = getData();
        data.splice(index, 1);
        saveData(data);
        renderTabel();
        showNotification('Data berhasil dihapus!', 'success');
    }
}

// ========================================
// Fungsi Hapus Semua Data
// ========================================
function hapusSemuaData() {
    if (confirm('Apakah Anda yakin ingin menghapus SEMUA data? Tindakan ini tidak dapat dibatalkan!')) {
        localStorage.removeItem(STORAGE_KEY);
        renderTabel();
        showNotification('Semua data berhasil dihapus!', 'success');
    }
}

// ========================================
// Load data saat halaman dibuka
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    renderTabel();
});