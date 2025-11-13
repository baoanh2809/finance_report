import express from 'express'
import bodyParser from 'body-parser'
import databaseService from '@/services/database.service'
import { envConfig } from '@/constant/config'

const app = express()

app.use(express.json())
app.use(bodyParser.urlencoded({ extended: true }))

databaseService.connect()

const PORT = envConfig.port
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})