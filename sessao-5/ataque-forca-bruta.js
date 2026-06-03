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

const usuario = new Usuario('joao manoel', '45')

//ataque

for(let testeSenha = 0; testeSenha < 100; testeSenha++){
if(usuario.autentica('joao manoel', testeSenha.toString())){
    console.log('a senha é '+testeSenha)
    break
}
}

console.log({usuario})