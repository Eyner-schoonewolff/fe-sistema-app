<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { DocumentTextIcon, PlusCircleIcon } from '@heroicons/vue/24/outline';

const route = useRoute();

const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/');
};
</script>

<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
    <!-- Navegación mejorada -->
    <nav class="bg-white shadow-lg border-b-2 border-blue-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div class="container mx-auto px-4 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo y título -->
          <div class="flex items-center space-x-3">
            <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg">
              <DocumentTextIcon class="h-7 w-7 text-white" />
            </div>
            <div>
              <router-link to="/ofertas" class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Sistema de Ofertas
              </router-link>
              <p class="text-xs text-gray-500">Gestión de Licitaciones</p>
            </div>
          </div>

          <!-- Navegación -->
          <div class="flex items-center space-x-2">
            <router-link
              to="/ofertas"
              :class="[
                'px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center space-x-2',
                isActive('/ofertas') && !route.path.includes('/crear') && !route.path.includes('/editar')
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
              ]"
            >
              <DocumentTextIcon class="h-5 w-5" />
              <span>Ofertas</span>
            </router-link>
            <router-link
              to="/ofertas/crear"
              :class="[
                'px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center space-x-2',
                isActive('/ofertas/crear')
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
                  : 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
              ]"
            >
              <PlusCircleIcon class="h-5 w-5" />
              <span>Nueva Oferta</span>
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Contenido principal -->
    <main class="min-h-[calc(100vh-5rem)]">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t-2 border-gray-200 mt-12">
      <div class="container mx-auto px-4 lg:px-8 py-6">
        <div class="flex justify-between items-center">
          <p class="text-sm text-gray-600">
            © {{ new Date().getFullYear() }} Sistema de Gestión de Ofertas. Todos los derechos reservados.
          </p>
         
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
