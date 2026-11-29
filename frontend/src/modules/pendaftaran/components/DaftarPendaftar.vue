<script setup>
defineProps({
  daftarUser: Array
})
</script>


<template>
  <div class="card">
    <div class="header">
      <h3>Data Terdaftar</h3>
      <span class="badge">
        {{ daftarUser.length }} Orang
      </span>
    </div>

    <div v-if="daftarUser.length === 0" class="empty">
      Belum ada data pendaftar.
    </div>

    <div v-else class="user-list">
      <div
        v-for="user in daftarUser"
        :key="user.id"
        class="user-item"
      >
        <div class="user-info">
          <div class="user-name">{{ user.nama }}</div>
          <div class="user-address">{{ user.alamat }}</div>
        </div>

        <span class="user-phone">
          {{ user.noHp }}
        </span>
      </div>
    </div>
  </div>
</template>
<style scoped> 

.card {
  width: 100%;
  max-width: 700px;
  margin: 20px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
}

/* Header */
.header {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  margin-bottom: 16px;
}

.header h3 {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0f172a;
}

.badge {
  background: #eef2ff;
  color: #4f46e5;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

/* Data kosong */
.empty {
  text-align: center;
  padding: 24px 0;
  color: #94a3b8;
  font-size: 0.9rem;
}

/* GRID DATA */
.user-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

/* Setiap data user */
.user-item {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 12px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.user-info {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px;
}

.user-name {
  font-weight: 600;
  color: #0f172a;
}

.user-address {
  font-size: 0.825rem;
  color: #64748b;
}

.user-phone {
  font-size: 0.8rem;
  font-weight: 500;
  color: #475569;
  background: #ffffff;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  width: fit-content;
}

/* Responsive */
@media (max-width: 600px) {
  .card {
    padding: 18px;
  }

  .user-item {
    padding: 12px;
  }
}

</style>
