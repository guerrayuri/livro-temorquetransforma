// FAQ Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all FAQ items first
            document.querySelectorAll('.faq-question').forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Toggle the clicked item if it wasn't already active
            if (!isActive) {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
    
    // Remover qualquer elemento de WhatsApp que possa existir
    function removeWhatsAppElements() {
        const possibleWhatsAppElements = document.querySelectorAll('[id*="whatsapp"],[class*="whatsapp"],[id*="wpp"],[class*="wpp"]');
        possibleWhatsAppElements.forEach(element => {
            if (element) {
                element.remove();
            }
        });
    }
    
    // Executar imediatamente e a cada segundo para garantir
    removeWhatsAppElements();
    setInterval(removeWhatsAppElements, 1000);
    
    // Scroll suave para links internos - especialmente para o botão "Garantir meu Livro"
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adiciona classe de animação ao elemento alvo se for a seção de compra
                if (targetId === '#buy') {
                    // Primeiro removemos qualquer animação anterior que possa existir
                    targetElement.classList.remove('highlight-section');
                    
                    // Forçamos um reflow para que a animação seja reativada mesmo se clicar novamente
                    void targetElement.offsetWidth;
                    
                    // Adicionamos a classe que ativa a animação
                    targetElement.classList.add('highlight-section');
                }
                
                // Realiza o scroll suave até o elemento
                window.scrollTo({
                    top: targetElement.offsetTop - 20, // Um pequeno offset para melhor visualização
                    behavior: 'smooth'
                });
            }
        });
    });
});

(function setWhatsAppLinks(){
  var phone = '5561996440696';
  var text  = encodeURIComponent('Quero comprar o livro Temor que Transforma');
  var isMobile = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);

  document.querySelectorAll('a[data-wa="true"]').forEach(function(a){
    a.href = isMobile
      ? 'https://wa.me/' + phone + '?text=' + text
      : 'https://web.whatsapp.com/send?phone=' + phone + '&text=' + text;

    a.target = '_blank';
    a.rel = 'noopener';
  });
})();

