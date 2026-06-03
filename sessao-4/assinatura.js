import {generateKeyPairSync, createSign, createVerify} from 'crypto'


const {privateKey, publicKey} = generateKeyPairSync('rsa',{

    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
      },
      privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
      }
})



let dados = "essa string vai ser assinada"

// =========== Assinatura do dado

const assinador = createSign('RSA-SHA256')

assinador.update(dados)

const assinatura = assinador.sign(privateKey, 'hex')



// =========== intermediario que altera o dado - responsavel por falha na verificação

dados += ' alteração'
//com essa alteração, verificador.verify retorna false pois teve alteração do dado desde quando ele foi assinado pra hora que ele foi verificado 






// ============ envio do documento pra outra pessoa - tem que receber documento, assinatura e chave publica

const verificador = createVerify('RSA-SHA256')
verificador.update(dados)

const ehVerificado = verificador.verify(publicKey, assinatura, 'hex')

console.log({ehVerificado})