<script setup>
defineProps({
  daftarUser: Array
})
</script>

<template>
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h3 style="font-size: 1.1rem; font-weight: 700; color: #0f172a;">Data Terdaftar</h3>
      <span style="background: #eef2ff; color: #4f46e5; padding: 4px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 600;">
        {{ daftarUser.length }} Orang
      </span>
    </div>

    <div v-if="daftarUser.length === 0" style="text-align: center; padding: 24px 0; color: #94a3b8; font-size: 0.9rem;">
      Belum ada data pendaftar.
    </div>

    <div v-else style="display: flex; flex-direction: column; gap: 10px;">
      <div
        v-for="user in daftarUser"
        :key="user.id"
        style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;"
      >
        <div>
          <div style="font-weight: 600; color: #0f172a;">{{ user.nama }}</div>
          <div style="font-size: 0.825rem; color: #64748b;">{{ user.alamat }}</div>
        </div>
        <span style="font-size: 0.8rem; font-weight: 500; color: #475569; background: #ffffff; padding: 4px 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
          {{ user.noHp }}
        </span>
      </div>
    </div>
  </div>
</template>