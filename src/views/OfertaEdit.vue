<template>
  <div class="container mx-auto px-4 py-12 lg:px-8">
    <!-- Header TailGrids Style -->
    <div class="mb-8">
      <div class="mb-6 flex items-center">
        <div class="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500">
          <PencilIcon class="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 class="mb-2 text-3xl font-bold text-dark">Editar Oferta</h1>
          <p v-if="oferta" class="text-base text-body-color">
            Consecutivo: <span class="font-semibold text-primary">{{ oferta.consecutivo }}</span>
          </p>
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
    <div v-else>
      <!-- Mensaje de error al enviar TailGrids Style -->
      <div v-if="errorSubmit" class="mb-6 rounded-lg border-l-4 border-red-500 bg-red-50 p-4">
        <div class="flex items-center">
          <ExclamationTriangleIcon class="mr-2 h-5 w-5 flex-shrink-0 text-red-600" />
          <p class="font-medium text-red-800">{{ errorSubmit }}</p>
        </div>
      </div>

      <!-- Formulario -->
      <OfertaForm :initial-data="oferta" :is-edit-mode="true" @submit="handleSubmit" />

      <!-- Sección de documentos TailGrids Style -->
      <div class="card mt-6">
        <div class="card-header">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="mb-1 flex items-center text-xl font-bold text-dark">
                <DocumentIcon class="mr-2 h-6 w-6 text-primary" />
                Documentos Adjuntos
              </h2>
              <p class="text-sm text-body-color">Gestiona los documentos asociados a esta oferta</p>
            </div>
            <button
              @click="showDocumentModal = true"
              class="btn-primary"
            >
              <PlusIcon class="mr-2 h-5 w-5" />
              <span>Agregar Documento</span>
            </button>
          </div>
        </div>
        <div class="card-body">
          <div v-if="documentos.length === 0" class="py-12 text-center">
            <div class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-2">
              <DocumentIcon class="h-8 w-8 text-gray-5" />
            </div>
            <p class="mb-2 font-medium text-body-color">No hay documentos cargados</p>
            <p class="mb-4 text-sm text-body-color">La oferta debe tener al menos un documento para poder editarse</p>
            <button
              @click="showDocumentModal = true"
              class="btn-primary inline-flex items-center"
            >
              <PlusIcon class="mr-2 h-5 w-5" />
              <span>Agregar Primer Documento</span>
            </button>
          </div>

          <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div
              v-for="documento in documentos"
              :key="documento.id"
              class="rounded-lg border-2 border-gray-3 p-4 transition-all hover:border-primary hover:shadow-md"
            >
              <div class="flex items-start justify-between">
                <div class="min-w-0 flex-1">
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
                <div class="ml-4 flex flex-shrink-0 gap-2">
                  <a
                    :href="getDocumentUrl(documento.archivo)"
                    target="_blank"
                    class="inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/10"
                    title="Ver documento"
                  >
                    <EyeIcon class="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de documentos -->
    <DocumentModal
      :is-open="showDocumentModal"
      @close="showDocumentModal = false"
      @submit="handleDocumentSubmit"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  PencilIcon,
  PlusIcon,
  DocumentIcon,
  EyeIcon,
  ExclamationTriangleIcon,
  CalendarIcon,
} from '@heroicons/vue/24/outline';
import OfertaForm from '@/components/OfertaForm.vue';
import DocumentModal from '@/components/DocumentModal.vue';
import { ofertaService } from '@/services/ofertaService';
import { API_BASE_URL } from '@/config/api';
import { formatDate } from '@/utils/formatters';
import { validateDocumentosEnEdicion } from '@/utils/validators';

const route = useRoute();
const router = useRouter();

const oferta = ref(null);
const documentos = ref([]);
const isLoading = ref(true);
const error = ref(null);
const errorSubmit = ref(null);
const showDocumentModal = ref(false);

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
 * Maneja la actualización de la oferta
 */
async function handleSubmit(formData) {
  errorSubmit.value = null;

  // Validar que tenga al menos un documento en edición
  const errorDocumentos = validateDocumentosEnEdicion(documentos.value);
  if (errorDocumentos) {
    errorSubmit.value = errorDocumentos;
    return;
  }

  try {
    const response = await ofertaService.actualizar(route.params.id, formData);

    if (response.success) {
      alert('Oferta actualizada exitosamente');
      router.push(`/ofertas/${route.params.id}`);
    } else {
      // Manejar errores de validación del backend
      if (response.errors) {
        errorSubmit.value = 'Por favor, corrige los siguientes errores: ' + Object.values(response.errors).flat().join(', ');
      } else {
        errorSubmit.value = response.message || 'Error al actualizar la oferta';
      }
    }
  } catch (err) {
    errorSubmit.value = err.message || 'Error al actualizar la oferta';
    console.error('Error al actualizar oferta:', err);
  }
}

/**
 * Maneja la subida de documentos
 */
async function handleDocumentSubmit(documentData) {
  try {
    const response = await ofertaService.subirDocumento(
      route.params.id,
      documentData.archivo,
      documentData.titulo,
      documentData.descripcion
    );

    if (response.success) {
      documentos.value.push(response.data);
      showDocumentModal.value = false;
      alert('Documento agregado exitosamente');
    } else {
      alert('Error al subir el documento: ' + (response.message || 'Error desconocido'));
    }
  } catch (err) {
    console.error('Error al subir documento:', err);
    alert('Error al subir el documento: ' + (err.message || 'Error desconocido'));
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
