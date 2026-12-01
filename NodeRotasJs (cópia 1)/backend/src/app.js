import express from "express";
// variável parra acessar os métodos express
import{conectarBanco} from './config/initDb.js';
const app = express();
// ativa o leitor json
app.use(express.json())
// BD
let usuario=[];
// rota saída de dados
app.get('/usuarios',(req, res)=>{
    const nomeBusca = req.query.nome;
    if(nomeBusca){
        const nomes = usuario.filter( (i)=>{
            return i.nome.toLowerCase().includes(nomeBusca.toLowerCase());
        })
        return res.status(200).json(nomes);
    }
    
    
    res.json([...usuario]);
})

app.post('/usuarios',(req, res)=> {
    console.log(req.body);
    usuario.push(req.body)
    res.status(201).json({mensagem:"Cliente Cadastrado!"})
})
app.delete('/usuarios/:id',(req,res)=>{
    const idDelete =parseint(req.params.id);
    console.log(idDelete);
    const index = usuario.findIndex((i)=>{
        return i.id == idDelete;
    })
    if(index==-1){
        return res.status(404).json({img:"id não encontrado!"});
    }  
    usuario.splice(index,1);
    return res.status(200).json({msg:"usuário excluido!"})
})


conectarBanco();
app.listen(3000, ()=>{
    console.log("Servidor Rodando!")
})
// http://localhost:3000