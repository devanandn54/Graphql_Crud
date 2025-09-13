let posts = [
  {
    id: '1',
    title: 'First GraphQL Post',
    content: 'Learning GraphQL is exciting!',
    author: 'John Doe',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

let nextId = 2;

const generateId = () => String(nextId++);

module.exports = { posts, generateId };