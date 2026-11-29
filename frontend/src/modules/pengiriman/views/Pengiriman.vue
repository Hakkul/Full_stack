<!-- <script setup>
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
    // Di Pengiriman.vue (dalam muatSemuaData):
daftarPendaftar.value = dataPendaftar.data || []
daftarPengiriman.value = Array.isArray(dataPengiriman)
  ? dataPengiriman
  : (dataPengiriman.data || [])

// Di Pengiriman.vue (dalam handleTambahPengiriman & handleUbahStatus):
const resUlang = await ambilDaftarPengiriman()
daftarPengiriman.value = Array.isArray(resUlang) ? resUlang : (resUlang.data || [])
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


onMounted(() => {
  muatSemuaData()
})
</script> -->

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

// Helper biar nggak nulis pengecekan Array / .data berulang kali
function ambilArray(hasil) {
  return Array.isArray(hasil) ? hasil : (hasil?.data || [])
}

async function muatSemuaData() {
  try {
    const [dataPendaftar, dataPengiriman] = await Promise.all([
      getPendaftaran(),
      ambilDaftarPengiriman()
    ])
    daftarPendaftar.value = ambilArray(dataPendaftar)
    daftarPengiriman.value = ambilArray(dataPengiriman)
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

  const resUlang = await ambilDaftarPengiriman()
  daftarPengiriman.value = ambilArray(resUlang)
}

async function handleUbahStatus({ id, statusBaru }) {
  pesanError.value = ''
  const hasil = await ubahStatusPengiriman(id, statusBaru)

  if (!hasil.ok) {
    pesanError.value = hasil.data.message || 'Gagal memperbarui status.'
    return
  }

  const resUlang = await ambilDaftarPengiriman()
  daftarPengiriman.value = ambilArray(resUlang)
}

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