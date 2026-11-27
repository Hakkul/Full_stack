<script setup>
import { ref } from 'vue'

defineProps({
  daftarEror: Object,
  pesanNotif: String
})

const emit = defineEmits(['kirim'])

const form = ref({
  nama: '',
  alamat: '',
  noHp: ''
})


const submitForm = () => {
  emit('kirim', { ...form.value }, () => {
    // Reset form cuma kalau sukses disimpan
    form.value = { nama: '', alamat: '', noHp: '' }
  })
}
</script>

<template>
  <div>
    <h2>Form Pendaftaran</h2>
    <form @submit.prevent="submitForm" style="display: flex; flex-direction: column; gap: 12px;">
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
  </div>
</template>