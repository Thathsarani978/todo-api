
import express from 'express'

import {
    getAllTodos,
    createTodo,
    getTodoById,
    updateTodo,
    deleteTodo,
    toCsv
} from '../services/todoService.js'

const router = express.Router()


// GET all todos or filter by state

router.get('/', (req, res) => {

    const result = getAllTodos(req.query.state)

    if (result.error) {
        return res.status(400).json({ message: result.error })
    }

    // Check the requested response format
    const format = req.accepts([
        'application/json',
        'text/csv'
    ])

    if (!format) {
        return res.status(406).json({
            message: 'Not Acceptable'
        })
    }

    // Return CSV format
    if (format === 'text/csv') {
        return res
            .type('text/csv')
            .send(toCsv(result))
    }

    // Return JSON format
    res.json(result)
})


// POST - Create a new todo
router.post('/', (req, res) => {

    const result = createTodo(req.body)

    if (result.error) {
        return res.status(400).json({ message: result.error })
    }

    res.status(201).json(result)
})


// GET a todo by ID
router.get('/:id', (req, res) => {

    const todo = getTodoById(req.params.id)

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' })
    }

    res.json(todo)
})


// PATCH - Update a todo
router.patch('/:id', (req, res) => {

    const result = updateTodo(req.params.id, req.body)

    if (result.notFound) {
        return res.status(404).json({ message: 'Todo not found' })
    }

    if (result.error) {
        return res.status(400).json({ message: result.error })
    }

    res.json(result)
})


// DELETE a todo
router.delete('/:id', (req, res) => {

    const deleted = deleteTodo(req.params.id)

    if (!deleted) {
        return res.status(404).json({ message: 'Todo not found' })
    }

    res.status(200).json({
        message: 'Todo deleted successfully'
    })
})

export default router
