export interface Pendaftar {
  id: number
  nama: string
  alamat: string
  noHp: string
}

export interface Pengiriman {
  id: number
  noResi: string
  pelangganId: number
  namaBarang: string
  berat: number
  ongkir: number
  status: 'Diproses' | 'Dikirim' | 'Selesai'
}

export const daftarPendaftar: Pendaftar[] = []
export const daftarPengiriman: Pengiriman[] = []