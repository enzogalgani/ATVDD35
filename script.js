const containerPai = document.getElementById('content');

const produtos = [
    {
        id: 'luffy',
        nome: 'Gear 5 Luffy',
        descricao: 'Estátua detalhada do Capitão dos Chapéus de Palha em sua forma despertada do Deus do Sol Nika',
        preco: 'R$ 299,90',
        imagem: 'assets.img/Gear 5 luffy.jpg',
        link: './login/login.html',
        garantia: 'Produto colecionável com acabamento premium em PVC.',
        detalhes: 'Altura: 22 cm • Material: PVC/ABS • Acompanha base expositora'
    },
    {
        id: 'chapeu',
        nome: 'Chapéu de Palha',
        descricao: 'Chapéu de Palha oficial do Luffy',
        preco: 'R$ 80,90',
        imagem: 'assets.img/Chapéu de palha.jpg',
        link: './login/login.html',
        garantia: 'Palha trançada de alta durabilidade com fita vermelha clássica.',
        detalhes: 'Tamanho único • Circunferência: 58 cm • Uso: Cosplay ou dia a dia'
    }
];

produtos.forEach((produto) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <div class="col-md-6">
            <div class="card h-100 widget text-white shadow">
                <img src="${produto.imagem}" class="card-img-top rounded-3 product-card-img" alt="${produto.nome}">
                <div class="card-body d-flex flex-column px-0 pb-0">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h4 class="card-title text-warning mb-0">${produto.nome}</h4>
                        <span class="price">${produto.preco}</span>
                    </div>
                    <p class="card-text text-light">${produto.descricao}</p>

                    <div class="d-flex flex-wrap gap-2 mt-auto pt-2">
                        <!-- Button + Tooltip -->
                        <a href="${produto.link}" class="btn btn-warning fw-semibold text-dark" data-bs-toggle="tooltip" data-bs-placement="top" title="Ir para compra de ${produto.nome}">
                            Comprar ▶
                        </a>

                        <!-- Popover -->
                        <button type="button" class="btn btn-outline-light" data-bs-toggle="popover" data-bs-placement="top" title="Detalhes de Qualidade" data-bs-content="${produto.garantia}">
                            Garantia
                        </button>

                        <!-- Collapse -->
                        <button class="btn btn-outline-warning" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${produto.id}" aria-expanded="false" aria-controls="collapse-${produto.id}">
                            Especificações
                        </button>
                    </div>

                    <div class="collapse mt-3" id="collapse-${produto.id}">
                        <div class="card card-body bg-dark border-secondary text-light small">
                            ${produto.detalhes}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
});

document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
    new bootstrap.Tooltip(el);
});

document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => {
    new bootstrap.Popover(el);
});