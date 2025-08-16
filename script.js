// Smooth scroll para links do menu
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// depoimento
document.addEventListener('DOMContentLoaded', () => {
  const testimonials = document.querySelectorAll('blockquote');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target); // Anima só uma vez
      }
    });
  }, {
    threshold: 0.15,
  });

  testimonials.forEach(testimonial => observer.observe(testimonial));
});


// Validação e envio do formulário de contato
const form = document.querySelector('.contact-form');
const feedback = document.querySelector('.form-feedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Check validity nativo do formulário
  if (!form.checkValidity()) {
    feedback.textContent = 'Por favor, preencha todos os campos obrigatórios corretamente.';
    feedback.style.color = '#e74c3c'; // vermelho para erro
    // Força mostrar mensagens nativas de erro
    form.reportValidity();
    return;
  }

  // Simula envio de dados (aqui você integraria API/Backend)
  feedback.textContent = 'Enviando mensagem...';
  feedback.style.color = varGet('--roxo-escuro');

  setTimeout(() => {
    feedback.textContent = 'Mensagem enviada com sucesso! Obrigado pelo contato.';
    feedback.style.color = '#27ae60'; // verde sucesso
    form.reset();
  }, 1500);
});

// Helper para pegar variável CSS no JS
function varGet(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}
