import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Vida+Fácil API ",
      description:
        "Documentação API da plataforma vida mais fácil, por meio da ferramenta Swagger, que gera esta interface, é possível testar as rotas sem criar toda a estrutura do FrontEnd.",
      version: "1.0.0",
    },
  },
  apis: ["./documents/swagger/*.yaml"],
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
