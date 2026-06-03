import { createHash } from 'crypto'

class Usuario{
    constructor(nome, senha){
        this.nome = nome;
        this.hash = this.criaHash(senha);
    }

    criaHash(senha){
        return createHash('sha256').update(senha).digest('hex')
    }

    autentica(nome, senha){
        if (nome === this.nome && this.hash === this.criaHash(senha)){
            console.log("Usuário autenticado com sucesso!");
            return true;
        }

        return false;
    }

   
}

const usuario = new Usuario('pedrinho uchiha', 'senha123')

const possiveisSenhas = [
    '123456', 'senha', '03082002', '123senha', 'senha123','meu_aniversario'
]

for(let i = 0; i <= possiveisSenhas.length; i++){
if(usuario.autentica('pedrinho uchiha', possiveisSenhas[i])){
    console.log('a senha é '+possiveisSenhas[i])
    break
}
}

console.log({usuario})