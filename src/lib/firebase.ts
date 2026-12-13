import { initializeApp } from 'firebase/app'
import { getDatabase, onValue, ref, type Unsubscribe } from 'firebase/database'

/**
 * Configuration publique du projet Firebase (ces valeurs ne sont pas des secrets :
 * la sécurité repose sur les règles de la Realtime Database — lecture publique,
 * écriture refusée).
 */
const app = initializeApp({
  apiKey: 'AIzaSyAerbPmcHg1yAV0il42QbUhT_IC5ytvCRQ',
  authDomain: 'portfolio-4145c.firebaseapp.com',
  databaseURL: 'https://portfolio-4145c.firebaseio.com',
  projectId: 'portfolio-4145c',
})

const db = getDatabase(app)

export function subscribe(path: string, cb: (value: unknown) => void, onError?: (e: Error) => void): Unsubscribe {
  return onValue(ref(db, path), (snap) => cb(snap.val()), onError)
}

export function watchConnection(cb: (connected: boolean) => void): Unsubscribe {
  return onValue(ref(db, '.info/connected'), (snap) => cb(snap.val() === true))
}
