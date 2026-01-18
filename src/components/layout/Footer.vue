<template>
  <footer class="footer" :class="{ 'expanded': !sidebarOpen }">
    <div class="footer-bottom simplified">
      <div class="footer-bottom-content">
        <p>&copy; 2025 ISCTE-IUL. Desenvolvido como projeto académico para a disciplina de Fundamentos de Matemática.</p>
        <p class="authors-list">Autores: Tomás Manarte - 122090, Guilherme Catoja - 123568</p>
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
