<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Ofertas</h1>
      <div class="flex space-x-3">
        <button
          @click="exportarExcel"
          :disabled="isExporting"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          <span v-if="isExporting">Exportando...</span>
          <span v-else class="flex items-center">
            <ArrowDownTrayIcon class="h-5 w-5 mr-2" />
            Exportar Excel
          </span>
        </button>
        <router-link
          to="/ofertas/crear"
          class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <PlusIcon class="h-5 w-5 inline mr-2" />
          Nueva Oferta
        </router-link>
      </div>
    </div>

    <!-- Filtros -->
    <div class="bg-white rounded-lg shadow p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Filtro por estado -->
        <div>
          <label for="filtro-estado" class="block text-sm font-medium text-gray-700 mb-1">
            Estado
          </label>
          <select
            id="filtro-estado"
            v-model="filtros.estado"
            @change="aplicarFiltros"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos</option>
            <option value="BORRADOR">Borrador</option>
            <option value="ACTIVA">Activa</option>
            <option value="CERRADA">Cerrada</option>
            <option value="CANCELADA">Cancelada</option>
          </select>
        </div>

        <!-- Filtro por fecha de inicio -->
        <div>
          <label for="filtro-fecha" class="block text-sm font-medium text-gray-700 mb-1">
            Fecha de Inicio
          </label>
          <input
            id="filtro-fecha"
            v-model="filtros.fecha_inicio"
            type="date"
            @change="aplicarFiltros"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Botón limpiar filtros -->
        <div class="flex items-end">
          <button
            @click="limpiarFiltros"
            class="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Limpiar Filtros
          </button>
        </div>
      </div>
    </div>

    <!-- Tabla de ofertas -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div v-if="isLoading" class="p-8 text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p class="mt-2 text-gray-600">Cargando ofertas...</p>
      </div>

      <div v-else-if="error" class="p-8 text-center">
        <ExclamationTriangleIcon class="h-12 w-12 text-red-500 mx-auto mb-4" />
        <p class="text-red-600">{{ error }}</p>
        <button
          @click="cargarOfertas"
          class="mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Reintentar
        </button>
      </div>

      <div v-else-if="ofertas.length === 0" class="p-8 text-center">
        <DocumentIcon class="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p class="text-gray-600">No se encontraron ofertas</p>
      </div>

      <table v-else class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Consecutivo
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Objeto
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Presupuesto
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Estado
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fecha Inicio
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fecha Cierre
            </th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="oferta in ofertas" :key="oferta.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ oferta.consecutivo }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="max-w-xs truncate" :title="oferta.objeto">
                {{ oferta.objeto }}
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatCurrency(oferta.presupuesto, oferta.moneda) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="getEstadoBadgeClasses(oferta.estado)"
              >
                {{ getEstadoText(oferta.estado) }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ formatDate(oferta.fecha_inicio) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ formatDate(oferta.fecha_cierre) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <div class="flex justify-end space-x-2">
                <router-link
                  :to="`/ofertas/${oferta.id}`"
                  class="text-blue-600 hover:text-blue-900"
                  title="Ver detalle"
                >
                  <EyeIcon class="h-5 w-5" />
                </router-link>
                <router-link
                  :to="`/ofertas/${oferta.id}/editar`"
                  class="text-yellow-600 hover:text-yellow-900"
                  title="Editar"
                >
                  <PencilIcon class="h-5 w-5" />
                </router-link>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Paginación -->
      <div v-if="pagination && pagination.total_pages > 1" class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
        <div class="flex-1 flex justify-between sm:hidden">
          <button
            @click="cambiarPagina(pagination.current_page - 1)"
            :disabled="pagination.current_page === 1"
            class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            Anterior
          </button>
          <button
            @click="cambiarPagina(pagination.current_page + 1)"
            :disabled="pagination.current_page === pagination.total_pages"
            class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
        <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p class="text-sm text-gray-700">
              Mostrando
              <span class="font-medium">{{ pagination.from }}</span>
              a
              <span class="font-medium">{{ pagination.to }}</span>
              de
              <span class="font-medium">{{ pagination.total }}</span>
              resultados
            </p>
          </div>
          <div>
            <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
              <button
                @click="cambiarPagina(pagination.current_page - 1)"
                :disabled="pagination.current_page === 1"
                class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeftIcon class="h-5 w-5" />
              </button>
              <span
                v-for="page in pagination.total_pages"
                :key="page"
                @click="cambiarPagina(page)"
                class="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium cursor-pointer"
                :class="
                  page === pagination.current_page
                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                "
              >
                {{ page }}
              </span>
              <button
                @click="cambiarPagina(pagination.current_page + 1)"
                :disabled="pagination.current_page === pagination.total_pages"
                class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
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
import { ref, reactive, onMounted } from 'vue';
import {
  PlusIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  PencilIcon,
  ExclamationTriangleIcon,
  DocumentIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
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
  if (page >= 1 && page <= pagination.value?.total_pages) {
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
