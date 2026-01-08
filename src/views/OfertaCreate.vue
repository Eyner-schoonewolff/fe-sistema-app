<template>
  <div class="container mx-auto px-4 py-12 lg:px-8">
    <!-- Header TailGrids Style -->
    <div class="mb-8">
      <div class="mb-6 flex items-center">
        <div class="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
          <PlusCircleIcon class="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 class="mb-2 text-3xl font-bold text-dark">Crear Nueva Oferta</h1>
          <p class="text-base text-body-color">Complete el formulario para crear una nueva oferta</p>
        </div>
      </div>
    </div>

    <!-- Mensaje de error TailGrids Style -->
    <div v-if="error" class="mb-6 rounded-lg border-l-4 border-red-500 bg-red-50 p-4">
      <div class="flex items-center">
        <ExclamationTriangleIcon class="mr-2 h-5 w-5 flex-shrink-0 text-red-600" />
        <p class="font-medium text-red-800">{{ error }}</p>
      </div>
    </div>

    <!-- Formulario -->
    <OfertaForm ref="ofertaFormRef" @submit="handleSubmit" />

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
const ofertaFormRef = ref(null);

/**
 * Maneja la creación de la oferta
 */
async function handleSubmit(formData) {
  error.value = null;

  try {
    const response = await ofertaService.crear(formData);

    if (response.success) {
      // Resetear el estado de envío antes de continuar
      if (ofertaFormRef.value && ofertaFormRef.value.resetSubmittingState) {
        ofertaFormRef.value.resetSubmittingState();
      }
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
      // Resetear el estado de envío cuando hay un error para permitir reintentar
      if (ofertaFormRef.value && ofertaFormRef.value.resetSubmittingState) {
        ofertaFormRef.value.resetSubmittingState();
      }
    }
  } catch (err) {
    error.value = err.message || 'Error al crear la oferta';
    console.error('Error al crear oferta:', err);
    // Resetear el estado de envío cuando hay un error para permitir reintentar
    if (ofertaFormRef.value && ofertaFormRef.value.resetSubmittingState) {
      ofertaFormRef.value.resetSubmittingState();
    }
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
