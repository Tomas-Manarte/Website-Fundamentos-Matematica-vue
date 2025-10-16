<template>
  <footer class="footer" :class="{ 'expanded': !sidebarOpen }">
    <div class="footer-content">
      <div class="footer-section">
        <div class="footer-logo">
          <img src="https://www.iscte-iul.pt/assets/files/2023/02/23/1677154459-89427c78-9aa4-4189-ba95-e7c8f7bb916b.svg"
               alt="ISCTE-IUL" class="footer-iscte-logo">
          <div class="footer-text">
            <h6>ISCTE - Instituto Universitário de Lisboa</h6>
            <p>Fundamentos de Matemática Aplicada</p>
          </div>
        </div>
      </div>
      <div class="footer-section">
        <h6>Tecnologia</h6>
        <div class="tech-badges">
          <span class="tech-badge">
            <i class="bi bi-code-square"></i>
            Vue.js 3
          </span>
          <span class="tech-badge">
            <i class="bi bi-palette"></i>
            p5.js
          </span>
          <span class="tech-badge">
            <i class="bi bi-bootstrap"></i>
            Bootstrap 5
          </span>
        </div>
        <p class="tech-description">
          <i class="bi bi-info-circle me-1"></i>
          Esta plataforma foi construída com <strong>Vue.js</strong> para interatividade e <strong>p5.js</strong> para simulações matemáticas
        </p>
      </div>
      <div class="footer-section">
        <h6>Autores</h6>
        <div class="authors">
          <div class="author">
            <i class="bi bi-person-circle"></i>
            <span>Tomás Manarte</span>
          </div>
          <div class="author">
            <i class="bi bi-person-circle"></i>
            <span>Guilherme Catoja</span>
          </div>
        </div>
        <div class="academic-year">
          <i class="bi bi-calendar-academic"></i>
          Ano Letivo 2024/2025
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom-content">
        <p>&copy; 2025 ISCTE-IUL. Desenvolvido como projeto académico para a disciplina de Fundamentos de Matemática.</p>
        <div class="footer-links">
          <a href="https://www.iscte-iul.pt" target="_blank">
            <i class="bi bi-globe2"></i>
            Website ISCTE
          </a>
          <a href="https://vuejs.org" target="_blank">
            <i class="bi bi-code-slash"></i>
            Vue.js
          </a>
          <a href="https://p5js.org" target="_blank">
            <i class="bi bi-brush"></i>
            p5.js
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterComponent',
  props: {
    sidebarOpen: {
      type: Boolean,
      default: true
    }
  }
}
</script>

<!-- styles are defined globally in css/footer.css -->
