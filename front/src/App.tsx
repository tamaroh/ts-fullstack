import { useEffect, useState } from "react"
type Item = {
  id: number;
  name: string;
  created: string;
  updated: string;
};
function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setnewItem] = useState("");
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

  async function handleAddItem() {
    const data = JSON.stringify({
      name: newItem
    });
    await fetch('/api/item', {
      method: 'POST', body: data, headers: {
        "Content-Type": "application/json",
      },
    })
    getItems();
    setnewItem("");
  }

  return (<>
  <h2>frontend</h2>
    <div>
      <input type="text" id="newItem" value={newItem} onChange={e => setnewItem(e.target.value)}></input>
      <button id='add' onClick={handleAddItem}>add</button>
    </div>

  {items.map(item => <p key={item.id}>{item.name}</p>)}
  </>)
}

export default App
