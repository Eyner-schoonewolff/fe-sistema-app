<template>
  <div class="container mx-auto px-4 lg:px-8 py-8">
    <!-- Header mejorado -->
    <div class="mb-8">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <p class="text-gray-600">Administra y gestiona todas tus ofertas y licitaciones</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <button
            @click="exportarExcel"
            :disabled="isExporting"
            class="btn-secondary flex items-center space-x-2"
          >
            <ArrowDownTrayIcon class="h-5 w-5" />
            <span>{{ isExporting ? 'Exportando...' : 'Exportar Excel' }}</span>
          </button>
          <router-link
            to="/ofertas/crear"
            class="btn-primary flex items-center space-x-2"
          >
            <PlusIcon class="h-5 w-5" />
            <span>Nueva Oferta</span>
          </router-link>
        </div>
      </div>

      <!-- Estadísticas rápidas -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="card p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-blue-600">Total Ofertas</p>
              <p class="text-2xl font-bold text-blue-900">{{ pagination?.total || 0 }}</p>
            </div>
            <DocumentTextIcon class="h-10 w-10 text-blue-500 opacity-50" />
          </div>
        </div>
        <div class="card p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-green-600">Activas</p>
              <p class="text-2xl font-bold text-green-900">{{ estadisticas.activas }}</p>
            </div>
            <CheckCircleIcon class="h-10 w-10 text-green-500 opacity-50" />
          </div>
        </div>
        <div class="card p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-yellow-600">Borradores</p>
              <p class="text-2xl font-bold text-yellow-900">{{ estadisticas.borradores }}</p>
            </div>
            <PencilSquareIcon class="h-10 w-10 text-yellow-500 opacity-50" />
          </div>
        </div>
        <div class="card p-4 bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Cerradas</p>
              <p class="text-2xl font-bold text-gray-900">{{ estadisticas.cerradas }}</p>
            </div>
            <XCircleIcon class="h-10 w-10 text-gray-500 opacity-50" />
          </div>
        </div>
      </div>
    </div>

    <!-- Filtros mejorados -->
    <div class="card mb-6">
      <div class="card-header">
        <h2 class="text-lg font-semibold text-gray-900 flex items-center space-x-2">
          <FunnelIcon class="h-5 w-5" />
          <span>Filtros de Búsqueda</span>
        </h2>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Filtro por estado -->
          <div>
            <label for="filtro-estado" class="block text-sm font-semibold text-gray-700 mb-2">
              Estado
            </label>
            <select
              id="filtro-estado"
              v-model="filtros.estado"
              @change="aplicarFiltros"
              class="input-field"
            >
              <option value="">Todos los estados</option>
              <option value="BORRADOR">Borrador</option>
              <option value="ACTIVA">Activa</option>
              <option value="CERRADA">Cerrada</option>
              <option value="CANCELADA">Cancelada</option>
            </select>
          </div>

          <!-- Filtro por fecha de inicio -->
          <div>
            <label for="filtro-fecha" class="block text-sm font-semibold text-gray-700 mb-2">
              Fecha de Inicio
            </label>
            <input
              id="filtro-fecha"
              v-model="filtros.fecha_inicio"
              type="date"
              @change="aplicarFiltros"
              class="input-field"
            />
          </div>

          <!-- Botón limpiar filtros -->
          <div class="flex items-end">
            <button
              @click="limpiarFiltros"
              class="w-full btn-secondary"
            >
              <ArrowPathIcon class="h-5 w-5 inline mr-2" />
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabla de ofertas mejorada -->
    <div class="card overflow-hidden">
      <div v-if="isLoading" class="p-12 text-center">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        <p class="mt-4 text-gray-600 font-medium">Cargando ofertas...</p>
      </div>

      <div v-else-if="error" class="p-12 text-center">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
          <ExclamationTriangleIcon class="h-8 w-8 text-red-600" />
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Error al cargar ofertas</h3>
        <p class="text-red-600 mb-4">{{ error }}</p>
        <button
          @click="cargarOfertas"
          class="btn-primary"
        >
          Reintentar
        </button>
      </div>

      <div v-else-if="ofertas.length === 0" class="p-12 text-center">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <DocumentIcon class="h-8 w-8 text-gray-400" />
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">No se encontraron ofertas</h3>
        <p class="text-gray-600 mb-4">Intenta ajustar los filtros o crea una nueva oferta</p>
        <router-link
          to="/ofertas/crear"
          class="btn-primary inline-flex items-center space-x-2"
        >
          <PlusIcon class="h-5 w-5" />
          <span>Crear Primera Oferta</span>
        </router-link>
      </div>

      <div v-else>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Consecutivo
                </th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Objeto
                </th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Presupuesto
                </th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Estado
                </th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Fecha Inicio
                </th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Fecha Cierre
                </th>
                <th class="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                v-for="oferta in ofertas"
                :key="oferta.id"
                class="hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent transition-colors duration-150"
              >
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-blue-100 rounded-lg mr-3">
                      <DocumentTextIcon class="h-6 w-6 text-blue-600" />
                    </div>
                    <div class="text-sm font-bold text-gray-900">{{ oferta.consecutivo }}</div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm font-medium text-gray-900 max-w-xs">
                    <div class="truncate" :title="oferta.objeto">
                      {{ oferta.objeto }}
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-semibold text-gray-900">
                    {{ formatCurrency(oferta.presupuesto, oferta.moneda) }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    class="badge"
                    :class="getEstadoBadgeClass(oferta.estado)"
                  >
                    {{ getEstadoText(oferta.estado) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  <div class="flex items-center space-x-1">
                    <CalendarIcon class="h-4 w-4 text-gray-400" />
                    <span>{{ formatDate(oferta.fecha_inicio) }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  <div class="flex items-center space-x-1">
                    <CalendarIcon class="h-4 w-4 text-gray-400" />
                    <span>{{ formatDate(oferta.fecha_cierre) }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex justify-end space-x-2">
                    <router-link
                      :to="`/ofertas/${oferta.id}`"
                      class="inline-flex items-center px-3 py-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors duration-150"
                      title="Ver detalle"
                    >
                      <EyeIcon class="h-5 w-5" />
                    </router-link>
                    <router-link
                      :to="`/ofertas/${oferta.id}/editar`"
                      class="inline-flex items-center px-3 py-2 text-yellow-600 hover:text-yellow-900 hover:bg-yellow-50 rounded-lg transition-colors duration-150"
                      title="Editar"
                    >
                      <PencilIcon class="h-5 w-5" />
                    </router-link>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Paginación mejorada -->
        <div
          v-if="pagination && pagination.total_pages > 1"
          class="bg-gray-50 px-6 py-4 border-t border-gray-200"
        >
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="text-sm text-gray-700">
              Mostrando
              <span class="font-semibold text-gray-900">{{ pagination.from }}</span>
              a
              <span class="font-semibold text-gray-900">{{ pagination.to }}</span>
              de
              <span class="font-semibold text-gray-900">{{ pagination.total }}</span>
              resultados
            </div>
            <nav class="flex items-center space-x-2">
              <button
                @click="cambiarPagina(pagination.current_page - 1)"
                :disabled="pagination.current_page === 1"
                class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeftIcon class="h-5 w-5" />
              </button>
              <div class="flex space-x-1">
                <button
                  v-for="page in getVisiblePages()"
                  :key="page"
                  @click="cambiarPagina(page)"
                  class="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                  :class="
                    page === pagination.current_page
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                  "
                >
                  {{ page }}
                </button>
              </div>
              <button
                @click="cambiarPagina(pagination.current_page + 1)"
                :disabled="pagination.current_page === pagination.total_pages"
                class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRightIcon class="h-5 w-5" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import {
  PlusIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  PencilIcon,
  ExclamationTriangleIcon,
  DocumentIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  XCircleIcon,
  FunnelIcon,
  ArrowPathIcon,
  CalendarIcon,
} from '@heroicons/vue/24/outline';
import { ofertaService } from '@/services/ofertaService';
import { formatCurrency, formatDate, getEstadoText, getEstadoBadgeClasses } from '@/utils/formatters';

const ofertas = ref([]);
const isLoading = ref(false);
const error = ref(null);
const isExporting = ref(false);
const pagination = ref(null);

const filtros = reactive({
  estado: '',
  fecha_inicio: '',
});

// Calcular estadísticas
const estadisticas = computed(() => {
  const stats = {
    activas: 0,
    borradores: 0,
    cerradas: 0,
  };

  ofertas.value.forEach((oferta) => {
    if (oferta.estado === 'ACTIVA') stats.activas++;
    else if (oferta.estado === 'BORRADOR') stats.borradores++;
    else if (oferta.estado === 'CERRADA') stats.cerradas++;
  });

  return stats;
});

/**
 * Obtiene la clase CSS para el badge del estado
 */
function getEstadoBadgeClass(estado) {
  const classes = {
    BORRADOR: 'badge-gray',
    ACTIVA: 'badge-success',
    CERRADA: 'badge-info',
    CANCELADA: 'badge-danger',
  };
  return classes[estado] || 'badge-gray';
}

/**
 * Obtiene las páginas visibles para la paginación
 */
function getVisiblePages() {
  if (!pagination.value) return [];
  const current = pagination.value.current_page;
  const total = pagination.value.total_pages;
  const pages = [];

  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) pages.push(i);
      pages.push('...');
      pages.push(total);
    } else if (current >= total - 3) {
      pages.push(1);
      pages.push('...');
      for (let i = total - 4; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      pages.push('...');
      for (let i = current - 1; i <= current + 1; i++) pages.push(i);
      pages.push('...');
      pages.push(total);
    }
  }

  return pages.filter((p) => p !== '...' || pages.indexOf(p) !== pages.lastIndexOf(p));
}

/**
 * Carga la lista de ofertas
 */
async function cargarOfertas(page = 1) {
  isLoading.value = true;
  error.value = null;

  try {
    const params = {
      page,
      per_page: 10,
      ...filtros,
    };

    // Eliminar filtros vacíos
    Object.keys(params).forEach((key) => {
      if (params[key] === '') {
        delete params[key];
      }
    });

    const response = await ofertaService.listar(params);

    if (response.success) {
      ofertas.value = response.data?.data || response.data || [];
      pagination.value = response.data?.pagination || null;
    } else {
      error.value = response.message || 'Error al cargar las ofertas';
    }
  } catch (err) {
    error.value = err.message || 'Error al cargar las ofertas';
    console.error('Error al cargar ofertas:', err);
  } finally {
    isLoading.value = false;
  }
}

/**
 * Aplica los filtros y recarga las ofertas
 */
function aplicarFiltros() {
  cargarOfertas(1);
}

/**
 * Limpia los filtros
 */
function limpiarFiltros() {
  filtros.estado = '';
  filtros.fecha_inicio = '';
  aplicarFiltros();
}

/**
 * Cambia de página
 */
function cambiarPagina(page) {
  if (typeof page === 'number' && page >= 1 && page <= pagination.value?.total_pages) {
    cargarOfertas(page);
  }
}

/**
 * Exporta las ofertas a Excel
 */
async function exportarExcel() {
  isExporting.value = true;

  try {
    const params = { ...filtros };
    Object.keys(params).forEach((key) => {
      if (params[key] === '') {
        delete params[key];
      }
    });

    const blob = await ofertaService.exportarExcel(params);

    // Crear enlace de descarga
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ofertas_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.xlsx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Error al exportar:', err);
    alert('Error al exportar el archivo Excel');
  } finally {
    isExporting.value = false;
  }
}

onMounted(() => {
  cargarOfertas();
});
</script>
