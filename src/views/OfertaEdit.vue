<template>
  <div class="container mx-auto px-4 lg:px-8 py-8">
    <!-- Header mejorado -->
    <div class="mb-8">
      <div class="flex items-center space-x-3 mb-4">
        <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl shadow-lg">
          <PencilIcon class="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Editar Oferta</h1>
          <p v-if="oferta" class="text-gray-600 mt-1">
            Consecutivo: <span class="font-semibold text-blue-600">{{ oferta.consecutivo }}</span>
          </p>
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
    <div v-else>
      <!-- Mensaje de error al enviar -->
      <div v-if="errorSubmit" class="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
        <div class="flex items-center space-x-2">
          <ExclamationTriangleIcon class="h-5 w-5 text-red-600 flex-shrink-0" />
          <p class="text-red-800 font-medium">{{ errorSubmit }}</p>
        </div>
      </div>

      <!-- Formulario -->
      <OfertaForm :initial-data="oferta" :is-edit-mode="true" @submit="handleSubmit" />

      <!-- Sección de documentos mejorada -->
      <div class="card mt-6">
        <div class="card-header">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
                <DocumentIcon class="h-6 w-6 text-blue-600" />
                <span>Documentos Adjuntos</span>
              </h2>
              <p class="text-sm text-gray-600 mt-1">Gestiona los documentos asociados a esta oferta</p>
            </div>
            <button
              @click="showDocumentModal = true"
              class="btn-primary flex items-center space-x-2"
            >
              <PlusIcon class="h-5 w-5" />
              <span>Agregar Documento</span>
            </button>
          </div>
        </div>
        <div class="card-body">
          <div v-if="documentos.length === 0" class="text-center py-12">
            <div class="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <DocumentIcon class="h-8 w-8 text-gray-400" />
            </div>
            <p class="text-gray-600 font-medium mb-2">No hay documentos cargados</p>
            <p class="text-sm text-gray-500 mb-4">La oferta debe tener al menos un documento para poder editarse</p>
            <button
              @click="showDocumentModal = true"
              class="btn-primary inline-flex items-center space-x-2"
            >
              <PlusIcon class="h-5 w-5" />
              <span>Agregar Primer Documento</span>
            </button>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="documento in documentos"
              :key="documento.id"
              class="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-200"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1 min-w-0">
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
                <div class="ml-4 flex-shrink-0 flex space-x-2">
                  <a
                    :href="getDocumentUrl(documento.archivo)"
                    target="_blank"
                    class="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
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
