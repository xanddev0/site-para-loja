/**
 * Urban Style — script.js
 * Responsabilidades:
 *  1. Dados dos produtos
 *  2. Renderização dinâmica dos cards
 *  3. Integração com WhatsApp
 *  4. Menu mobile
 *  5. Scroll behavior do header
 *  6. Animação de entrada dos cards (IntersectionObserver)
 *  7. Toast de feedback
 *  8. Ano dinâmico no footer
 */

/* ══════════════════════════════════════════════════════
   1. DADOS DOS PRODUTOS
   Cada objeto representa um produto da loja.
   Para adicionar produtos, basta inserir mais objetos aqui.
   ══════════════════════════════════════════════════════ */
const produtos = [
  {
    id: 1,
    nome: 'Camiseta Preta',
    categoria: 'Camisetas',
    descricao: 'Algodão premium com caimento perfeito. Versátil para qualquer ocasião urbana.',
    preco: 'R$ 49,90',
    precoOriginal: 'R$ 69,90',
    badge: 'Oferta',
    /* Imagem via Unsplash (livre de direitos para uso) */
    imagem: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    alt: 'Camiseta preta básica',
    numeroWhatsApp: '5511999999999',
  },
  {
    id: 2,
    nome: 'Moletom Cinza',
    categoria: 'Moletons',
    descricao: 'Fleece macio com capuz ajustável. Ideal para dias mais frescos e looks casuais.',
    preco: 'R$ 120,00',
    precoOriginal: null,
    badge: 'Novo',
    imagem: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
    alt: 'Moletom cinza com capuz',
    numeroWhatsApp: '5511999999999',
  },
  {
    id: 3,
    nome: 'Boné Street',
    categoria: 'Acessórios',
    descricao: 'Aba reta com bordado exclusivo Urban Style. Ajuste por clip traseiro.',
    preco: 'R$ 35,00',
    precoOriginal: null,
    badge: null,
    imagem: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80',
    alt: 'Boné street preto com aba reta',
    numeroWhatsApp: '5511999999999',
  },
  {
    id: 4,
    nome: 'Calça Jogger',
    categoria: 'Calças',
    descricao: 'Corte jogger com elástico na barra. Conforto e estilo em um só produto.',
    preco: 'R$ 149,90',
    precoOriginal: 'R$ 189,90',
    badge: 'Oferta',
    imagem: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80',
    alt: 'Calça jogger cinza escuro',
    numeroWhatsApp: '5511999999999',
  },
  {
    id: 5,
    nome: 'Jaqueta Corta-Vento',
    categoria: 'Jaquetas',
    descricao: 'Tecido impermeável, bolsos com zíper e visual street. Para aventuras urbanas.',
    preco: 'R$ 219,90',
    precoOriginal: null,
    badge: 'Novo',
    imagem: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Jaqueta corta-vento preta',
    numeroWhatsApp: '5511999999999',
  },
  {
    id: 6,
    nome: 'Meia Street Pack',
    categoria: 'Acessórios',
    descricao: 'Kit com 3 pares. Estampas exclusivas, algodão antitranspirante.',
    preco: 'R$ 39,90',
    precoOriginal: 'R$ 54,90',
    badge: null,
    imagem: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80',
    alt: 'Meias coloridas com estampa street',
    numeroWhatsApp: '5511999999999',
  },
];

/* ══════════════════════════════════════════════════════
   2. RENDERIZAÇÃO DOS CARDS
   Gera o HTML de cada card e insere no grid.
   ══════════════════════════════════════════════════════ */

/**
 * Cria e retorna um elemento de card de produto.
 * @param {Object} produto - Objeto com dados do produto
 * @param {number} index   - Índice para delay de animação
 * @returns {HTMLElement}
 */
function criarCardProduto(produto, index) {
  const card = document.createElement('article');
  card.className = 'produto-card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('aria-label', `Produto: ${produto.nome}`);

  // Delay escalonado para animação de entrada
  card.style.animationDelay = `${index * 80}ms`;

  // Monta o HTML interno do card
  card.innerHTML = `
    <!-- Imagem -->
    <div class="produto-card__img-wrap">
      <img
        class="produto-card__img"
        src="${produto.imagem}"
        alt="${produto.alt}"
        loading="lazy"
        width="600"
        height="450"
      />
      ${produto.badge ? `<span class="produto-card__badge" aria-label="Badge: ${produto.badge}">${produto.badge}</span>` : ''}
    </div>

    <!-- Corpo -->
    <div class="produto-card__body">
      <span class="produto-card__categoria">${produto.categoria}</span>
      <h3 class="produto-card__nome">${produto.nome}</h3>
      <p class="produto-card__desc">${produto.descricao}</p>

      <!-- Preço -->
      <div class="produto-card__preco-wrap">
        <span class="produto-card__preco">${produto.preco}</span>
        ${produto.precoOriginal
          ? `<span class="produto-card__preco-de">${produto.precoOriginal}</span>`
          : ''}
      </div>

      <!-- Botão WhatsApp -->
      <button
        class="btn btn--whatsapp produto-card__btn"
        data-nome="${produto.nome}"
        data-numero="${produto.numeroWhatsApp}"
        aria-label="Comprar ${produto.nome} no WhatsApp"
      >
        <!-- Ícone WhatsApp inline SVG -->
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
        Comprar no WhatsApp
      </button>
    </div>
  `;

  return card;
}

