<script setup>
defineProps({
  daftarPengiriman: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['ubah-status'])

function gantiStatus(id, statusBaru) {
  emit('ubah-status', { id, statusBaru })
}
</script>

<template>
  <div class="card">
    <h2>Daftar Pengiriman</h2>

    <p v-if="daftarPengiriman.length === 0" class="kosong">
      Belum ada data pengiriman paket.
    </p>

    <div v-else class="list-paket">
      <div
        v-for="paket in daftarPengiriman"
        :key="paket.id"
        class="item-paket"
      >
        <div class="item-header">
          <strong class="resi">{{ paket.noResi }}</strong>
          <span :class="['badge', paket.status.toLowerCase()]">
            {{ paket.status }}
          </span>
        </div>

        <div class="item-body">
          <p><strong>Barang:</strong> {{ paket.namaBarang }} ({{ paket.berat }} kg)</p>
          <p><strong>Ongkir:</strong> Rp {{ paket.ongkir.toLocaleString('id-ID') }}</p>
          <p>
            <strong>Penerima:</strong> {{ paket.penerima?.nama }}
            <span class="hp">({{ paket.penerima?.noHp }})</span>
          </p>
          <p class="alamat">{{ paket.penerima?.alamat }}</p>
        </div>

        <div class="item-aksi">
          <button
            v-if="paket.status === 'Diproses'"
            @click="gantiStatus(paket.id, 'Dikirim')"
          >
            Kirim Paket
          </button>

          <button
            v-else-if="paket.status === 'Dikirim'"
            @click="gantiStatus(paket.id, 'Selesai')"
          >
            Tandai Selesai
          </button>

          <span v-else class="teks-selesai">Paket sudah diterima</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kosong {
  color: #6b7280;
  font-style: italic;
}

.list-paket {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.item-paket {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.resi {
  font-family: monospace;
  font-size: 1rem;
}

.badge {
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

.badge.diproses {
  background-color: #fef3c7;
  color: #92400e;
}

.badge.dikirim {
  background-color: #dbeafe;
  color: #1e40af;
}

.badge.selesai {
  background-color: #d1fae5;
  color: #065f46;
}

.item-body p {
  margin: 0.2rem 0;
  font-size: 0.92rem;
}

.alamat, .hp {
  color: #4b5563;
}

.item-aksi {
  margin-top: 0.4rem;
}

.teks-selesai {
  color: #059669;
  font-size: 0.85rem;
  font-weight: 600;
}

.item-aksi button {
  padding: 0.5rem 1rem;
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.item-aksi button:hover {
  background-color: #1d4ed8;
}
</style>