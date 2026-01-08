<template>
  <div class="container mx-auto px-4 lg:px-8 py-8">
    <!-- Header mejorado -->
    <div class="mb-8">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <div class="flex items-center space-x-3 mb-2">
            <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg">
              <DocumentTextIcon class="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 class="text-3xl font-bold text-gray-900">Detalle de Oferta</h1>
              <p v-if="oferta" class="text-sm text-gray-600 mt-1">
                Consecutivo: <span class="font-semibold text-blue-600">{{ oferta.consecutivo }}</span>
              </p>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <router-link
            to="/ofertas"
            class="btn-secondary flex items-center space-x-2"
          >
            <ArrowLeftIcon class="h-5 w-5" />
            <span>Volver</span>
          </router-link>
          <router-link
            v-if="oferta"
            :to="`/ofertas/${oferta.id}/editar`"
            class="btn-primary flex items-center space-x-2"
          >
            <PencilIcon class="h-5 w-5" />
            <span>Editar Oferta</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="card p-12 text-center">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      <p class="mt-4 text-gray-600 font-medium">Cargando información de la oferta...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="card p-8">
      <div class="text-center">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
          <ExclamationTriangleIcon class="h-8 w-8 text-red-600" />
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Error al cargar la oferta</h3>
        <p class="text-red-600 mb-4">{{ error }}</p>
        <button
          @click="$router.push('/ofertas')"
          class="btn-primary"
        >
          Volver a la lista
        </button>
      </div>
    </div>

    <!-- Contenido principal -->
    <div v-else-if="oferta" class="space-y-6">
      <!-- Tarjeta de resumen -->
      <div class="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <div class="card-body">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="flex items-center space-x-3">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg">
                  <CurrencyDollarIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-blue-600">Presupuesto</p>
                <p class="text-lg font-bold text-blue-900">{{ formatCurrency(oferta.presupuesto, oferta.moneda) }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center w-12 h-12 bg-green-600 rounded-lg">
                  <CheckCircleIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-green-600">Estado</p>
                <span
                  class="badge mt-1"
                  :class="getEstadoBadgeClass(oferta.estado)"
                >
                  {{ getEstadoText(oferta.estado) }}
                </span>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center w-12 h-12 bg-purple-600 rounded-lg">
                  <CalendarIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-purple-600">Fecha Inicio</p>
                <p class="text-sm font-semibold text-purple-900">{{ formatDate(oferta.fecha_inicio) }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center w-12 h-12 bg-orange-600 rounded-lg">
                  <ClockIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-orange-600">Fecha Cierre</p>
                <p class="text-sm font-semibold text-orange-900">{{ formatDate(oferta.fecha_cierre) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Información General -->
      <div class="card">
        <div class="card-header">
          <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <InformationCircleIcon class="h-6 w-6 text-blue-600" />
            <span>Información General</span>
          </h2>
        </div>
        <div class="card-body">
          <dl class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Consecutivo</dt>
              <dd class="text-lg font-bold text-gray-900">{{ oferta.consecutivo }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Estado</dt>
              <dd class="mt-1">
                <span
                  class="badge"
                  :class="getEstadoBadgeClass(oferta.estado)"
                >
                  {{ getEstadoText(oferta.estado) }}
                </span>
              </dd>
            </div>
            <div class="md:col-span-2">
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Objeto</dt>
              <dd class="text-base text-gray-900 leading-relaxed">{{ oferta.objeto }}</dd>
            </div>
            <div class="md:col-span-2">
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Descripción</dt>
              <dd class="text-base text-gray-700 leading-relaxed whitespace-pre-wrap">{{ oferta.descripcion }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Moneda</dt>
              <dd class="text-base font-semibold text-gray-900">{{ oferta.moneda }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Presupuesto</dt>
              <dd class="text-lg font-bold text-gray-900">{{ formatCurrency(oferta.presupuesto, oferta.moneda) }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Actividad -->
      <div v-if="oferta.actividad" class="card">
        <div class="card-header">
          <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <TagIcon class="h-6 w-6 text-blue-600" />
            <span>Información de Actividad</span>
          </h2>
        </div>
        <div class="card-body">
          <dl class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Código Producto</dt>
              <dd class="text-base font-semibold text-gray-900">{{ oferta.actividad.codigo_producto }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Producto</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.producto }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Código Clase</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.codigo_clase }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Clase</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.clase }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Código Familia</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.codigo_familia }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Familia</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.familia }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Código Segmento</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.codigo_segmento }}</dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Segmento</dt>
              <dd class="text-base text-gray-900">{{ oferta.actividad.segmento }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Cronograma -->
      <div class="card">
        <div class="card-header">
          <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <CalendarIcon class="h-6 w-6 text-blue-600" />
            <span>Cronograma</span>
          </h2>
        </div>
        <div class="card-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div class="flex items-center space-x-3 mb-2">
                <CalendarIcon class="h-5 w-5 text-blue-600" />
                <dt class="text-sm font-semibold text-blue-700">Fecha de Inicio</dt>
              </div>
              <dd class="text-base font-semibold text-blue-900">{{ formatDate(oferta.fecha_inicio) }}</dd>
              <dd class="text-sm text-blue-700 mt-1">
                <ClockIcon class="h-4 w-4 inline mr-1" />
                {{ oferta.hora_inicio }}
              </dd>
            </div>
            <div class="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div class="flex items-center space-x-3 mb-2">
                <CalendarIcon class="h-5 w-5 text-orange-600" />
                <dt class="text-sm font-semibold text-orange-700">Fecha de Cierre</dt>
              </div>
              <dd class="text-base font-semibold text-orange-900">{{ formatDate(oferta.fecha_cierre) }}</dd>
              <dd class="text-sm text-orange-700 mt-1">
                <ClockIcon class="h-4 w-4 inline mr-1" />
                {{ oferta.hora_cierre }}
              </dd>
            </div>
            <div class="md:col-span-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div class="flex items-center space-x-2 mb-2">
                <InformationCircleIcon class="h-5 w-5 text-gray-600" />
                <dt class="text-sm font-semibold text-gray-700">Fecha y Hora Completa de Inicio</dt>
              </div>
              <dd class="text-base text-gray-900">{{ formatDateTime(oferta.fecha_inicio, oferta.hora_inicio) }}</dd>
            </div>
            <div class="md:col-span-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div class="flex items-center space-x-2 mb-2">
                <InformationCircleIcon class="h-5 w-5 text-gray-600" />
                <dt class="text-sm font-semibold text-gray-700">Fecha y Hora Completa de Cierre</dt>
              </div>
              <dd class="text-base text-gray-900">{{ formatDateTime(oferta.fecha_cierre, oferta.hora_cierre) }}</dd>
            </div>
          </div>
        </div>
      </div>

      <!-- Documentos -->
      <div class="card">
        <div class="card-header">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
              <DocumentIcon class="h-6 w-6 text-blue-600" />
              <span>Documentos Adjuntos</span>
            </h2>
            <span class="badge badge-info">{{ documentos.length }} documento(s)</span>
          </div>
        </div>
        <div class="card-body">
          <div v-if="documentos.length === 0" class="text-center py-12">
            <div class="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <DocumentIcon class="h-8 w-8 text-gray-400" />
            </div>
            <p class="text-gray-600 font-medium">No hay documentos cargados</p>
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="documento in documentos"
              :key="documento.id"
              class="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-200"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <div class="flex items-center space-x-3 mb-2">
                    <div class="flex-shrink-0">
                      <div class="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                        <DocumentIcon class="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div class="flex-1 min-w-0">
                      <h3 class="text-base font-semibold text-gray-900 truncate">{{ documento.titulo }}</h3>
                      <p v-if="documento.descripcion" class="text-sm text-gray-600 mt-1 line-clamp-2">
                        {{ documento.descripcion }}
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                    <span class="flex items-center space-x-1">
                      <CalendarIcon class="h-4 w-4" />
                      <span>{{ formatDate(documento.creado_en) }}</span>
                    </span>
                  </div>
                </div>
                <a
                  :href="getDocumentUrl(documento.archivo)"
                  target="_blank"
                  class="ml-4 flex-shrink-0 btn-primary text-sm py-2 px-4 flex items-center space-x-2"
                >
                  <ArrowDownTrayIcon class="h-4 w-4" />
                  <span>Descargar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Información de Auditoría -->
      <div class="card">
        <div class="card-header">
          <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <ClockIcon class="h-6 w-6 text-blue-600" />
            <span>Información de Auditoría</span>
          </h2>
        </div>
        <div class="card-body">
          <dl class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Creado en</dt>
              <dd class="text-base text-gray-900 flex items-center space-x-2">
                <CalendarIcon class="h-5 w-5 text-gray-400" />
                <span>{{ formatDate(oferta.creado_en) }}</span>
              </dd>
            </div>
            <div>
              <dt class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Actualizado en</dt>
              <dd class="text-base text-gray-900 flex items-center space-x-2">
                <CalendarIcon class="h-5 w-5 text-gray-400" />
                <span>{{ formatDate(oferta.actualizado_en) }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import {
  PencilIcon,
  ArrowLeftIcon,
  ArrowDownTrayIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  DocumentIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
  InformationCircleIcon,
  TagIcon,
} from '@heroicons/vue/24/outline';
import { ofertaService } from '@/services/ofertaService';
import { API_BASE_URL } from '@/config/api';
import { formatCurrency, formatDate, formatDateTime, getEstadoText, getEstadoBadgeClasses } from '@/utils/formatters';

const route = useRoute();

const oferta = ref(null);
const documentos = ref([]);
const isLoading = ref(true);
const error = ref(null);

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
 * Carga los datos de la oferta
 */
async function cargarOferta() {
  isLoading.value = true;
  error.value = null;

  try {
    const response = await ofertaService.obtenerPorId(route.params.id);

    if (response.success) {
      oferta.value = response.data;
      documentos.value = response.data.documentos || [];
    } else {
      error.value = response.message || 'Error al cargar la oferta';
    }
  } catch (err) {
    error.value = err.message || 'Error al cargar la oferta';
    console.error('Error al cargar oferta:', err);
  } finally {
    isLoading.value = false;
  }
}

/**
 * Obtiene la URL completa del documento
 */
function getDocumentUrl(archivoPath) {
  if (!archivoPath) return '#';
  // Si ya es una URL completa, retornarla
  if (archivoPath.startsWith('http')) {
    return archivoPath;
  }
  // Construir la URL completa
  return `${API_BASE_URL}${archivoPath}`;
}

onMounted(() => {
  cargarOferta();
});
</script>
