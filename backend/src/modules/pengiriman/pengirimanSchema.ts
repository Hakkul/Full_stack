// import { z as tipeData } from "zod"

// export const pengiriman = tipeData.object({
//     pelangganId: tipeData.string().min(1, "pilih penerima dulu"),
//     namaBarang: tipeData.string().min(2, 'Pilih nama barang min 2'),
//     berat: tipeData.number().min(1, 'berat minimal 1kg')

// })
// export const updateStatusPengirim = tipeData.object({
//     status: tipeData.enum(['Diproses', 'Dikirim', 'Selesai'])
// })

import { z as tipeData } from "zod"

export const pengiriman = tipeData.object({
    pelangganId: tipeData.coerce.number().min(1, "Pilih penerima dulu"),
    namaBarang: tipeData.string().min(2, "Nama barang minimal 2 karakter"),
    berat: tipeData.coerce.number().min(1, "Berat minimal 1 kg")
})

export const updateStatusPengirim = tipeData.object({
    status: tipeData.enum(['Diproses', 'Dikirim', 'Selesai'])
})