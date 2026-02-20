export default async function (fastify, opts) {
  fastify.get('/', async function (request, reply) {
    return 'Hello Words!'
  })
    fastify.get('/users', async function (request, reply) {
    return 'GET /users'
  })

  fastify.post('/users', async function (request, reply) {
    return 'POST /users'
  })

  fastify.get('/hello', async function (request, reply) {
    const name = request.query.name
    return(`Hello ${name || 'World'}!`)
  })
  
  fastify.get('/users/:userId/post/:postId', (req, res) => {
  res.send(`User ID: ${req.params.userId}; Lesson ID: ${req.params.postId}`)
  })
}