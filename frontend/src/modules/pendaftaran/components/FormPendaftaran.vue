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
    form.value = { nama: '', alamat: '', noHp: '' }
  })
}
</script>

<template>
  <div class="card">
    <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 4px; color: #0f172a;">Form Pendaftaran</h2>
    <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 20px;">Isi data diri lengkap untuk mendaftar ke sistem.</p>

    <form @submit.prevent="submitForm" style="display: flex; flex-direction: column; gap: 16px;">
      <div>
        <label style="display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Nama Lengkap</label>
        <input v-model="form.nama" placeholder="Masukkan nama lengkap" class="input-modern" />
        <small v-if="daftarEror?.nama" class="text-error">{{ daftarEror.nama[0] }}</small>
      </div>

      <div>
        <label style="display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Alamat</label>
        <input v-model="form.alamat" placeholder="Masukkan alamat domisili" class="input-modern" />
        <small v-if="daftarEror?.alamat" class="text-error">{{ daftarEror.alamat[0] }}</small>
      </div>

      <div>
        <label style="display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Nomor HP</label>
        <input v-model="form.noHp" placeholder="Contoh: 085152300985" class="input-modern" />
        <small v-if="daftarEror?.noHp" class="text-error">{{ daftarEror.noHp[0] }}</small>
      </div>

      <button type="submit" class="btn-primary">Daftar Sekarang</button>
    </form>

    <div v-if="pesanNotif" class="alert-box">
      {{ pesanNotif }}
    </div>
  </div>
</template>

<style scoped>
.input-modern {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.95rem;
  color: #0f172a;
  background-color: #f8fafc;
  transition: all 0.2s;
}
.input-modern:focus {
  outline: none;
  border-color: #4f46e5;
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}
.btn-primary {
  margin-top: 4px;
  padding: 12px;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background-color 0.2s;
}
.btn-primary:hover {
  background-color: #4338ca;
}
.text-error {
  color: #dc2626;
  font-size: 0.8rem;
  margin-top: 4px;
  display: block;
}
.alert-box {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  font-size: 0.875rem;
  font-weight: 500;
  color: #334155;
}
</style>