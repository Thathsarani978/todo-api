
import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'

import app from '../../src/app.js'
import { resetTodos } from '../../src/services/todoService.js'


// Reset data before each test
beforeEach(() => {
    resetTodos()
})


// Test 1: GET all todos
test('GET /todos should return all todos', async () => {

    const response = await request(app)
        .get('/todos')
        .expect(200)

    assert.deepEqual(response.body, [])
})


// Test 2: POST a new todo
test('POST /todos should create a new todo', async () => {

    const response = await request(app)
        .post('/todos')
        .send({
            title: 'Learn Integration Testing'
        })
        .expect(201)

    assert.equal(response.body.title, 'Learn Integration Testing')
    assert.equal(response.body.state, 'todo')
    assert.ok(response.body.id)
})


// Test 3: POST should reject an empty title
test('POST /todos should reject an empty title', async () => {

    const response = await request(app)
        .post('/todos')
        .send({
            title: ''
        })
        .expect(400)

    assert.equal(response.body.message, 'Title is required')
})


// Test 4: GET todos filtered by state
test('GET /todos?state=todo should return todos with todo state', async () => {

    await request(app)
        .post('/todos')
        .send({
            title: 'First task',
            state: 'todo'
        })
        .expect(201)

    await request(app)
        .post('/todos')
        .send({
            title: 'Second task',
            state: 'done'
        })
        .expect(201)

    const response = await request(app)
        .get('/todos?state=todo')
        .expect(200)

    assert.equal(response.body.length, 1)
    assert.equal(response.body[0].state, 'todo')
})

// Test 5: GET a todo by ID
test('GET /todos/:id should return a todo', async () => {

    const created = await request(app)
        .post('/todos')
        .send({ title: 'Find this task' })
        .expect(201)

    const response = await request(app)
        .get(`/todos/${created.body.id}`)
        .expect(200)

    assert.equal(response.body.title, 'Find this task')
})


// Test 6: GET a missing todo
test('GET /todos/:id should return 404 for missing todo', async () => {

    const response = await request(app)
        .get('/todos/wrong-id')
        .expect(404)

    assert.equal(response.body.message, 'Todo not found')
})


// Test 7: GET with invalid state
test('GET /todos should reject an invalid state', async () => {

    const response = await request(app)
        .get('/todos?state=invalid')
        .expect(400)

    assert.equal(response.body.message, 'Invalid state')
})


// Test 8: PATCH a todo
test('PATCH /todos/:id should update a todo', async () => {

    const created = await request(app)
        .post('/todos')
        .send({ title: 'Old title' })
        .expect(201)

    const response = await request(app)
        .patch(`/todos/${created.body.id}`)
        .send({
            title: 'Updated title',
            state: 'doing'
        })
        .expect(200)

    assert.equal(response.body.title, 'Updated title')
    assert.equal(response.body.state, 'doing')
})


// Test 9: PATCH with invalid state
test('PATCH /todos/:id should reject an invalid state', async () => {

    const created = await request(app)
        .post('/todos')
        .send({ title: 'My task' })
        .expect(201)

    const response = await request(app)
        .patch(`/todos/${created.body.id}`)
        .send({ state: 'invalid' })
        .expect(400)

    assert.equal(response.body.message, 'Invalid state')
})


// Test 10: PATCH a missing todo
test('PATCH /todos/:id should return 404 for missing todo', async () => {

    const response = await request(app)
        .patch('/todos/wrong-id')
        .send({ title: 'Updated title' })
        .expect(404)

    assert.equal(response.body.message, 'Todo not found')
})


// Test 11: DELETE a todo
test('DELETE /todos/:id should delete a todo', async () => {

    const created = await request(app)
        .post('/todos')
        .send({ title: 'Delete this task' })
        .expect(201)

    const response = await request(app)
        .delete(`/todos/${created.body.id}`)
        .expect(200)

    assert.equal(response.body.message, 'Todo deleted successfully')

    await request(app)
        .get(`/todos/${created.body.id}`)
        .expect(404)
})


// Test 12: DELETE a missing todo
test('DELETE /todos/:id should return 404 for missing todo', async () => {

    const response = await request(app)
        .delete('/todos/wrong-id')
        .expect(404)

    assert.equal(response.body.message, 'Todo not found')
})
