let dados = [
    {
    id: 1, 
    nome: "João",
    email: "joao@email.com", 
    nivelAcesso: "user", 
    urlFotoPerfil: "https://example.com/foto.jpg", 
    celular: "1234567890"
}
];

export default class crudController {
    cadastrar(req,res){
        try{
            let{id,nome,email,nivelAcesso,urlFotoPerfil,celular} = req.body;
            if(!id || !nome || !email || !nivelAcesso || !urlFotoPerfil || !celular){
                let novoDado = {id: Date.now(), nome: nome, email: email, nivelAcesso: nivelAcesso, urlFotoPerfil: urlFotoPerfil, celular: celular};
                dados.push(novoDado);
                return res.status(201).json(novoDado);
            }
            else {
                return res.status(400).json({msg: "O parâmetro nome não foi enviado na requisição!"})
            }
            }
            catch(erro){
                console.log(erro);
                return res.status(500).json({msg: "Erro interno no servidor!"})
            }
        }
    listar(req,res){
        try{ 
            return res.status(200).json(dados);
        }catch(erro){
            console.log(erro);
            return res.status(400).json({msg: "Erro interno no servidor!"})
    }
}
    deletar(req,res){
        try{
            let{id} = req.params;
            if(id){
                let dadoEncontrado = crudController.filter(x => x.id == id);
            if(dadoEncontrado.length == 0){
                return res.status(404).json({msg: "Dado não encontrado!"})
            }
            
            dados = dados.filter(x => x.id != id);
            return res.status(200).json({msg: "Dado deletado com sucesso!"})
        }else{
            return res.status(400).json({msg: "O parâmetro id não foi enviado para deleção!"})
        }
        }catch(erro){
            console.log(erro);
            return res.status(400).json({msg: "Erro interno no servidor!"})
        }
    }
    atualizar(req,res){
        try{
            let {id,nome,email,nivelAcesso,urlFotoPerfil,celular} = req.body;
            if(id >= 0 && nome && email && nivelAcesso && urlFotoPerfil && celular){
                let dadoEncontrado = dados.filter(x => x.id == id);
                if(dadoEncontrado.length == 0){
                    return res.status(404).json({msg: "Dado não encontrado!"})
                }
                dadoEncontrado[0].nome = nome;
                dadoEncontrado[0].email = email;
                dadoEncontrado[0].nivelAcesso = nivelAcesso;
                dadoEncontrado[0].urlFotoPerfil = urlFotoPerfil;
                dadoEncontrado[0].celular = celular;
                return res.status(200).json({msg: "Dado atualizado com sucesso!"})
            }else{
                return res.status(400).json({msg: "O parâmetro id não foi enviado para atualização!"})
            }
        }catch(erro){
            console.log(erro);
            return res.status(400).json({msg: "Erro interno no servidor!"})
        }
    }
}

