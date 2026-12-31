import { useEffect, useState } from "react"
type Item = {
  id: number;
  name: string;
  created: string;
  updated: string;
};
function App() {
  const [items, setItems] = useState<Item[]>([]);
  async function getItems () {
    try {
      const response = await fetch('/api/item');
      const result = await response.json();
      setItems(result);
    } catch(error) {
      console.log(error);
    }
  }
  useEffect (() => {
    getItems();
  }, [])
  return <>
  <h2>frontend</h2>
  {items.map(item => <p key={item.id}>{item.name}</p>)}
  </>
}

export default App
