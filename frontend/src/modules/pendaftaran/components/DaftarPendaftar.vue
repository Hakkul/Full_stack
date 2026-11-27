<script setup>
defineProps({
  daftarUser: Array
})
</script>

<template>
  <div>
    <h3>Data Terdaftar ({{ daftarUser.length }})</h3>
    <ul>
      <li v-for="user in daftarUser" :key="user.id">
        {{ user.nama }} - {{ user.alamat }} ({{ user.noHp }})
      </li>
    </ul>
  </div>
</template>