  document.addEventListener('DOMContentLoaded', function () {
    const itensGaleria = Array.from(document.querySelectorAll('.item-galeria'));
    const botoesFiltro = document.querySelectorAll('[data-filtro-galeria]');
    const modalElemento = document.getElementById('modal-galeria');

    if (!itensGaleria.length || !modalElemento) return;

    const modalBootstrap = new bootstrap.Modal(modalElemento);
    const modalImg = document.getElementById('modal-galeria-img');
    const modalTitulo = document.getElementById('modal-galeria-titulo');
    const modalDescricao = document.getElementById('modal-galeria-descricao');
    const modalContagem = document.getElementById('modal-galeria-contagem');
    const btnProximo = document.getElementById('modal-galeria-proximo');
    const btnAnterior = document.getElementById('modal-galeria-anterior');

    let indiceAtual = 0;

    function atualizarModal() {
      const item = itensGaleria[indiceAtual];
      const img = item.querySelector('img');

      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalTitulo.textContent = item.dataset.titulo || 'Galeria Tech';
      modalDescricao.textContent =
        item.dataset.descricao || (item.querySelector('figcaption')?.textContent ?? '');
      modalContagem.textContent = `Foto ${indiceAtual + 1} de ${itensGaleria.length}`;
    }

    // Clique no item da galeria → abre modal
    itensGaleria.forEach((item, index) => {
      item.addEventListener('click', () => {
        indiceAtual = index;
        atualizarModal();
        modalBootstrap.show();
      });
    });

    // Navegação Próxima / Anterior
    btnProximo.addEventListener('click', () => {
      indiceAtual = (indiceAtual + 1) % itensGaleria.length;
      atualizarModal();
    });

    btnAnterior.addEventListener('click', () => {
      indiceAtual = (indiceAtual - 1 + itensGaleria.length) % itensGaleria.length;
      atualizarModal();
    });

    // Filtros de categoria
   // Filtros de categoria
const gradeGaleria = document.querySelector('.grade-galeria');

// Filtros de categoria
botoesFiltro.forEach(botao => {
  botao.addEventListener('click', () => {
    const filtro = botao.dataset.filtroGaleria;

    // Atualiza visual dos botões
    botoesFiltro.forEach(b => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    // mostra/esconde itens
    const itensVisiveis = itensGaleria.filter(item => {
  const categoria = item.dataset.categoria;
  const mostrar = (filtro === 'todos' || categoria === filtro);
  item.classList.toggle('oculto', !mostrar);
  return mostrar;
});

document.querySelector('.grade-galeria').classList.toggle('um-item', itensVisiveis.length === 1);


    // NOVO: força centralização dependendo da quantidade de itens visíveis
    const visiveis = document.querySelectorAll('.item-galeria:not(.oculto)').length;

    const grid = document.querySelector('#galeria-tech .grade-galeria');


    if (visiveis === 1) {
      grid.style.gridTemplateColumns = '1fr';   // 1 item → centraliza
    } else if (visiveis === 2) {
      grid.style.gridTemplateColumns = 'repeat(2, 1fr)'; // 2 itens → 2 colunas
    } else {
      grid.style.gridTemplateColumns = ''; // 3+ itens → volta ao padrão do CSS
    }
  });
});


  });