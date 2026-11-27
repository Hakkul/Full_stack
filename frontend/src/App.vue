<script setup>
import { ref, onMounted } from 'vue'

const API_URL = 'http://localhost:8787/'

const form = ref({
  nama: '',
  alamat: '',
  noHp: ''
})

const daftarUser = ref([])
const pesanNotif = ref('')
const daftarEror = ref({})

const ambilData = async () => {
  try {
    const res = await fetch(API_URL)
    const hasil = await res.json()
    if (hasil.status) {
      daftarUser.value = hasil.data
    }
  } catch (err) {
    pesanNotif.value = 'Gagal terhubung ke server backend'
  }
}

const kirimData = async () => {
  pesanNotif.value = ''
  daftarEror.value = {}

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })

    const hasil = await res.json()

    if (!hasil.status) {
      pesanNotif.value = hasil.pesan
      daftarEror.value = hasil.eror || {}
      return
    }

    pesanNotif.value = hasil.pesan
    form.value = { nama: '', alamat: '', noHp: '' }
    ambilData()
  } catch (err) {
    pesanNotif.value = 'Terjadi kesalahan jaringan saat mengirim data'
  }
}

onMounted(() => {
  ambilData()
})
</script>

<template>
  <div style="max-width: 500px; margin: 40px auto; font-family: sans-serif;">
    <h2>Form Pendaftaran</h2>

    <form @submit.prevent="kirimData" style="display: flex; flex-direction: column; gap: 12px;">
      <div>
        <input v-model="form.nama" placeholder="Nama Lengkap" style="width: 100%; padding: 8px;" />
        <small v-if="daftarEror.nama" style="color: red;">{{ daftarEror.nama[0] }}</small>
      </div>

      <div>
        <input v-model="form.alamat" placeholder="Alamat" style="width: 100%; padding: 8px;" />
        <small v-if="daftarEror.alamat" style="color: red;">{{ daftarEror.alamat[0] }}</small>
      </div>

      <div>
        <input v-model="form.noHp" placeholder="Nomor HP (contoh: 085152300985)" style="width: 100%; padding: 8px;" />
        <small v-if="daftarEror.noHp" style="color: red;">{{ daftarEror.noHp[0] }}</small>
      </div>

      <button type="submit" style="padding: 10px; cursor: pointer;">Daftar Sekarang</button>
    </form>

    <p v-if="pesanNotif" style="font-weight: bold; margin-top: 16px;">{{ pesanNotif }}</p>

    <hr style="margin: 24px 0;" />

    <h3>Data Terdaftar ({{ daftarUser.length }})</h3>
    <ul>
      <li v-for="user in daftarUser" :key="user.id">
        {{ user.nama }} - {{ user.alamat }} ({{ user.noHp }})
      </li>
    </ul>
  </div>
</template>