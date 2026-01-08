<template>
  <div class="container mx-auto px-4 py-12 lg:px-8">
    <!-- Header TailGrids Style -->
    <div class="mb-10">
      <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 class="mb-2 text-3xl font-bold text-dark">Gestión de Ofertas</h1>
          <p class="text-base text-body-color">Administra y gestiona todas tus ofertas y licitaciones</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <button
            @click="exportarExcel"
            :disabled="isExporting"
            class="btn-secondary"
          >
            <ArrowDownTrayIcon class="mr-2 h-5 w-5" />
            <span>{{ isExporting ? 'Exportando...' : 'Exportar Excel' }}</span>
          </button>
          <router-link
            to="/ofertas/crear"
            class="btn-primary"
          >
            <PlusIcon class="mr-2 h-5 w-5" />
            <span>Nueva Oferta</span>
          </router-link>
        </div>
      </div>

      <!-- Estadísticas TailGrids Style -->
      <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-body-color">Total Ofertas</p>
              <p class="mt-2 text-2xl font-bold text-dark">{{ totalOfertas }}</p>
            </div>
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <DocumentTextIcon class="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-body-color">Activas</p>
              <p class="mt-2 text-2xl font-bold text-dark">{{ estadisticas.activas }}</p>
            </div>
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <CheckCircleIcon class="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-body-color">Borradores</p>
              <p class="mt-2 text-2xl font-bold text-dark">{{ estadisticas.borradores }}</p>
            </div>
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100">
              <PencilSquareIcon class="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-body-color">Cerradas</p>
              <p class="mt-2 text-2xl font-bold text-dark">{{ estadisticas.cerradas }}</p>
            </div>
            <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-2">
              <XCircleIcon class="h-6 w-6 text-gray-7" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Filtros TailGrids Style -->
    <div class="card mb-8">
      <div class="card-header">
        <h2 class="flex items-center text-lg font-semibold text-dark">
          <FunnelIcon class="mr-2 h-5 w-5" />
          Filtros de Búsqueda
        </h2>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <!-- Filtro por estado -->
          <div>
            <label for="filtro-estado" class="mb-2 block text-sm font-semibold text-dark">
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
            <label for="filtro-fecha" class="mb-2 block text-sm font-semibold text-dark">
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
              class="btn-secondary w-full"
            >
              <ArrowPathIcon class="mr-2 inline h-5 w-5" />
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabla de ofertas TailGrids Style -->
    <div class="card overflow-hidden">
      <div v-if="isLoading" class="p-12 text-center">
        <div class="inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        <p class="mt-4 text-base font-medium text-body-color">Cargando ofertas...</p>
      </div>

      <div v-else-if="error" class="p-12 text-center">
        <div class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <ExclamationTriangleIcon class="h-8 w-8 text-red-600" />
        </div>
        <h3 class="mb-2 text-lg font-semibold text-dark">Error al cargar ofertas</h3>
        <p class="mb-4 text-red-600">{{ error }}</p>
        <button
          @click="cargarOfertas"
          class="btn-primary"
        >
          Reintentar
        </button>
      </div>

      <div v-else-if="ofertas.length === 0" class="p-12 text-center">
        <div class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-2">
          <DocumentIcon class="h-8 w-8 text-gray-5" />
        </div>
        <h3 class="mb-2 text-lg font-semibold text-dark">No se encontraron ofertas</h3>
        <p class="mb-4 text-body-color">Intenta ajustar los filtros o crea una nueva oferta</p>
        <router-link
          to="/ofertas/crear"
          class="btn-primary inline-flex items-center"
        >
          <PlusIcon class="mr-2 h-5 w-5" />
          <span>Crear Primera Oferta</span>
        </router-link>
      </div>

      <div v-else>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-1">
              <tr>
                <th class="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-dark">
                  Consecutivo
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-dark">
                  Objeto
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-dark">
                  Presupuesto
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-dark">
                  Estado
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-dark">
                  Fecha Inicio
                </th>
                <th class="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-dark">
                  Fecha Cierre
                </th>
                <th class="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-dark">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-3">
              <tr
                v-for="oferta in ofertas"
                :key="oferta.id"
                class="transition-colors hover:bg-gray-1"
              >
                <td class="whitespace-nowrap px-6 py-4">
                  <div class="flex items-center">
                    <div class="mr-3 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <DocumentTextIcon class="h-6 w-6 text-primary" />
                    </div>
                    <div class="text-sm font-semibold text-dark">{{ oferta.consecutivo }}</div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="max-w-xs text-sm font-medium text-dark">
                    <div class="truncate" :title="oferta.objeto">
                      {{ oferta.objeto }}
                    </div>
                  </div>
                </td>
                <td class="whitespace-nowrap px-6 py-4">
                  <div class="text-sm font-semibold text-dark">
                    {{ formatCurrency(oferta.presupuesto, oferta.moneda) }}
                  </div>
                </td>
                <td class="whitespace-nowrap px-6 py-4">
                  <span
                    class="badge"
                    :class="getEstadoBadgeClass(oferta.estado)"
                  >
                    {{ getEstadoText(oferta.estado) }}
                  </span>
                </td>
                <td class="whitespace-nowrap px-6 py-4 text-sm text-body-color">
                  <div class="flex items-center">
                    <CalendarIcon class="mr-1 h-4 w-4 text-gray-5" />
                    <span>{{ formatDate(oferta.fecha_inicio) }}</span>
                  </div>
                </td>
                <td class="whitespace-nowrap px-6 py-4 text-sm text-body-color">
                  <div class="flex items-center">
                    <CalendarIcon class="mr-1 h-4 w-4 text-gray-5" />
                    <span>{{ formatDate(oferta.fecha_cierre) }}</span>
                  </div>
                </td>
                <td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                  <div class="flex justify-end gap-2">
                    <router-link
                      :to="`/ofertas/${oferta.id}`"
                      class="inline-flex items-center rounded-lg px-3 py-2 text-primary transition hover:bg-primary/10"
                      title="Ver detalle"
                    >
                      <EyeIcon class="h-5 w-5" />
                    </router-link>
                    <router-link
                      :to="`/ofertas/${oferta.id}/editar`"
                      class="inline-flex items-center rounded-lg px-3 py-2 text-yellow-600 transition hover:bg-yellow-50"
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

        <!-- Paginación TailGrids Style -->
        <div
          v-if="pagination && pagination.total_pages > 1"
          class="border-t border-gray-3 bg-gray-1 px-6 py-4"
        >
          <div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div class="text-sm text-body-color">
              Mostrando
              <span class="font-semibold text-dark">{{ pagination.from }}</span>
              a
              <span class="font-semibold text-dark">{{ pagination.to }}</span>
              de
              <span class="font-semibold text-dark">{{ pagination.total }}</span>
              resultados
            </div>
            <nav class="flex items-center gap-2">
              <button
                @click="cambiarPagina(pagination.current_page - 1)"
                :disabled="pagination.current_page === 1"
                class="inline-flex items-center justify-center rounded-lg border border-gray-3 bg-white px-3 py-2 text-sm font-medium text-dark transition hover:bg-gray-1 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeftIcon class="h-5 w-5" />
              </button>
              <div class="flex gap-1">
                <button
                  v-for="page in getVisiblePages()"
                  :key="page"
                  @click="cambiarPagina(page)"
                  class="inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition"
                  :class="
                    page === pagination.current_page
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-3 bg-white text-dark hover:bg-gray-1'
                  "
                >
                  {{ page }}
                </button>
              </div>
              <button
                @click="cambiarPagina(pagination.current_page + 1)"
                :disabled="pagination.current_page === pagination.total_pages"
                class="inline-flex items-center justify-center rounded-lg border border-gray-3 bg-white px-3 py-2 text-sm font-medium text-dark transition hover:bg-gray-1 disabled:cursor-not-allowed disabled:opacity-50"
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

