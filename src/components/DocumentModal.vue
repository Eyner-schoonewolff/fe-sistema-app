<template>
  <Transition name="modal">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
      @click.self="close"
    >
      <!-- Overlay con backdrop blur -->
      <div class="fixed inset-0 bg-gray-900 bg-opacity-75 backdrop-blur-sm transition-opacity" @click="close"></div>

      <!-- Modal -->
      <div class="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <Transition name="modal-content">
          <div
            v-if="isOpen"
            class="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg"
          >
            <!-- Header del modal -->
            <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 sm:px-8">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div class="flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg backdrop-blur-sm">
                    <DocumentIcon class="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-white" id="modal-title">
                      {{ isEditing ? 'Editar Documento' : 'Agregar Documento' }}
                    </h3>
                    <p class="text-sm text-blue-100 mt-0.5">
                      {{ isEditing ? 'Modifica la información del documento' : 'Sube un nuevo documento a la oferta' }}
                    </p>
                  </div>
                </div>
                <button
                  @click="close"
                  class="text-white/80 hover:text-white hover:bg-white/20 rounded-lg p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  <XMarkIcon class="h-6 w-6" />
                </button>
              </div>
            </div>

            <!-- Contenido del modal -->
            <form @submit.prevent="handleSubmit" class="bg-white px-6 py-6 sm:px-8">
              <!-- Título -->
              <div class="mb-6">
                <label for="titulo" class="block text-sm font-semibold text-gray-700 mb-2">
                  Título del Documento <span class="text-red-500">*</span>
                </label>
                <input
                  id="titulo"
                  v-model="formData.titulo"
                  type="text"
                  class="input-field"
                  :class="{ 'input-field-error': errors.titulo }"
                  placeholder="Ej: Documento técnico, Especificaciones, etc."
                  maxlength="200"
                />
                <div class="mt-2 flex items-center justify-between">
                  <p v-if="errors.titulo" class="text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationCircleIcon class="h-4 w-4" />
                    <span>{{ errors.titulo }}</span>
                  </p>
                  <p class="text-xs text-gray-500 ml-auto">
                    {{ formData.titulo.length }}/200 caracteres
                  </p>
                </div>
              </div>

              <!-- Descripción -->
              <div class="mb-6">
                <label for="descripcion" class="block text-sm font-semibold text-gray-700 mb-2">
                  Descripción
                </label>
                <textarea
                  id="descripcion"
                  v-model="formData.descripcion"
                  rows="4"
                  class="input-field resize-none"
                  :class="{ 'input-field-error': errors.descripcion }"
                  placeholder="Proporcione una descripción detallada del documento..."
                  maxlength="500"
                ></textarea>
                <div class="mt-2 flex items-center justify-between">
                  <p v-if="errors.descripcion" class="text-sm text-red-600 flex items-center space-x-1">
                    <ExclamationCircleIcon class="h-4 w-4" />
                    <span>{{ errors.descripcion }}</span>
                  </p>
                  <p class="text-xs text-gray-500 ml-auto">
                    {{ formData.descripcion.length }}/500 caracteres
                  </p>
                </div>
              </div>

              <!-- Archivo -->
              <div class="mb-6">
                <label for="archivo" class="block text-sm font-semibold text-gray-700 mb-2">
                  Archivo <span class="text-red-500">*</span>
                </label>
                <div
                  class="relative border-2 border-dashed rounded-xl p-6 transition-colors"
                  :class="
                    errors.archivo
                      ? 'border-red-300 bg-red-50'
                      : formData.archivo
                      ? 'border-green-300 bg-green-50'
                      : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
                  "
                >
                  <input
                    id="archivo"
                    type="file"
                    ref="fileInput"
                    @change="handleFileChange"
                    accept=".pdf,.zip"
                    class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div class="text-center">
                    <div
                      class="mx-auto flex items-center justify-center h-12 w-12 rounded-full mb-4"
                      :class="
                        errors.archivo
                          ? 'bg-red-100'
                          : formData.archivo
                          ? 'bg-green-100'
                          : 'bg-blue-100'
                      "
                    >
                      <DocumentArrowUpIcon
                        class="h-6 w-6"
                        :class="
                          errors.archivo
                            ? 'text-red-600'
                            : formData.archivo
                            ? 'text-green-600'
                            : 'text-blue-600'
                        "
                      />
                    </div>
                    <p class="text-sm font-medium text-gray-700 mb-1">
                      <span v-if="formData.archivo" class="text-green-700">
                        {{ formData.archivo.name }}
                      </span>
                      <span v-else>Haz clic para seleccionar un archivo</span>
                    </p>
                    <p class="text-xs text-gray-500">Solo archivos PDF o ZIP (máx. 10MB)</p>
                  </div>
                </div>
                <p v-if="errors.archivo" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
                  <ExclamationCircleIcon class="h-4 w-4" />
                  <span>{{ errors.archivo }}</span>
                </p>
              </div>

              <!-- Botones -->
              <div class="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  @click="close"
                  class="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="btn-primary"
                >
                  <span v-if="isSubmitting" class="flex items-center justify-center space-x-2">
                    <div class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Guardando...</span>
                  </span>
                  <span v-else class="flex items-center justify-center space-x-2">
                    <CheckIcon class="h-5 w-5" />
                    <span>{{ isEditing ? 'Actualizar' : 'Guardar Documento' }}</span>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import {
  XMarkIcon,
  DocumentIcon,
  DocumentArrowUpIcon,
  ExclamationCircleIcon,
  CheckIcon,
} from '@heroicons/vue/24/outline';
import { validateRequired, validateMaxLength, validateFileType } from '@/utils/validators';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  documento: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(['close', 'submit']);

