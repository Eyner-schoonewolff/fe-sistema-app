<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { DocumentTextIcon, PlusCircleIcon, Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline';

const route = useRoute();
const isMenuOpen = ref(false);

const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/');
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
</script>

<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Navegación TailGrids Style -->
    <header class="fixed left-0 top-0 z-50 w-full bg-white shadow-md">
      <nav class="container mx-auto">
        <div class="relative flex items-center justify-between px-4 py-4 lg:px-8">
          <!-- Logo -->
          <div class="max-w-full px-4 lg:px-0">
            <router-link to="/ofertas" class="flex items-center space-x-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <DocumentTextIcon class="h-6 w-6 text-white" />
              </div>
              <div>
                <span class="text-xl font-bold text-dark">Sistema de Ofertas</span>
                <p class="text-xs text-body-color">Gestión de Licitaciones</p>
              </div>
            </router-link>
          </div>

          <!-- Menu Mobile Button -->
          <div class="flex items-center justify-end px-4 lg:px-0">
            <button
              @click="toggleMenu"
              class="flex h-9 w-9 items-center justify-center rounded-lg text-dark hover:bg-gray-100 lg:hidden"
            >
              <Bars3Icon v-if="!isMenuOpen" class="h-6 w-6" />
              <XMarkIcon v-else class="h-6 w-6" />
            </button>
          </div>
        </div>

        <!-- Menu Mobile -->
        <div
          v-if="isMenuOpen"
          class="block border-t border-gray-200 bg-white px-4 py-4 lg:hidden"
        >
          <router-link
            to="/ofertas"
            @click="toggleMenu"
            :class="[
              'mb-2 block rounded-lg px-4 py-2 text-base font-medium transition',
              isActive('/ofertas') && !route.path.includes('/crear') && !route.path.includes('/editar')
                ? 'bg-primary text-white'
                : 'text-dark hover:bg-gray-100'
            ]"
          >
            <DocumentTextIcon class="mr-2 inline h-5 w-5" />
            Ofertas
          </router-link>
          <router-link
            to="/ofertas/crear"
            @click="toggleMenu"
            class="block rounded-lg bg-primary px-4 py-2 text-base font-medium text-white transition hover:bg-opacity-90"
          >
            <PlusCircleIcon class="mr-2 inline h-5 w-5" />
            Nueva Oferta
          </router-link>
        </div>
      </nav>
    </header>

    <!-- Contenido principal -->
    <main class="pt-20 min-h-screen">
      <router-view />
    </main>

    <!-- Footer TailGrids Style -->
    <footer class="border-t border-gray-200 bg-white pt-12">
      <div class="container mx-auto px-4 lg:px-8">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div>
            <p class="text-base text-body-color">
              © {{ new Date().getFullYear() }} Sistema de Gestión de Ofertas. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Animaciones suaves para transiciones de ruta */
.router-view-enter-active,
.router-view-leave-active {
  transition: opacity 0.3s ease;
}

.router-view-enter-from,
.router-view-leave-to {
  opacity: 0;
}
</style>
