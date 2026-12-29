import { useEffect, useState } from "react"

function App() {
  const [status, setStatus] = useState<string | null>(null);
  useEffect(() => {
    checkStatus().then(setStatus)
  }, [])
  async function checkStatus () {
    const result = await fetch('/api/health');
    return result.text();
  }
  
  return (
    <><h1>status</h1>
    <p>{status}</p>
    </>
  )
}

export default App
