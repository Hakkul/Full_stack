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
    <h2>Form Pendaftaran</h2>
    <p class="subtitle">Isi data diri lengkap untuk mendaftar ke sistem.</p>

    <form @submit.prevent="submitForm" class="form-group">
      <div class="field">
        <label for="nama">Nama Lengkap</label>
        <input
          id="nama"
          v-model="form.nama"
          type="text"
          placeholder="Masukkan nama lengkap"
        />
        <small v-if="daftarEror?.nama" class="error-msg">{{ daftarEror.nama[0] }}</small>
      </div>

      <div class="field">
        <label for="alamat">Alamat</label>
        <input
          id="alamat"
          v-model="form.alamat"
          type="text"
          placeholder="Masukkan alamat domisili"
        />
        <small v-if="daftarEror?.alamat" class="error-msg">{{ daftarEror.alamat[0] }}</small>
      </div>

      <div class="field">
        <label for="noHp">Nomor HP</label>
        <input
          id="noHp"
          v-model="form.noHp"
          type="text"
          placeholder="Contoh: 085152300985"
        />
        <small v-if="daftarEror?.noHp" class="error-msg">{{ daftarEror.noHp[0] }}</small>
      </div>

      <button type="submit">Daftar Sekarang</button>
    </form>

    <div v-if="pesanNotif" class="alert-box">
      {{ pesanNotif }}
    </div>
  </div>
</template>

<style scoped> 
.card {
  width: 100%;
  max-width: 700px;
  margin: 40px auto;
  padding: 30px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
}

.card h2 {
  margin-bottom: 8px;
  color: #222;
  font-size: 24px;
}

.subtitle {
  color: #777;
  margin-bottom: 25px;
}

/* CSS GRID */
.form-group {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.field {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
.form-group button {
  width: 100%;
}

.field label {
  font-weight: 600;
  color: #333;
}

.field input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  font-size: 14px;
  box-sizing: border-box;
  transition: 0.3s;
}

.field input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.error-msg {
  color: #dc2626;
  font-size: 12px;
}

.form-group button {
  grid-column: 1 / -1;
  padding: 13px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.form-group button:hover {
  background: #1d4ed8;
}

.alert-box {
  margin-top: 20px;
  padding: 12px;
  background: #dcfce7;
  color: #166534;
  border-radius: 6px;
}

/* RESPONSIVE */
@media (max-width: 600px) {
  .card {
    padding: 20px; 
    margin: 20px auto;
  }

  .form-group {
    grid-template-columns: 1fr;
  }

  .form-group button {
    grid-column: 1;
  }
}
</style>