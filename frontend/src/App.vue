<script setup>
import { ref } from 'vue'
// Sesuaikan huruf besar/kecil nama file pendaftaranView.vue dengan milikmu
import PendaftaranView from './modules/pendaftaran/views/pendaftaranView.vue'
import PengirimanView from './modules/pengiriman/views/PengirimanView.vue'

const menuAktif = ref('pendaftaran')
</script>

<template>
  <header class="navbar">
    <h1>Aplikasi Kurir</h1>
    <nav class="nav-links">
      <button
        :class="{ aktif: menuAktif === 'pendaftaran' }"
        @click="menuAktif = 'pendaftaran'"
      >
        Pendaftaran
      </button>
      <button
        :class="{ aktif: menuAktif === 'pengiriman' }"
        @click="menuAktif = 'pengiriman'"
      >
        Pengiriman
      </button>
    </nav>
  </header>

  <main>
    <PendaftaranView v-if="menuAktif === 'pendaftaran'" />
    <PengirimanView v-else-if="menuAktif === 'pengiriman'" />
  </main>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 1.5rem;
}

.navbar h1 {
  margin: 0;
  font-size: 1.25rem;
}

.nav-links {
  display: flex;
  gap: 0.75rem;
}

.nav-links button {
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  background-color: #f9fafb;
  color: #374151;
  border-radius: 6px;
  cursor: pointer;
}

.nav-links button.aktif {
  background-color: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}
</style>