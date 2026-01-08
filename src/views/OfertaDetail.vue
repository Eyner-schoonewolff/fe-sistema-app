<template>
  <div class="container mx-auto px-4 py-12 lg:px-8">
    <!-- Header TailGrids Style -->
    <div class="mb-8">
      <div class="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div class="mb-2 flex items-center">
            <div class="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <DocumentTextIcon class="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 class="mb-2 text-3xl font-bold text-dark">Detalle de Oferta</h1>
              <p v-if="oferta" class="text-base text-body-color">
                Consecutivo: <span class="font-semibold text-primary">{{ oferta.consecutivo }}</span>
              </p>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <router-link
            to="/ofertas"
            class="btn-secondary"
          >
            <ArrowLeftIcon class="mr-2 h-5 w-5" />
            <span>Volver</span>
          </router-link>
          <router-link
            v-if="oferta"
            :to="`/ofertas/${oferta.id}/editar`"
            class="btn-primary"
          >
            <PencilIcon class="mr-2 h-5 w-5" />
            <span>Editar Oferta</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Loading State TailGrids Style -->
    <div v-if="isLoading" class="card p-12 text-center">
      <div class="inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      <p class="mt-4 text-base font-medium text-body-color">Cargando información de la oferta...</p>
    </div>

    <!-- Error State TailGrids Style -->
    <div v-else-if="error" class="card p-8">
      <div class="text-center">
        <div class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <ExclamationTriangleIcon class="h-8 w-8 text-red-600" />
        </div>
        <h3 class="mb-2 text-lg font-semibold text-dark">Error al cargar la oferta</h3>
        <p class="mb-4 text-red-600">{{ error }}</p>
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
      <!-- Tarjeta de resumen TailGrids Style -->
      <div class="card bg-primary/5">
        <div class="card-body">
          <div class="grid grid-cols-1 gap-6 md:grid-cols-4">
            <div class="flex items-center">
              <div class="mr-3 flex-shrink-0">
                <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <CurrencyDollarIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-body-color">Presupuesto</p>
                <p class="text-lg font-bold text-dark">{{ formatCurrency(oferta.presupuesto, oferta.moneda) }}</p>
              </div>
            </div>
            <div class="flex items-center">
              <div class="mr-3 flex-shrink-0">
                <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500">
                  <CheckCircleIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-body-color">Estado</p>
                <span
                  class="badge mt-1"
                  :class="getEstadoBadgeClass(oferta.estado)"
                >
                  {{ getEstadoText(oferta.estado) }}
                </span>
              </div>
            </div>
            <div class="flex items-center">
              <div class="mr-3 flex-shrink-0">
                <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500">
                  <CalendarIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-body-color">Fecha Inicio</p>
                <p class="text-sm font-semibold text-dark">{{ formatDate(oferta.fecha_inicio) }}</p>
              </div>
            </div>
            <div class="flex items-center">
              <div class="mr-3 flex-shrink-0">
                <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500">
                  <ClockIcon class="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-body-color">Fecha Cierre</p>
                <p class="text-sm font-semibold text-dark">{{ formatDate(oferta.fecha_cierre) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Información General TailGrids Style -->
      <div class="card">
        <div class="card-header">
          <h2 class="mb-1 flex items-center text-xl font-bold text-dark">
            <InformationCircleIcon class="mr-2 h-6 w-6 text-primary" />
            Información General
          </h2>
        </div>
        <div class="card-body">
          <dl class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Consecutivo</dt>
              <dd class="text-lg font-bold text-dark">{{ oferta.consecutivo }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Estado</dt>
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
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Objeto</dt>
              <dd class="text-base leading-relaxed text-dark">{{ oferta.objeto }}</dd>
            </div>
            <div class="md:col-span-2">
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Descripción</dt>
              <dd class="whitespace-pre-wrap text-base leading-relaxed text-body-color">{{ oferta.descripcion }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Moneda</dt>
              <dd class="text-base font-semibold text-dark">{{ oferta.moneda }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Presupuesto</dt>
              <dd class="text-lg font-bold text-dark">{{ formatCurrency(oferta.presupuesto, oferta.moneda) }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Actividad TailGrids Style -->
      <div v-if="oferta.actividad" class="card">
        <div class="card-header">
          <h2 class="mb-1 flex items-center text-xl font-bold text-dark">
            <TagIcon class="mr-2 h-6 w-6 text-primary" />
            Información de Actividad
          </h2>
        </div>
        <div class="card-body">
          <dl class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Código Producto</dt>
              <dd class="text-base font-semibold text-dark">{{ oferta.actividad.codigo_producto }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Producto</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.producto }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Código Clase</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.codigo_clase }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Clase</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.clase }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Código Familia</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.codigo_familia }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Familia</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.familia }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Código Segmento</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.codigo_segmento }}</dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Segmento</dt>
              <dd class="text-base text-dark">{{ oferta.actividad.segmento }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Cronograma TailGrids Style -->
      <div class="card">
        <div class="card-header">
          <h2 class="mb-1 flex items-center text-xl font-bold text-dark">
            <CalendarIcon class="mr-2 h-6 w-6 text-primary" />
            Cronograma
          </h2>
        </div>
        <div class="card-body">
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div class="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div class="mb-2 flex items-center">
                <CalendarIcon class="mr-2 h-5 w-5 text-primary" />
                <dt class="text-sm font-semibold text-primary">Fecha de Inicio</dt>
              </div>
              <dd class="text-base font-semibold text-dark">{{ formatDate(oferta.fecha_inicio) }}</dd>
              <dd class="mt-1 text-sm text-body-color">
                {{ oferta.hora_inicio }}
              </dd>
            </div>
            <div class="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <div class="mb-2 flex items-center">
                <CalendarIcon class="mr-2 h-5 w-5 text-orange-600" />
                <dt class="text-sm font-semibold text-orange-700">Fecha de Cierre</dt>
              </div>
              <dd class="text-base font-semibold text-orange-900">{{ formatDate(oferta.fecha_cierre) }}</dd>
              <dd class="mt-1 text-sm text-orange-700">
                {{ oferta.hora_cierre }}
              </dd>
            </div>
            <div class="rounded-lg border border-gray-3 bg-gray-1 p-4 md:col-span-2">
              <div class="mb-2 flex items-center">
                <InformationCircleIcon class="mr-2 h-5 w-5 text-body-color" />
                <dt class="text-sm font-semibold text-dark">Fecha y Hora Completa de Inicio</dt>
              </div>
              <dd class="text-base text-dark">{{ formatDateTime(oferta.fecha_inicio, oferta.hora_inicio) }}</dd>
            </div>
            <div class="rounded-lg border border-gray-3 bg-gray-1 p-4 md:col-span-2">
              <div class="mb-2 flex items-center">
                <InformationCircleIcon class="mr-2 h-5 w-5 text-body-color" />
                <dt class="text-sm font-semibold text-dark">Fecha y Hora Completa de Cierre</dt>
              </div>
              <dd class="text-base text-dark">{{ formatDateTime(oferta.fecha_cierre, oferta.hora_cierre) }}</dd>
            </div>
          </div>
        </div>
      </div>

      <!-- Documentos TailGrids Style -->
      <div class="card">
        <div class="card-header">
          <div class="flex items-center justify-between">
            <h2 class="mb-1 flex items-center text-xl font-bold text-dark">
              <DocumentIcon class="mr-2 h-6 w-6 text-primary" />
              Documentos Adjuntos
            </h2>
            <span class="badge badge-info">{{ documentos.length }} documento(s)</span>
          </div>
        </div>
        <div class="card-body">
          <div v-if="documentos.length === 0" class="py-12 text-center">
            <div class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-2">
              <DocumentIcon class="h-8 w-8 text-gray-5" />
            </div>
            <p class="font-medium text-body-color">No hay documentos cargados</p>
          </div>
          <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div
              v-for="documento in documentos"
              :key="documento.id"
              class="rounded-lg border-2 border-gray-3 p-4 transition-all hover:border-primary hover:shadow-md"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <div class="mb-2 flex items-center">
                    <div class="mr-3 flex-shrink-0">
                      <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <DocumentIcon class="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div class="min-w-0 flex-1">
                      <h3 class="truncate text-base font-semibold text-dark">{{ documento.titulo }}</h3>
                      <p v-if="documento.descripcion" class="mt-1 line-clamp-2 text-sm text-body-color">
                        {{ documento.descripcion }}
                      </p>
                    </div>
                  </div>
                  <div class="mt-3 flex items-center text-xs text-body-color">
                    <span class="flex items-center">
                      <CalendarIcon class="mr-1 h-4 w-4" />
                      <span>{{ formatDate(documento.creado_en) }}</span>
                    </span>
                  </div>
                </div>
                <a
                  :href="getDocumentUrl(documento.archivo)"
                  target="_blank"
                  class="btn-primary ml-4 flex flex-shrink-0 items-center px-4 py-2 text-sm"
                >
                  <ArrowDownTrayIcon class="mr-2 h-4 w-4" />
                  <span>Descargar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Información de Auditoría TailGrids Style -->
      <div class="card">
        <div class="card-header">
          <h2 class="mb-1 flex items-center text-xl font-bold text-dark">
            <ClockIcon class="mr-2 h-6 w-6 text-primary" />
            Información de Auditoría
          </h2>
        </div>
        <div class="card-body">
          <dl class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Creado en</dt>
              <dd class="flex items-center text-base text-dark">
                <CalendarIcon class="mr-2 h-5 w-5 text-gray-5" />
                <span>{{ formatDate(oferta.creado_en) }}</span>
              </dd>
            </div>
            <div>
              <dt class="mb-2 text-sm font-semibold uppercase tracking-wide text-body-color">Actualizado en</dt>
              <dd class="flex items-center text-base text-dark">
                <CalendarIcon class="mr-2 h-5 w-5 text-gray-5" />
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
