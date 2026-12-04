import './App.css'
import config from './config/config'

function App() {

  console.log(config.appwriteCollectionId)
  console.log('From .env', import.meta.env.VITE_APPWRITE_COLLECTION_ID) // Always use config this might crash in complex backend

  return (
    <>
      <h1>This is Avik Mukherjee</h1>
    </>
  )
}

export default App