// Calcular el total de ofertas desde diferentes fuentes
const totalOfertas = computed(() => {
  // Intentar obtener el total de la paginación primero
  if (pagination.value?.total !== undefined && pagination.value?.total !== null) {
    return pagination.value.total;
  }
  
  // Si no hay paginación, usar el conteo de ofertas actuales
  // Nota: esto solo mostrará el total de la página actual si hay paginación
  // pero el backend no está devolviendo el total
  return ofertas.value.length;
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

    // Manejar diferentes estructuras de respuesta
    // La respuesta puede venir con o sin la propiedad 'success'
    if (response && (response.success !== false)) {
      // Obtener las ofertas de diferentes estructuras posibles
      ofertas.value = response.data?.data || response.data || [];
      
      // Intentar obtener la paginación de diferentes ubicaciones posibles
      pagination.value = 
        response.data?.pagination || 
        response.pagination || 
        response.data?.meta?.pagination ||
        response.meta?.pagination ||
        null;
      
      // Si no hay paginación pero hay ofertas, crear una paginación básica
      if (!pagination.value && ofertas.value.length > 0) {
        pagination.value = {
          total: ofertas.value.length,
          current_page: 1,
          total_pages: 1,
          from: 1,
          to: ofertas.value.length,
        };
      }
      
      // Debug: mostrar la estructura de la respuesta en consola (solo en desarrollo)
      if (import.meta.env.DEV) {
        console.log('Respuesta completa:', response);
        console.log('Paginación asignada:', pagination.value);
        console.log('Total de ofertas:', pagination.value?.total);
      }
    } else {
      error.value = response?.message || 'Error al cargar las ofertas';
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
