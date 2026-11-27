<script setup>
import { ref, onMounted } from 'vue'
// import { getPendaftaran, postPendaftaran } from './services/pendaftaranApi.js'
import { getPendaftaran, postPendaftaran } from './service/pendaftaranApi.js'
import FormPendaftaran from './components/FormPendaftaran.vue'
import DaftarPendaftar from './components/DaftarPendaftar.vue'

const daftarUser = ref([])
const pesanNotif = ref('')
const daftarEror = ref({})

const ambilData = async () => {
  try {
    const hasil = await getPendaftaran()
    if (hasil.status) daftarUser.value = hasil.data
  } catch {
    pesanNotif.value = 'Gagal terhubung ke server backend'
  }
}

const prosesKirim = async (dataForm, resetForm) => {
  pesanNotif.value = ''
  daftarEror.value = {}

  try {
    const hasil = await postPendaftaran(dataForm)
    if (!hasil.status) {
      pesanNotif.value = hasil.pesan
      daftarEror.value = hasil.eror || {}
      return
    }

    pesanNotif.value = hasil.pesan
    resetForm()
    ambilData()
  } catch {
    pesanNotif.value = 'Terjadi kesalahan jaringan saat mengirim data'
  }
}

onMounted(() => {
  ambilData()
})
</script>

<template>
  <div style="max-width: 500px; margin: 40px auto; font-family: sans-serif;">
    <FormPendaftaran 
      :daftarEror="daftarEror" 
      :pesanNotif="pesanNotif" 
      @kirim="prosesKirim" 
    />
    <hr style="margin: 24px 0;" />
    <DaftarPendaftar :daftarUser="daftarUser" />
  </div>
</template>