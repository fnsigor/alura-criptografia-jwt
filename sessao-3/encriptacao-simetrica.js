import {createCipheriv, randomBytes, createDecipheriv} from 'crypto'

const mensagem = 'eu amo a jennifer'
const chave = randomBytes(32)
const vi = randomBytes(16) //vetor de inicialização - parametro pra ter uma maior aleatoriedade da senha

const cifra = createCipheriv('aes-256-ccm', chave, vi)

const mensagemCifrada = cifra.update(mensagem, 'utf-8', 'hex') + cifra.final('hex')

// transmissao -------------- chave, vi, mensagem

//decifrar a mensagem:
const decifra = createDecipheriv('aes-256-ccm', chave, vi)

const mensagemDecifrada = cifra.update(mensagemCifrada, 'hex', 'utf-8') + decifra.final('utf-8')

