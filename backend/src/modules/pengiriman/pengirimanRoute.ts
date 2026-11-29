import { Hono } from 'hono'
import { daftarPendaftar, daftarPengiriman } from '../../data/db'
import { pengiriman, updateStatusPengirim } from './pengirimanSchema'

const pengirimanRoute = new Hono()

// GET /pengiriman - Ambil semua data paket + detail penerimanya
pengirimanRoute.get('/', (c) => {
  const hasilGabungan = daftarPengiriman.map((paket) => {
    const penerima = daftarPendaftar.find((p) => p.id === paket.pelangganId)
    return {
      ...paket,
      penerima: penerima || { nama: 'Tidak ditemukan', alamat: '-', noHp: '-' }
    }
  })

  return c.json(hasilGabungan)
})

// POST /pengiriman - Buat pengiriman & resi baru
pengirimanRoute.post('/', async (c) => {
  const body = await c.req.json()
  const validasi = pengiriman.safeParse(body)

  if (!validasi.success) {
    return c.json({
      message: 'Data pengiriman belum valid',
      errors: validasi.error.flatten()
    }, 400)
  }

  const { pelangganId, namaBarang, berat } = validasi.data

  // Cek apakah pelanggan beneran ada
  const cekPelanggan = daftarPendaftar.find((p) => p.id === pelangganId)
  if (!cekPelanggan) {
    return c.json({ 
      message: 'Pelanggan tidak ditemukan',
      dicari: pelangganId,
      isiDaftar: daftarPendaftar
    }, 404)
  }

  const paketBaru = {
    id: Date.now(),
    noResi: `RESI-${Math.floor(100000 + Math.random() * 900000)}`,
    pelangganId,
    namaBarang,
    berat,
    ongkir: berat * 10000, // Tarif Rp 10.000 per kg
    status: 'Diproses' as const
  }

  daftarPengiriman.push(paketBaru)

  return c.json({
    message: 'Resi pengiriman berhasil dibuat!',
    data: paketBaru
  }, 201)
})

// PATCH /pengiriman/:id - Update status paket
pengirimanRoute.patch('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  const validasi = updateStatusPengirim.safeParse(body)

  if (!validasi.success) {
    return c.json({ message: 'Status tidak valid' }, 400)
  }

  const paket = daftarPengiriman.find((p) => p.id === id)
  if (!paket) {
    return c.json({ message: 'Data pengiriman tidak ditemukan' }, 404)
  }

  paket.status = validasi.data.status

  return c.json({
    message: `Status paket diperbarui jadi ${paket.status}`,
    data: paket
  })
})

export default pengirimanRoute