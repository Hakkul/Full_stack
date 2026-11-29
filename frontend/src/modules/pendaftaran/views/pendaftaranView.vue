<script setup>
import { ref, onMounted } from 'vue'
import { getPendaftaran, postPendaftaran } from '../service/pendaftaranApi.js'
import FormPendaftaran from '../components/FormPendaftaran.vue'
import DaftarPendaftar from '../components/DaftarPendaftar.vue'

const daftarData = ref([])
const pesanNotif = ref('')
const daftarEror = ref({})

// const ambilData = async () => {
//   try {
//     daftarData.value = await getPendaftaran()
//   } catch (err) {
//     pesanNotif.value = 'Gagal terhubung ke server backend'
//   }
// }

const ambilData = async () => {
  try {
    const res = await getPendaftaran()
    daftarData.value = Array.isArray(res) ? res : (res.data || [])
 } catch (err) {
  console.error('Penyebab gagal:', err)
  pesanNotif.value = 'Gagal terhubung ke server backend'
}
}

// Terima formInput dan fungsi resetForm dari emit('kirim', ...)
// const prosesDaftar = async (formInput, resetForm) => {
//   pesanNotif.value = ''
//   daftarEror.value = {}

//   try {
//     const { ok, hasil } = await postPendaftaran(formInput)

//     if (!ok) {
//       // Ambil fieldErrors dari Zod kalau ada
//       daftarEror.value = hasil.errors?.fieldErrors || hasil.errors || {}
//       pesanNotif.value = hasil.pesan || 'Gagal mendaftar'
//       return
//     }

//     pesanNotif.value = hasil.message
//     if (resetForm) resetForm() // Jalankan reset form di FormPendaftaran.vue
//     await ambilData()
//   } catch (err) {
//     pesanNotif.value = 'Gagal terhubung ke server backend'
//   }
// }


const prosesDaftar = async (formInput, resetForm) => {
  pesanNotif.value = ''
  daftarEror.value = {}

  try {
    const { ok, hasil } = await postPendaftaran(formInput)

    if (!ok) {
      daftarEror.value = hasil?.errors?.fieldErrors || hasil?.errors || {}
      pesanNotif.value = hasil?.pesan || hasil?.message || 'Gagal mendaftar'
      return
    }

    pesanNotif.value = hasil?.pesan || hasil?.message || 'Pendaftaran berhasil'
    if (typeof resetForm === 'function') resetForm()
    await ambilData()
  } catch (err) {
    console.error('Error di prosesDaftar:', err)
    pesanNotif.value = 'Error frontend: ' + err.message
  }
}
onMounted(() => {
  ambilData()
})
</script>

<template>
  <div>
    <FormPendaftaran 
      :daftarEror="daftarEror" 
      :pesanNotif="pesanNotif" 
      @kirim="prosesDaftar" 
    />
    <hr />
    <DaftarPendaftar :daftarUser="daftarData" />
  </div>
</template>