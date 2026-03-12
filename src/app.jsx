import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [rows, setRows] = useState(0)
  const [total, setTotal] = useState(1000000)

  const percent = ((rows / total) * 100).toFixed(2)

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await axios.get('http://localhost:5000/progress')

        setRows(res.data.rows)
        setTotal(res.data.total)
      } catch (err) {
        console.log(err)
      }
    }

    fetchProgress()

    const interval = setInterval(fetchProgress, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div
      style={{
        background: '#0f172a',
        color: 'white',
        minHeight: '100vh',
        padding: '40px',
        fontFamily: 'Arial',
      }}
    >
      <h1>🚀 Scraper Dashboard</h1>

      <div style={{ marginTop: '30px' }}>
        <h2>Total Rows: {total}</h2>

        <h2>Scraped Rows: {rows}</h2>

        <h2>Progress: {percent}%</h2>
      </div>

      <div
        style={{
          width: '600px',
          height: '30px',
          background: '#1e293b',
          borderRadius: '10px',
          marginTop: '20px',
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: '30px',
            background: '#22c55e',
            borderRadius: '10px',
            transition: '0.5s',
          }}
        />
      </div>
    </div>
  )
}

export default App
