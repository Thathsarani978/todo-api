
import express from 'express'

import todosRouter from './routes/todos.js'
import swaggerUi from 'swagger-ui-express'
import YAML from 'yaml'
import { readFileSync } from 'node:fs'

const app = express()

// Support JSON requests
app.use(express.json())

// Read the OpenAPI YAML file
const openapiDocument = YAML.parse(
    readFileSync(
        new URL('./docs/openapi.yaml', import.meta.url),
        'utf8'
    )
)

// Swagger documentation route
app.use('/doc', swaggerUi.serve, swaggerUi.setup(openapiDocument))

// Define handlers for API routes
app.use('/todos', todosRouter)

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
