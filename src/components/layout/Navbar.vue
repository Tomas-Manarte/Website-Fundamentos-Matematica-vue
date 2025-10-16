<template>
  <nav class="navbar">
    <div class="d-flex align-items-center w-100 justify-content-between px-3 py-2">
      <div class="d-flex align-items-center">
        <button 
          @click="$emit('toggle-sidebar')" 
          class="navbar-toggler me-3" 
          aria-label="Alternar menu lateral"
          title="Abrir/Fechar menu lateral"
        >
          <i class="bi bi-list"></i>
        </button>

        <RouterLink class="navbar-brand d-flex align-items-center" to="/">
          <img
            src="https://www.iscte-iul.pt/assets/files/2023/02/23/1677154459-89427c78-9aa4-4189-ba95-e7c8f7bb916b.svg"
            alt="ISCTE-IUL" class="iscte-logo"
          />
          <span class="ms-2">Fundamentos de Matemática Aplicada</span>
        </RouterLink>
      </div>

      <div class="small text-white">
        <i class="bi bi-mortarboard me-1"></i>
        ISCTE - Instituto Universitário de Lisboa
      </div>
    </div>
  </nav>
  
</template>

<script>
export default {
  name: 'Navbar',
  emits: ['toggle-sidebar']
}
</script>

<!-- styles are defined globally in css/navbar.css -->
