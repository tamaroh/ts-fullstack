import { useEffect, useState } from "react"
type Health = {
  api: boolean,
  dbConnected: boolean
}

function App() {
  const [status, setStatus] = useState<Health | null>(null);
  useEffect(() => {
    checkStatus().then(setStatus)
  }, [])
  async function checkStatus () {
    const result = await fetch('/api/health');
    return await result.json();
  }
  
  return (
    <><h1>status</h1>
    <p>API? {status?.api ? "OK" : "error"}</p>
    <p>DB? {status?.dbConnected ? "OK" : "error"}</p>
    </>
  )
}

export default App
