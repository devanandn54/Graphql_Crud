const { posts, generateId } = require('./data');

const resolvers = {
  // Query resolvers (like GET routes in REST)
  Query: {
    // Get all posts - equivalent to GET /posts
    posts: () => {
      return posts;
    },

    // Get single post by ID - equivalent to GET /posts/:id
    post: (parent, args) => {
      const { id } = args;
      return posts.find(post => post.id === id);
    },
  },

  // Mutation resolvers (like POST/PUT/DELETE routes in REST)
  Mutation: {
    // Create new post - equivalent to POST /posts
    createPost: (parent, args) => {
      const { input } = args;
      const newPost = {
        id: generateId(),
        title: input.title,
        content: input.content,
        author: input.author,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      posts.push(newPost);
      return newPost;
    },

    // Update existing post - equivalent to PUT /posts/:id
    updatePost: (parent, args) => {
      const { id, input } = args;
      const postIndex = posts.findIndex(post => post.id === id);
      
      if (postIndex === -1) {
        throw new Error(`Post with id ${id} not found`);
      }
      
      const updatedPost = {
        ...posts[postIndex],
        title: input.title,
        content: input.content,
        author: input.author,
        updatedAt: new Date().toISOString(),
      };
      
      posts[postIndex] = updatedPost;
      return updatedPost;
    },

    // Delete post - equivalent to DELETE /posts/:id
    deletePost: (parent, args) => {
      const { id } = args;
      const postIndex = posts.findIndex(post => post.id === id);
      
      if (postIndex === -1) {
        return {
          success: false,
          message: `Post with id ${id} not found`,
        };
      }
      
      posts.splice(postIndex, 1);
      return {
        success: true,
        message: `Post with id ${id} deleted successfully`,
      };
    },
  },
};

module.exports = { resolvers };