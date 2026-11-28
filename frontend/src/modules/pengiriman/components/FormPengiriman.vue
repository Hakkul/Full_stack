<script setup>
import { ref, computed } from 'vue'

// Menerima daftar pelanggan dari PengirimanView.vue
const props = defineProps({
  daftarPendaftar: {
    type: Array,
    default: () => []
  },
  pesanError: {
    type: String,
    default: ''
  }
})

// Mengirim data form ke komponen induk saat disubmit
const emit = defineEmits(['tambah-pengiriman'])

const pelangganId = ref('')
const namaBarang = ref('')
const berat = ref(1)

// Hitung estimasi ongkir otomatis (Rp 10.000 / kg)
const estimasiOngkir = computed(() => {
  const angkaBerat = Number(berat.value) || 0
  return angkaBerat > 0 ? angkaBerat * 10000 : 0
})

function handleSubmit() {
  emit('tambah-pengiriman', {
    pelangganId: Number(pelangganId.value),
    namaBarang: namaBarang.value,
    berat: Number(berat.value)
  })

  // Reset form setelah dikirim
  pelangganId.value = ''
  namaBarang.value = ''
  berat.value = 1
}
</script>

<template>
  <div class="card">
    <h2>Buat Pengiriman Baru</h2>

    <p v-if="pesanError" class="error-msg">{{ pesanError }}</p>

    <form @submit.prevent="handleSubmit" class="form-group">
      <div class="field">
        <label for="penerima">Pilih Penerima</label>
        <select id="penerima" v-model="pelangganId" required>
          <option value="" disabled>-- Pilih Pelanggan --</option>
          <option
            v-for="orang in daftarPendaftar"
            :key="orang.id"
            :value="orang.id"
          >
            {{ orang.nama }} ({{ orang.alamat }})
          </option>
        </select>
        <small v-if="daftarPendaftar.length === 0" class="info-kosong">
          Belum ada data pelanggan. Silakan tambah di menu Pendaftaran dulu.
        </small>
      </div>

      <div class="field">
        <label for="namaBarang">Nama Barang</label>
        <input
          id="namaBarang"
          v-model="namaBarang"
          type="text"
          placeholder="Contoh: Sepatu Lari"
          required
        />
      </div>

      <div class="field">
        <label for="berat">Berat Paket (kg)</label>
        <input
          id="berat"
          v-model="berat"
          type="number"
          min="1"
          required
        />
      </div>

      <div class="estimasi">
        <span>Estimasi Ongkir:</span>
        <strong>Rp {{ estimasiOngkir.toLocaleString('id-ID') }}</strong>
      </div>

      <button type="submit" :disabled="daftarPendaftar.length === 0">
        Buat Resi Pengiriman
      </button>
    </form>
  </div>
</template>

<style scoped>
.form-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.estimasi {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem;
  background-color: #f3f4f6;
  border-radius: 6px;
}

.error-msg {
  color: #dc2626;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.info-kosong {
  color: #d97706;
  font-size: 0.85rem;
}

label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #374151;
}

input,
select {
  padding: 0.65rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
  background-color: #ffffff;
  color: #111827;
  outline: none;
  transition: border-color 0.2s;
}

input:focus,
select:focus {
  border-color: #2563eb;
}

button {
  padding: 0.75rem 1rem;
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover:not(:disabled) {
  background-color: #1d4ed8;
}

button:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}
</style>