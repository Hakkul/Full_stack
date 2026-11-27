<script setup>
import PendaftaranView from './modules/pendaftaran/views/pendaftaranView.vue'
</script>

<template>
  <header style="background: #ffffff; border-bottom: 1px solid #e2e8f0; padding: 16px 24px;">
    <div style="max-width: 680px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center;">
      <span style="font-weight: 700; font-size: 1.1rem; color: #4f46e5;">Sistem Data</span>
      <nav style="display: flex; gap: 12px;">
        <button style="background: #eef2ff; color: #4f46e5; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 600; cursor: pointer;">
          Pendaftaran
        </button>
      </nav>
    </div>
  </header>

  <main class="container">
    <PendaftaranView />
  </main>
</template>