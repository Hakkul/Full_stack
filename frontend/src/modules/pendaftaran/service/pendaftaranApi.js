const API_URL = 'http://localhost:8787/pendaftaran'

export const getPendaftaran = async () => {
  const res = await fetch(API_URL)
  return await res.json()
}

export const postPendaftaran = async (dataForm) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataForm)
  })
  const hasil = await res.json()
  return { ok: res.ok, hasil }
}