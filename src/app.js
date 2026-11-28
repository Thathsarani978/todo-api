
import express from 'express'
import cookieParser from 'cookie-parser'

import todosRouter from './routes/todos.js'
import authRouter from './routes/auth.js'
import verifyToken from './middleware/verifytoken.js'

import swaggerUi from 'swagger-ui-express'
import YAML from 'yaml'
import { readFileSync } from 'node:fs'

const app = express()

// Support JSON requests
app.use(express.json())

// Read cookies from requests
app.use(cookieParser())

// Read the OpenAPI YAML file
const openapiDocument = YAML.parse(
    readFileSync(
        new URL('./docs/openapi.yaml', import.meta.url),
        'utf8'
    )
)

console.log('Loaded OpenAPI description:', openapiDocument.info.description)
console.log('Loaded API paths:', Object.keys(openapiDocument.paths))

// Provide OpenAPI document as JSON
app.get('/openapi.json', (req, res) => {
    res.json(openapiDocument)
})

// Swagger documentation route
app.use(
    '/doc',
    swaggerUi.serve,
    swaggerUi.setup(null, {
        swaggerOptions: {
            url: '/openapi.json'
        }
    })
)

// Authentication routes
app.use('/auth', authRouter)

// Protected Todo routes
app.use('/todos', verifyToken, todosRouter)

// Handle invalid JSON errors
app.use((err, req, res, next) => {

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            message: 'Invalid JSON format'
        })
    }

    next(err)
})

// Export the app object
export default app
