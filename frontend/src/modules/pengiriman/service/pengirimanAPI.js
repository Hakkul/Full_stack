// const TO_URL = 'http://localhost:8787/pengiriman'

// // Ambil paket dari backend
// export async function ambilDaftarPengirim() {
//     const respon = await fetch(TO_URL)
//     if(!respon.ok) {
//         throw new Error('Gagal mengambil data pengiriman')
//     }
//     return await respon.json() 
// }

// // Kirim data paket kebackend
// export async function buatPengiriman(paketData) {
//     const respon = await fetch(TO_URL, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(paketData)
//     })
//     const data = await respon.json()
//     return {ok: respon.ok, data}
// }

// // Ubah status paket

// export async function UbahStatusPengiriman(id, newStatus) {
//     const respon = await fetch(`${TO_URL}/${id}`, {
//         method: 'PATCH',
//         headers: { 'Conten-type': 'application/json' },
//         body: JSON.stringify({ status: newStatus})
//     })
//     const data = await respon.json()
//     return {ok: respon.ok, data}
    
// }

const TO_URL = 'http://localhost:8787/pengiriman'

// Ambil paket dari backend
export async function ambilDaftarPengiriman() {
  const respon = await fetch(TO_URL)
  if (!respon.ok) {
    throw new Error('Gagal mengambil data pengiriman')
  }
  return await respon.json()
}

// Kirim data paket ke backend
export async function buatPengiriman(paketData) {
  const respon = await fetch(TO_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paketData)
  })
  const data = await respon.json()
  return { ok: respon.ok, data }
}

// Ubah status paket
export async function ubahStatusPengiriman(id, newStatus) {
  const respon = await fetch(`${TO_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: newStatus })
  })
  const data = await respon.json()
  return { ok: respon.ok, data }
}