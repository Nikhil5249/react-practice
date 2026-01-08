import { useState, useEffect } from "react"
const Main = () => {
  const [count, setCount] = useState(0)
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])
  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])
  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(prev => prev + 1)}>+</button>
      <hr />
      <h3>Users List</h3>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  )
}
export default Main