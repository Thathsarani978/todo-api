
import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'

import {
    createTodo,
    getAllTodos,
    resetTodos,
    getTodoById,
    updateTodo,
    deleteTodo
} from '../../src/services/todoService.js'

// Reset todos before each test
beforeEach(() => {
    resetTodos()
})


// Test 1: Create a todo with valid data
test('createTodo should create a new todo', () => {

    const todo = createTodo({
        title: 'Learn Unit Testing'
    })

    assert.equal(todo.title, 'Learn Unit Testing')
    assert.equal(todo.state, 'todo')
    assert.ok(todo.id)
})


// Test 2: Reject an empty title
test('createTodo should reject an empty title', () => {

    const result = createTodo({
        title: ''
    })

    assert.equal(result.error, 'Title is required')
})


// Test 3: Reject an invalid state
test('createTodo should reject an invalid state', () => {

    const result = createTodo({
        title: 'Learn Testing',
        state: 'invalid'
    })

    assert.equal(result.error, 'Invalid state')
})


// Test 4: Get all todos
test('getAllTodos should return all todos', () => {

    createTodo({ title: 'Task 1' })
    createTodo({ title: 'Task 2' })

    const todos = getAllTodos()

    assert.equal(todos.length, 2)
})


// Test 5: Find a todo by ID
test('getTodoById should return a todo', () => {

    const createdTodo = createTodo({
        title: 'Learn Node.js'
    })

    const result = getTodoById(createdTodo.id)

    assert.equal(result.title, 'Learn Node.js')
})


// Test 6: Return null for a missing ID
test('getTodoById should return null for missing ID', () => {

    const result = getTodoById('wrong-id')

    assert.equal(result, null)
})


// Test 7: Update a todo
test('updateTodo should update todo details', () => {

    const todo = createTodo({
        title: 'Old title'
    })

    const updatedTodo = updateTodo(todo.id, {
        title: 'New title',
        state: 'doing'
    })

    assert.equal(updatedTodo.title, 'New title')
    assert.equal(updatedTodo.state, 'doing')
})


// Test 8: Update a missing todo
test('updateTodo should return notFound for missing ID', () => {

    const result = updateTodo('wrong-id', {
        title: 'New title'
    })

    assert.equal(result.notFound, true)
})


// Test 9: Delete a todo
test('deleteTodo should delete a todo', () => {

    const todo = createTodo({
        title: 'Delete this task'
    })

    const result = deleteTodo(todo.id)

    assert.equal(result, true)
    assert.equal(getTodoById(todo.id), null)
})


// Test 10: Delete a missing todo
test('deleteTodo should return false for missing ID', () => {

    const result = deleteTodo('wrong-id')

    assert.equal(result, false)
})

