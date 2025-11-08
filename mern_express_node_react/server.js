const express = require('express')
const app = express()
app.get('/api', (req, res) => res.json({ message: 'Hello from Express and Node' }))
app.listen(5000, () => console.log('Server running'))
