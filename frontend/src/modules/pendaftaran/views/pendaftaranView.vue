<script setup>
import { ref, onMounted } from 'vue'
import { getPendaftaran, postPendaftaran } from '../service/pendaftaranApi.js'
import FormPendaftaran from '../components/FormPendaftaran.vue'
import DaftarPendaftar from '../components/DaftarPendaftar.vue'

const daftarData = ref([])
const pesanNotif = ref('')
const daftarEror = ref({})


const ambilData = async () => {
  try {
    const res = await getPendaftaran()
    daftarData.value = Array.isArray(res) ? res : (res.data || [])
 } catch (err) {
  console.error('Penyebab gagal:', err)
  pesanNotif.value = 'Gagal terhubung ke server backend'
}
}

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