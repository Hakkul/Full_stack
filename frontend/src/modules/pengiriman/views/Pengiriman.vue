<script setup>
import { ref, onMounted } from 'vue'
import FormPengiriman from '../components/FormPengiriman.vue'
import DaftarPengiriman from '../components/DaftarPengiriman.vue'
import {
  ambilDaftarPengiriman,
  buatPengiriman,
  ubahStatusPengiriman
} from '../service/pengirimanAPI.js'

import { getPendaftaran } from '../../pendaftaran/service/pendaftaranApi.js'
const daftarPendaftar = ref([])
const daftarPengiriman = ref([])
const pesanError = ref('')

async function muatSemuaData() {
  try {
    const [dataPendaftar, dataPengiriman] = await Promise.all([
      getPendaftaran(),
      ambilDaftarPengiriman()
    ])
    daftarPendaftar.value = dataPendaftar
    daftarPengiriman.value = dataPengiriman
  } catch (error) {
    pesanError.value = 'Gagal memuat data dari server.'
    console.error(error)
  }
}

async function handleTambahPengiriman(dataPaket) {
  pesanError.value = ''
  const hasil = await buatPengiriman(dataPaket)

  if (!hasil.ok) {
    pesanError.value = hasil.data.message || 'Gagal membuat pengiriman.'
    return
  }

  // Muat ulang daftar paket supaya data terbaru + detail penerimanya langsung muncul
  daftarPengiriman.value = await ambilDaftarPengiriman()
}

async function handleUbahStatus({ id, statusBaru }) {
  pesanError.value = ''
  const hasil = await ubahStatusPengiriman(id, statusBaru)

  if (!hasil.ok) {
    pesanError.value = hasil.data.message || 'Gagal memperbarui status.'
    return
  }

  daftarPengiriman.value = await ambilDaftarPengiriman()
}

const [resPendaftar, resPengiriman] = await Promise.all([
  getPendaftaran(),
  ambilDaftarPengiriman()
])

// Ambil array-nya langsung kalau dibungkus dalam object { data: [...] }
daftarPendaftar.value = Array.isArray(resPendaftar) ? resPendaftar : (resPendaftar.data || [])
daftarPengiriman.value = Array.isArray(resPengiriman) ? resPengiriman : (resPengiriman.data || [])

onMounted(() => {
  muatSemuaData()
})
</script>

<template>
  <div class="container">
    <FormPengiriman
      :daftar-pendaftar="daftarPendaftar"
      :pesan-error="pesanError"
      @tambah-pengiriman="handleTambahPengiriman"
    />

    <DaftarPengiriman
      :daftar-pengiriman="daftarPengiriman"
      @ubah-status="handleUbahStatus"
    />
  </div>
</template>