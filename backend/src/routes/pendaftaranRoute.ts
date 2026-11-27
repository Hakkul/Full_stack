import { Hono } from 'hono'
import { z } from 'zod'
import { zValidator } from '@hono/zod-validator'
import { rulePendaftaran, DataPendaftaran } from '../schemas/pendaftaranSchema'

const pendaftaranRoute = new Hono()

const simpanPendaftaran: DataPendaftaran[] = []

pendaftaranRoute.get('/', (c) => {
  return c.json({
    status: true,
    total: simpanPendaftaran.length,
    data: simpanPendaftaran
  })
})

pendaftaranRoute.post('/', zValidator('json', rulePendaftaran, (hasil, c) => {
  if (!hasil.success) {
    return c.json({
      status: false,
      pesan: 'Validasi data tidak sesuai',
      eror: z.flattenError(hasil.error).fieldErrors
    }, 400)
  }
}), async (c) => {
  const dataAman = c.req.valid('json')
  const dataBaru: DataPendaftaran = {
    id: Date.now(),
    ...dataAman
  }

  simpanPendaftaran.push(dataBaru)

  return c.json({
    status: true,
    pesan: 'Pendaftaran berhasil disimpan',
    data: dataBaru
  }, 201)
})

export default pendaftaranRoute