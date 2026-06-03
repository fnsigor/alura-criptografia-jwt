import jwt from 'jsonwebtoken';


const chaveSecreta ='iasji8-734'

const token = jwt.sign(
    {
        apelido: "jm",
        curso: "segurança e node.js",
    }, chaveSecreta, {
        expiresIn: '1d'
    });



console.log(token)

const tokenDecodificado = jwt.verify(token, chaveSecreta)

console.log(tokenDecodificado)