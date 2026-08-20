import express from "express";
import crudRouter from "./routes/crudRouter.js";
import swaggerUi from "swagger-ui-express";

import{createRequire} from "module";
const require = createRequire(import.meta.url);
const outputJson = require("./swagger_output.json");

const server = express();

server.use(express.json());

server.use("/docs", swaggerUi.serve, swaggerUi.setup(outputJson));

server.use("/crud", crudRouter);

server.listen(5000, function() {
    console.log("Sevidor web funcionando!");
});