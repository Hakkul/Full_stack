import { z } from 'zod'

export const rulePendaftaran = z.object({
  nama: z.string().min(5, 'Minimal 5 karakter').max(100),
  alamat: z.string().min(7, 'Alamat minimal 7 karakter').max(50),
  noHp: z.string().min(10, 'Minimal 10 angka').max(13, 'Maksimal 13 angka')
})

export type DataPendaftaran = z.infer<typeof rulePendaftaran> & { id: number }