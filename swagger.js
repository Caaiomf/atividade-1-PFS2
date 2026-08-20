import swaggerAutogen from "swagger-autogen";

const doc = {
    info: {
        title: "API CRUD",
        description: "API de exemplo para operações CRUD"
    },
    host: "localhost:5000",
}

const outputFile = "./swagger_output.json";
const endpointsFiles = ["./server.js"];

swaggerAutogen()(outputFile, endpointsFiles, doc);