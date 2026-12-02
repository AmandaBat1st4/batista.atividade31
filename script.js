const containerPai = document.getElementById('content'); //container criado no HTML

const poltrona = [
    { nome: 'Poltrona Elegance', classe: 'poltrona', text: 'Poltrona estofada em tom bege, com design moderno e acabamento elegante. Ideal para deixar a sala de estar ou o quarto mais aconchegante e sofisticado.', img: './img/poltrona.jpg', imgAlt: 'Poltrona Elegance' ,preco: 'R$ 899,90'}, 
    { cor: 'amalero', tamanho: 'medio', condicao: 'ta top!' },
    { cor: 'cinze', tamanho: 'bem grnadona', condicao: 'ta na metade' }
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
Poltrona estofada em tom bege, com design moderno
                e acabamento elegante. Ideal para deixar a sala
                de estar ou o quarto mais aconchegante e sofisticado.
            
                <h3> ${item.preco} </h3>

        </article>
            `)
})