/**
 * Renderiza todos os produtos no grid.
 */
function renderizarProdutos() {
  const grid = document.getElementById('produtosGrid');
  if (!grid) return;

  // Limpa o grid antes de renderizar (segurança)
  grid.innerHTML = '';

  produtos.forEach((produto, index) => {
    const card = criarCardProduto(produto, index);
    grid.appendChild(card);
  });

  // Inicia o observer após adicionar os cards ao DOM
  observarCards();
}

/* ══════════════════════════════════════════════════════
   3. INTEGRAÇÃO WHATSAPP
   Usa wa.me com mensagem pré-preenchida e encodeURIComponent
   para garantir que caracteres especiais sejam codificados.
   ══════════════════════════════════════════════════════ */

/**
 * Abre o WhatsApp com mensagem personalizada.
 * @param {string} nomeProduto - Nome do produto clicado
 * @param {string} numero      - Número de WhatsApp (formato internacional sem +)
 */
function abrirWhatsApp(nomeProduto, numero) {
  const mensagem = `Olá, tenho interesse no produto: ${nomeProduto}`;
  const mensagemCodificada = encodeURIComponent(mensagem);
  const url = `https://wa.me/${numero}?text=${mensagemCodificada}`;

  // Abre em nova aba
  window.open(url, '_blank', 'noopener,noreferrer');

  // Mostra feedback visual ao usuário
  mostrarToast(`✓ Abrindo WhatsApp para "${nomeProduto}"`);
}

/**
 * Delega o evento de clique nos botões de compra.
 * Usamos delegação de evento no grid para melhor performance.
 */
function iniciarEventosBotoes() {
  const grid = document.getElementById('produtosGrid');
  if (!grid) return;

  grid.addEventListener('click', function (event) {
    // Busca o botão mais próximo, mesmo se o clique foi no ícone interno
    const botao = event.target.closest('button[data-nome]');
    if (!botao) return;

    const nomeProduto = botao.dataset.nome;
    const numero = botao.dataset.numero;

    if (nomeProduto && numero) {
      abrirWhatsApp(nomeProduto, numero);
    }
  });
}

/* ══════════════════════════════════════════════════════
   4. MENU MOBILE
   Toggle de abertura/fechamento do menu hamburguer
   ══════════════════════════════════════════════════════ */
function iniciarMenuMobile() {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!toggleBtn || !mobileMenu) return;

  // Alterna menu ao clicar no hamburguer
  toggleBtn.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    toggleBtn.classList.toggle('open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  // Fecha o menu ao clicar em qualquer link do menu mobile
  mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      toggleBtn.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

/* ══════════════════════════════════════════════════════
   5. SCROLL BEHAVIOR DO HEADER
   Adiciona classe 'scrolled' para aplicar sombra no header
   quando o usuário rola a página.
   ══════════════════════════════════════════════════════ */
function iniciarScrollHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  // Usa scroll passivo para melhor performance
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ══════════════════════════════════════════════════════
   6. ANIMAÇÃO DE ENTRADA DOS CARDS (IntersectionObserver)
   Os cards só animam quando entram na viewport.
   ══════════════════════════════════════════════════════ */
function observarCards() {
  // IntersectionObserver: observa cards e adiciona classe 'visible' quando aparecem
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Para de observar após animar
        }
      });
    },
    {
      threshold: 0.1,      // 10% do card visível já dispara
      rootMargin: '0px 0px -40px 0px', // Aciona um pouco antes do rodapé da viewport
    }
  );

  document.querySelectorAll('.produto-card').forEach(card => {
    observer.observe(card);
  });
}

/* ══════════════════════════════════════════════════════
   7. TOAST DE FEEDBACK
   Exibe uma mensagem temporária na parte inferior da tela.
   ══════════════════════════════════════════════════════ */

let toastTimeout = null; // Guarda referência para limpar timeouts anteriores

/**
 * Exibe o toast com uma mensagem.
 * @param {string} mensagem - Texto a exibir
 * @param {number} duracao  - Duração em ms (padrão: 3000)
 */
function mostrarToast(mensagem, duracao = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  // Cancela timer anterior se houver
  if (toastTimeout) clearTimeout(toastTimeout);

  toast.textContent = mensagem;
  toast.classList.add('show');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duracao);
}

/* ══════════════════════════════════════════════════════
   8. ANO DINÂMICO NO FOOTER
   ══════════════════════════════════════════════════════ */
function atualizarAnoFooter() {
  const spanAno = document.getElementById('anoAtual');
  if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
  }
}

/* ══════════════════════════════════════════════════════
   INICIALIZAÇÃO
   Aguarda o DOM estar pronto antes de executar qualquer coisa.
   ══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {
  renderizarProdutos();      // Renderiza os cards de produtos
  iniciarEventosBotoes();    // Eventos nos botões de compra
  iniciarMenuMobile();       // Menu hamburguer
  iniciarScrollHeader();     // Sombra ao rolar
  atualizarAnoFooter();      // Ano no footer
});