const fileInput = ref(null);
const isSubmitting = ref(false);
const isEditing = ref(false);

const formData = reactive({
  titulo: '',
  descripcion: '',
  archivo: null,
});

const errors = reactive({
  titulo: null,
  descripcion: null,
  archivo: null,
});

// Observar cambios en el documento para modo edición
watch(
  () => props.documento,
  (newDoc) => {
    if (newDoc) {
      isEditing.value = true;
      formData.titulo = newDoc.titulo || '';
      formData.descripcion = newDoc.descripcion || '';
      formData.archivo = null; // No se puede editar el archivo existente
    } else {
      isEditing.value = false;
    }
  },
  { immediate: true }
);

// Observar cambios en isOpen para resetear el formulario
watch(
  () => props.isOpen,
  (isOpen) => {
    if (!isOpen) {
      resetForm();
    }
  }
);

/**
 * Maneja el cambio de archivo
 */
function handleFileChange(event) {
  const file = event.target.files[0];
  if (file) {
    // Validar tamaño (10MB máximo)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      errors.archivo = 'El archivo no puede exceder 10MB';
      return;
    }

    formData.archivo = file;
    errors.archivo = null;
  }
}

/**
 * Valida el formulario
 */
function validate() {
  let isValid = true;

  // Validar título
  errors.titulo = validateRequired(formData.titulo, 'El título');
  if (!errors.titulo) {
    errors.titulo = validateMaxLength(formData.titulo, 200, 'El título');
  }
  if (errors.titulo) isValid = false;

  // Validar descripción
  if (formData.descripcion) {
    errors.descripcion = validateMaxLength(formData.descripcion, 500, 'La descripción');
    if (errors.descripcion) isValid = false;
  }

  // Validar archivo (solo si no está en modo edición)
  if (!isEditing.value) {
    errors.archivo = validateRequired(formData.archivo, 'El archivo');
    if (!errors.archivo && formData.archivo) {
      errors.archivo = validateFileType(formData.archivo);
    }
    if (errors.archivo) isValid = false;
  }

  return isValid;
}

/**
 * Maneja el envío del formulario
 */
async function handleSubmit() {
  if (!validate()) {
    return;
  }

  isSubmitting.value = true;

  try {
    emit('submit', {
      titulo: formData.titulo,
      descripcion: formData.descripcion,
      archivo: formData.archivo,
      isEditing: isEditing.value,
      documentoId: props.documento?.id,
    });
  } catch (error) {
    console.error('Error al guardar documento:', error);
  } finally {
    isSubmitting.value = false;
  }
}

/**
 * Cierra el modal
 */
function close() {
  emit('close');
}

/**
 * Resetea el formulario
 */
function resetForm() {
  formData.titulo = '';
  formData.descripcion = '';
  formData.archivo = null;
  errors.titulo = null;
  errors.descripcion = null;
  errors.archivo = null;
  isEditing.value = false;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
}
</script>

<style scoped>
/* Animaciones del modal */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-content-enter-active {
  transition: all 0.3s ease-out;
}

.modal-content-leave-active {
  transition: all 0.2s ease-in;
}

.modal-content-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

.modal-content-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}
</style>
