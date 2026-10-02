import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { initializeApp } from 'firebase/app'
import {
  collection,
  deleteField,
  getDocs,
  getFirestore,
  serverTimestamp,
  terminate,
  updateDoc,
} from 'firebase/firestore'

function carregarEnv() {
  const envPath = resolve(process.cwd(), '.env')
  if (!existsSync(envPath)) return

  const conteudo = readFileSync(envPath, 'utf8')
  for (const linha of conteudo.split(/\r?\n/)) {
    const match = linha.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/)
    if (!match) continue

    const [, chave, valorBruto] = match
    if (process.env[chave]) continue
    process.env[chave] = valorBruto.replace(/^["']|["']$/g, '')
  }
}

carregarEnv()

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
}

for (const [chave, valor] of Object.entries(firebaseConfig)) {
  if (!valor) {
    throw new Error(`Variável ausente no .env: ${chave}`)
  }
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const usuarios = await getDocs(collection(db, 'usuarios'))

let atualizados = 0
for (const usuarioDoc of usuarios.docs) {
  await updateDoc(usuarioDoc.ref, {
    endereco: deleteField(),
    updatedAt: serverTimestamp(),
  })
  atualizados += 1
}

console.log(`Endereços resetados: ${atualizados}/${usuarios.size}`)
await terminate(db)
