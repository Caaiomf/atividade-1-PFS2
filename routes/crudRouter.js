import express from "express";
import crudController from "../controllers/crudController.js";

const router = express.Router();

let controller = new crudController();
router.post("/", (req,res) => {
    // #swagger.tags = ["CRUD"];
    // #swagger.summary = "Cria um dado"
    controller.cadastrar(req,res);
});

router.get("/", (req,res) => {
    // #swagger.tags = ["CRUD"];
    // #swagger.summary = "Lista os dados"
    controller.listar(req,res);
});

router.delete("/:id", (req,res) => {
    // #swagger.tags = ["CRUD"];
    // #swagger.summary = "Deleta um dado"
    controller.deletar(req,res);
});

router.put("/:id", (req,res) => {
    // #swagger.tags = ["CRUD"];
    // #swagger.summary = "Atualiza um dado"
    controller.atualizar(req,res);
});

export default router;