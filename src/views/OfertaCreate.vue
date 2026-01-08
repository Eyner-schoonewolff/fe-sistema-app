<template>
  <div class="container mx-auto px-4 lg:px-8 py-8">
    <!-- Header mejorado -->
    <div class="mb-8">
      <div class="flex items-center space-x-3 mb-4">
        <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-xl shadow-lg">
          <PlusCircleIcon class="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Crear Nueva Oferta</h1>
          <p class="text-gray-600 mt-1">Complete el formulario para crear una nueva oferta</p>
        </div>
      </div>
    </div>

    <!-- Mensaje de error -->
    <div v-if="error" class="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
      <div class="flex items-center space-x-2">
        <ExclamationTriangleIcon class="h-5 w-5 text-red-600 flex-shrink-0" />
        <p class="text-red-800 font-medium">{{ error }}</p>
      </div>
    </div>

    <!-- Formulario -->
    <OfertaForm @submit="handleSubmit" />

    <!-- Modal de documentos -->
    <DocumentModal
      v-if="ofertaCreada"
      :is-open="showDocumentModal"
      @close="handleCloseModal"
      @submit="handleDocumentSubmit"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { PlusCircleIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline';
import OfertaForm from '@/components/OfertaForm.vue';
import DocumentModal from '@/components/DocumentModal.vue';
import { ofertaService } from '@/services/ofertaService';

const router = useRouter();
const error = ref(null);
const ofertaCreada = ref(null);
const showDocumentModal = ref(false);

/**
 * Maneja la creación de la oferta
 */
async function handleSubmit(formData) {
  error.value = null;

  try {
    const response = await ofertaService.crear(formData);

    if (response.success) {
      ofertaCreada.value = response.data;
      // Preguntar si desea agregar documentos
      if (confirm('¿Desea agregar documentos a esta oferta ahora?')) {
        showDocumentModal.value = true;
      } else {
        router.push('/ofertas');
      }
    } else {
      // Manejar errores de validación del backend
      if (response.errors) {
        error.value = 'Por favor, corrige los siguientes errores: ' + Object.values(response.errors).flat().join(', ');
      } else {
        error.value = response.message || 'Error al crear la oferta';
      }
    }
  } catch (err) {
    error.value = err.message || 'Error al crear la oferta';
    console.error('Error al crear oferta:', err);
  }
}

/**
 * Maneja la subida de documentos
 */
async function handleDocumentSubmit(documentData) {
  if (!ofertaCreada.value) return;

  try {
    await ofertaService.subirDocumento(
      ofertaCreada.value.id,
      documentData.archivo,
      documentData.titulo,
      documentData.descripcion
    );

    showDocumentModal.value = false;
    alert('Documento agregado exitosamente');
    router.push(`/ofertas/${ofertaCreada.value.id}`);
  } catch (err) {
    console.error('Error al subir documento:', err);
    alert('Error al subir el documento: ' + (err.message || 'Error desconocido'));
  }
}

/**
 * Maneja el cierre del modal
 */
function handleCloseModal() {
  showDocumentModal.value = false;
  if (ofertaCreada.value) {
    router.push('/ofertas');
  }
}
</script>
