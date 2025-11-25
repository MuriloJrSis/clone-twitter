import CryptoJs from 'crypto-js'

// Gera um icone geométrico de 40px baseado no hash MD5(email transformado) porque o usuario não cadastrou uma imagem de perfil no Gravatar
export const getAvatar = (email) => {
    const hash = CryptoJs.MD5(email.trim().toLowerCase());
    return `https://www.gravatar.com/avatar/${hash}?s=40&d=identicon`;
}

// Gera imagens aleatórias de 600x400 com um numero diferente a cada chamada a URl
export const getRandomImage = () => {
    return `https://picsum.photos/600/400?random=${Math.random()}`
}

