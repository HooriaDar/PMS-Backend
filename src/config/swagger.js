import swaggerJsdoc from 'swagger-jsdoc';

const port = process.env.PORT || 5000;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Products CRUD API',
      version: '1.0.0',
      description: 'REST API for managing products',
    },
    servers: [
      { url: `http://localhost:${port}` },
    ],
  },
  apis: ['./src/routes/productRoutes.js'],
};

export default swaggerJsdoc(options);
