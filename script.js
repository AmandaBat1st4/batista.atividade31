const containerPai = document.getElementById('content'); //container criado no HTML

const poltrona = [
    { nome: 'Poltrona Elegance', classe: 'poltrona', text: 'Poltrona estofada em tom bege, com design moderno e acabamento elegante. Ideal para deixar a sala de estar ou o quarto mais aconchegante e sofisticado.', img: './img/poltrona.jpg', imgAlt: 'Poltrona Elegance', preco: 'R$ 899,90'}, 
    { nome: 'Mesa de Centro Nature', classe: 'Móveis para sala', text: 'Mesa de centro com formato orgânico e acabamento amadeirado. Perfeita para complementar a decoração da sala e apoiar livros, vasos e outros objetos decorativos.', img: './img/mesa.De.Centro.jpg', imgAlt: 'Mesa de Centro Nature', preco: 'R$ 459,90'},
    { nome: 'Luminária Lumi', classe: 'Móveis para sala', text: 'Luminária de mesa com design minimalista e detalhes dourados. Ideal para criar uma iluminação aconchegante no quarto, no escritório ou em um aparador.', img: './img/luminaria.jpg', imgAlt: 'Luminária Lumi', preco:'R$ 189,90', }
];

poltrona.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
             <article>

            <img class="imagem-produto"
                 src="${item.img}"
                 alt="${item.imgAlt}">

            <h2>${item.nome}</h2>

            <h5>${item.classe}</h5>

            <p> ${item.text} </p>
            
                <h3> ${item.preco} </h3>

        </article>
            `)

}) 