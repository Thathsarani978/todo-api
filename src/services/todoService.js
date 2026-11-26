
import { v4 as uuidv4 } from 'uuid'

// Temporary in-memory storage
let todos = []

const validStates = ['todo', 'doing', 'done']

// Get all todos or filter by state
export function getAllTodos(state) {

    if (state && !validStates.includes(state)) {
        return { error: 'Invalid state' }
    }

    if (!state) {
        return todos
    }

    return todos.filter(todo => todo.state === state)
}

// Create a new todo
export function createTodo(data) {

    if (
        !data.title ||
        typeof data.title !== 'string' ||
        !data.title.trim()
    ) {
        return { error: 'Title is required' }
    }

    if (data.state !== undefined && !validStates.includes(data.state)) {
        return { error: 'Invalid state' }
    }

    const now = new Date().toISOString()

    const newTodo = {
        id: uuidv4(),
        title: data.title,
        description: data.description || '',
        state: data.state || 'todo',
        dueDate: data.dueDate || null,
        createdAt: now,
        updatedAt: now
    }

    todos.push(newTodo)

    return newTodo
}

// Find a todo by ID
export function getTodoById(id) {
    return todos.find(todo => todo.id === id) || null
}

// Update an existing todo
export function updateTodo(id, data) {

    const todo = getTodoById(id)

    if (!todo) {
        return { notFound: true }
    }

    if (
        data.title !== undefined &&
        (typeof data.title !== 'string' || !data.title.trim())
    ) {
        return { error: 'Title is required' }
    }

    if (data.state !== undefined && !validStates.includes(data.state)) {
        return { error: 'Invalid state' }
    }

    if (data.title !== undefined) todo.title = data.title
    if (data.description !== undefined) todo.description = data.description
    if (data.state !== undefined) todo.state = data.state
    if (data.dueDate !== undefined) todo.dueDate = data.dueDate

    todo.updatedAt = new Date().toISOString()

    return todo
}

// Delete a todo
export function deleteTodo(id) {

    const index = todos.findIndex(todo => todo.id === id)

    if (index === -1) {
        return false
    }

    todos.splice(index, 1)

    return true
}

// Reset data between tests
export function resetTodos() {
    todos = []
}


// Convert Todo items into CSV format
export function toCsv(todos) {

    const headers = [
        'id',
        'title',
        'description',
        'state',
        'dueDate',
        'createdAt',
        'updatedAt'
    ]

    const escapeCsv = (value) => {
        if (value === null || value === undefined) {
            return ''
        }

        return `"${String(value).replace(/"/g, '""')}"`
    }

    const rows = todos.map(todo => [
        todo.id,
        todo.title,
        todo.description,
        todo.state,
        todo.dueDate,
        todo.createdAt,
        todo.updatedAt
    ])

    return [
        headers.join(','),
        ...rows.map(row => row.map(escapeCsv).join(','))
    ].join('\n')
}

