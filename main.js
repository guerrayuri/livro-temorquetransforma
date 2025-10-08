document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle para dispositivos móveis
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Alterna o ícone do menu
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Header estilo de rolagem
    const header = document.querySelector('header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // Rolagem suave para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Fecha o menu móvel se estiver aberto
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aqui você pode adicionar lógica para enviar o formulário via AJAX
            // ou integrar com algum serviço de formulários
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Exemplo simples de validação
            if (name && email && message) {
                // Simulação de envio bem-sucedido
                alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
                contactForm.reset();
            } else {
                alert('Por favor, preencha todos os campos do formulário.');
            }
        });
    }
    
    // Animação de elementos na rolagem
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .step, .benefit-card, .testimonial, .contact-item');
        
        elements.forEach((element, index) => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 50) {
                // Atraso na animação baseado no índice
                setTimeout(() => {
                    element.classList.add('animate');
                }, 100 * (index % 4)); // Agrupo em 4 para criar um efeito escalonado
            }
        });
    };
    
    // Adiciona classe para animações CSS
    window.addEventListener('scroll', animateOnScroll);
    // Executa uma vez quando a página carrega
    setTimeout(animateOnScroll, 300);
    
    // Inicializa o carrossel
    setupCarousel();
    
    // Controlando a visibilidade do botão flutuante de WhatsApp
    const controlWhatsAppButtonVisibility = () => {
        const contactSection = document.getElementById('contato');
        const whatsappFloat = document.getElementById('whatsapp-float');
        
        if (!contactSection || !whatsappFloat) {
            console.error('Elementos para o botão WhatsApp não encontrados');
            return;
        }
        
        const checkVisibility = () => {
            const rect = contactSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Se a seção de contato estiver visível na tela
            if (rect.top < windowHeight && rect.bottom > 0) {
                document.body.classList.add('in-contact-section');
                console.log('Seção de contato visível - escondendo botão');
            } else {
                document.body.classList.remove('in-contact-section');
                console.log('Seção de contato não visível - mostrando botão');
            }
        };
        
        // Verifica na rolagem e no carregamento da página
        window.addEventListener('scroll', checkVisibility);
        window.addEventListener('resize', checkVisibility);
        
        // Verifica também quando a página carrega
        checkVisibility();
    };
    
    // Inicializa a funcionalidade
    controlWhatsAppButtonVisibility();
    
    // Configuração da seta de rolagem
    const scrollArrow = document.querySelector('.scroll-arrow');
    if (scrollArrow) {
        scrollArrow.addEventListener('click', function() {
            // Encontrar a próxima seção após o hero
            const heroSection = document.getElementById('hero');
            const nextSection = heroSection.nextElementSibling;
            
            if (nextSection) {
                // Rolar suavemente para a próxima seção
                nextSection.scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }
        });
    }
});

// Função setupCarousel atualizada para resetar o timer
function setupCarousel() {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const dotsNav = document.querySelector('.carousel-dots');
    const dots = Array.from(document.querySelectorAll('.dot'));
    
    if (!track || slides.length === 0) {
        console.error('Elementos do carrossel não encontrados');
        return;
    }
    
    // Define o primeiro slide como ativo
    slides[0].classList.add('active');
    
    let currentIndex = 0;
    let interval = null;
    
    // Função para mostrar um slide específico
    function showSlide(index) {
        // Garantir que o índice esteja dentro dos limites
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        // Atualizar o índice atual
        currentIndex = index;
        
        // Mover o track
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Atualizar classes ativas
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentIndex);
        });
        
        // Atualizar dots ativos
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
        
        // Resetar o temporizador de autoplay
        resetAutoplayTimer();
    }
    
    // Função para iniciar o autoplay
    function startAutoplay() {
        // Limpar qualquer intervalo existente primeiro
        stopAutoplay();
        
        interval = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 4000); // Ajustado para 4 segundos conforme solicitado
    }
    
    // Função para parar o autoplay
    function stopAutoplay() {
        if (interval) {
            clearInterval(interval);
            interval = null;
        }
    }
    
    // Função para resetar o temporizador
    function resetAutoplayTimer() {
        // Só resetamos o timer se não estamos com mouse sobre o carrossel
        if (!isMouseOver) {
            stopAutoplay();
            startAutoplay();
        }
    }
    
    // Variável para controlar se o mouse está sobre o carrossel
    let isMouseOver = false;
    
    // Event listeners para os botões
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentIndex + 1);
            // O resetAutoplayTimer já é chamado dentro da função showSlide
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentIndex - 1);
            // O resetAutoplayTimer já é chamado dentro da função showSlide
        });
    }
    
    // Event listeners para os dots
    if (dotsNav) {
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                showSlide(i);
                // O resetAutoplayTimer já é chamado dentro da função showSlide
            });
        });
    }
    
    // Parar autoplay quando o mouse estiver sobre o carrossel
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            isMouseOver = true;
            stopAutoplay();
        });
        
        carouselContainer.addEventListener('mouseleave', () => {
            isMouseOver = false;
            startAutoplay();
        });
    }
    
    // Ajustar o carrossel quando a janela for redimensionada
    window.addEventListener('resize', () => {
        showSlide(currentIndex);
        // Não precisamos chamar resetAutoplayTimer aqui porque showSlide já o faz
    });
    
    // Iniciar autoplay
    startAutoplay();
}