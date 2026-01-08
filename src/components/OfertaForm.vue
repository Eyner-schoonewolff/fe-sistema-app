<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Sección: Información General -->
    <div class="card">
      <div class="card-header">
        <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
          <DocumentTextIcon class="h-6 w-6 text-blue-600" />
          <span>Información General</span>
        </h2>
        <p class="text-sm text-gray-600 mt-1">Complete los datos básicos de la oferta</p>
      </div>
      <div class="card-body space-y-6">
        <!-- Objeto -->
        <div>
          <label for="objeto" class="block text-sm font-semibold text-gray-700 mb-2">
            Objeto de la Oferta <span class="text-red-500">*</span>
          </label>
          <input
            id="objeto"
            v-model="formData.objeto"
            type="text"
            class="input-field"
            :class="{ 'input-field-error': errors.objeto }"
            placeholder="Ej: Adquisición de equipos informáticos"
            maxlength="200"
          />
          <div class="mt-2 flex items-center justify-between">
            <p v-if="errors.objeto" class="text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.objeto }}</span>
            </p>
            <p class="text-xs text-gray-500 ml-auto">
              {{ formData.objeto.length }}/200 caracteres
            </p>
          </div>
        </div>

        <!-- Descripción -->
        <div>
          <label for="descripcion" class="block text-sm font-semibold text-gray-700 mb-2">
            Descripción Detallada <span class="text-red-500">*</span>
          </label>
          <textarea
            id="descripcion"
            v-model="formData.descripcion"
            rows="5"
            class="input-field resize-none"
            :class="{ 'input-field-error': errors.descripcion }"
            placeholder="Proporcione una descripción detallada de la oferta, incluyendo especificaciones técnicas, requisitos y cualquier información relevante..."
            maxlength="1000"
          ></textarea>
          <div class="mt-2 flex items-center justify-between">
            <p v-if="errors.descripcion" class="text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.descripcion }}</span>
            </p>
            <p class="text-xs text-gray-500 ml-auto">
              {{ formData.descripcion.length }}/1000 caracteres
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Moneda -->
          <div>
            <label for="moneda" class="block text-sm font-semibold text-gray-700 mb-2">
              Moneda <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select
                id="moneda"
                v-model="formData.moneda"
                class="input-field appearance-none pr-10"
                :class="{ 'input-field-error': errors.moneda }"
              >
                <option value="">Seleccione una moneda</option>
                <option value="COP">COP - Peso Colombiano</option>
                <option value="USD">USD - Dólar Estadounidense</option>
                <option value="EUR">EUR - Euro</option>
              </select>
              <ChevronDownIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
            <p v-if="errors.moneda" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.moneda }}</span>
            </p>
          </div>

          <!-- Presupuesto -->
          <div>
            <label for="presupuesto" class="block text-sm font-semibold text-gray-700 mb-2">
              Presupuesto <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span class="text-gray-500 text-sm font-medium">{{ formData.moneda || '---' }}</span>
              </div>
              <input
                id="presupuesto"
                v-model.number="formData.presupuesto"
                type="number"
                min="0"
                step="0.01"
                class="input-field pl-20"
                :class="{ 'input-field-error': errors.presupuesto }"
                placeholder="0.00"
              />
            </div>
            <p v-if="errors.presupuesto" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.presupuesto }}</span>
            </p>
          </div>

          <!-- Actividad -->
          <div class="md:col-span-2">
            <label for="actividad_id" class="block text-sm font-semibold text-gray-700 mb-2">
              Actividad <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select
                id="actividad_id"
                v-model="formData.actividad_id"
                class="input-field appearance-none pr-10"
                :class="{ 'input-field-error': errors.actividad_id }"
                :disabled="isLoadingActividades"
              >
                <option value="">{{ isLoadingActividades ? 'Cargando actividades...' : 'Seleccione una actividad' }}</option>
                <option v-for="actividad in actividades" :key="actividad.id" :value="actividad.id">
                  {{ actividad.codigo_producto }} - {{ actividad.producto }}
                </option>
              </select>
              <ChevronDownIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              <div v-if="isLoadingActividades" class="absolute right-10 top-1/2 transform -translate-y-1/2">
                <div class="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
              </div>
            </div>
            <p v-if="errors.actividad_id" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.actividad_id }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Sección: Cronograma -->
    <div class="card">
      <div class="card-header">
        <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
          <CalendarIcon class="h-6 w-6 text-blue-600" />
          <span>Cronograma</span>
        </h2>
        <p class="text-sm text-gray-600 mt-1">Defina las fechas y horarios de inicio y cierre</p>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Fecha de Inicio -->
          <div>
            <label for="fecha_inicio" class="block text-sm font-semibold text-gray-700 mb-2">
              Fecha de Inicio <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input
                id="fecha_inicio"
                v-model="formData.fecha_inicio"
                type="date"
                class="input-field"
                :class="{ 'input-field-error': errors.fecha_inicio }"
              />
              <CalendarIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
            <p v-if="errors.fecha_inicio" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.fecha_inicio }}</span>
            </p>
          </div>

          <!-- Hora de Inicio -->
          <div>
            <label for="hora_inicio" class="block text-sm font-semibold text-gray-700 mb-2">
              Hora de Inicio <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input
                id="hora_inicio"
                v-model="formData.hora_inicio"
                type="time"
                class="input-field"
                :class="{ 'input-field-error': errors.hora_inicio }"
              />
              <ClockIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
            <p v-if="errors.hora_inicio" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.hora_inicio }}</span>
            </p>
          </div>

          <!-- Fecha de Cierre -->
          <div>
            <label for="fecha_cierre" class="block text-sm font-semibold text-gray-700 mb-2">
              Fecha de Cierre <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input
                id="fecha_cierre"
                v-model="formData.fecha_cierre"
                type="date"
                class="input-field"
                :class="{ 'input-field-error': errors.fecha_cierre }"
              />
              <CalendarIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
            <p v-if="errors.fecha_cierre" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.fecha_cierre }}</span>
            </p>
          </div>

          <!-- Hora de Cierre -->
          <div>
            <label for="hora_cierre" class="block text-sm font-semibold text-gray-700 mb-2">
              Hora de Cierre <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input
                id="hora_cierre"
                v-model="formData.hora_cierre"
                type="time"
                class="input-field"
                :class="{ 'input-field-error': errors.hora_cierre }"
              />
              <ClockIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>
            <p v-if="errors.hora_cierre" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
              <ExclamationCircleIcon class="h-4 w-4" />
              <span>{{ errors.hora_cierre }}</span>
            </p>
          </div>

          <!-- Error de cronograma -->
          <div v-if="errors.cronograma" class="md:col-span-2">
            <div class="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
              <div class="flex items-center space-x-2">
                <ExclamationTriangleIcon class="h-5 w-5 text-red-600" />
                <p class="text-sm font-medium text-red-800">{{ errors.cronograma }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sección: Estado -->
    <div class="card">
      <div class="card-header">
        <h2 class="text-xl font-bold text-gray-900 flex items-center space-x-2">
          <CheckCircleIcon class="h-6 w-6 text-blue-600" />
          <span>Estado de la Oferta</span>
        </h2>
        <p class="text-sm text-gray-600 mt-1">Seleccione el estado inicial de la oferta</p>
      </div>
      <div class="card-body">
        <div>
          <label for="estado" class="block text-sm font-semibold text-gray-700 mb-2">
            Estado <span class="text-red-500">*</span>
          </label>
          <div class="relative">
            <select
              id="estado"
              v-model="formData.estado"
              class="input-field appearance-none pr-10"
              :class="{ 'input-field-error': errors.estado }"
            >
              <option value="">Seleccione un estado</option>
              <option value="BORRADOR">Borrador</option>
              <option value="ACTIVA">Activa</option>
              <option value="CERRADA">Cerrada</option>
              <option value="CANCELADA">Cancelada</option>
            </select>
            <ChevronDownIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
          </div>
          <p v-if="errors.estado" class="mt-2 text-sm text-red-600 flex items-center space-x-1">
            <ExclamationCircleIcon class="h-4 w-4" />
            <span>{{ errors.estado }}</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Botones de acción -->
    <div class="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-gray-200">
      <router-link
        to="/ofertas"
        class="btn-secondary text-center"
      >
        Cancelar
      </router-link>
      <button
        type="submit"
        :disabled="isSubmitting || hasErrors"
        class="btn-primary"
      >
        <span v-if="isSubmitting" class="flex items-center justify-center space-x-2">
          <div class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          <span>Guardando...</span>
        </span>
        <span v-else class="flex items-center justify-center space-x-2">
          <CheckIcon class="h-5 w-5" />
          <span>{{ isEditMode ? 'Actualizar Oferta' : 'Guardar Oferta' }}</span>
        </span>
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import {
  DocumentTextIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  CheckIcon,
} from '@heroicons/vue/24/outline';
import { actividadService } from '@/services/actividadService';
import {
  validateRequired,
  validateMaxLength,
  validatePresupuesto,
  validateDateFormat,
  validateTimeFormat,
  validateFechaHoraCronograma,
} from '@/utils/validators';

const props = defineProps({
  initialData: {
    type: Object,
    default: null,
  },
  isEditMode: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['submit']);

const isSubmitting = ref(false);
const isLoadingActividades = ref(false);
const actividades = ref([]);

const formData = reactive({
  objeto: '',
  descripcion: '',
  moneda: '',
  presupuesto: null,
  actividad_id: '',
  fecha_inicio: '',
  hora_inicio: '',
  fecha_cierre: '',
  hora_cierre: '',
  estado: 'BORRADOR',
});

const errors = reactive({
  objeto: null,
  descripcion: null,
  moneda: null,
  presupuesto: null,
  actividad_id: null,
  fecha_inicio: null,
  hora_inicio: null,
  fecha_cierre: null,
  hora_cierre: null,
  estado: null,
  cronograma: null,
});

/**
 * Verifica si hay errores en el formulario
 */
const hasErrors = computed(() => {
  return Object.values(errors).some((error) => error !== null);
});

/**
 * Carga las actividades disponibles
 */
async function cargarActividades() {
  isLoadingActividades.value = true;
  try {
    const response = await actividadService.listar();
    if (response.success) {
      actividades.value = response.data || [];
    }
  } catch (error) {
    console.error('Error al cargar actividades:', error);
  } finally {
    isLoadingActividades.value = false;
  }
}

/**
 * Inicializa el formulario con datos existentes (modo edición)
 */
function initializeForm() {
  if (props.initialData) {
    formData.objeto = props.initialData.objeto || '';
    formData.descripcion = props.initialData.descripcion || '';
    formData.moneda = props.initialData.moneda || '';
    formData.presupuesto = props.initialData.presupuesto || null;
    formData.actividad_id = props.initialData.actividad_id || '';
    formData.fecha_inicio = props.initialData.fecha_inicio || '';
    formData.hora_inicio = props.initialData.hora_inicio || '';
    formData.fecha_cierre = props.initialData.fecha_cierre || '';
    formData.hora_cierre = props.initialData.hora_cierre || '';
    formData.estado = props.initialData.estado || 'BORRADOR';
  }
}

/**
 * Valida el formulario completo
 */
function validate() {
  let isValid = true;

  // Limpiar errores previos
  Object.keys(errors).forEach((key) => {
    errors[key] = null;
  });

  // Validar objeto
  errors.objeto = validateRequired(formData.objeto, 'El objeto');
  if (!errors.objeto) {
    errors.objeto = validateMaxLength(formData.objeto, 200, 'El objeto');
  }
  if (errors.objeto) isValid = false;

  // Validar descripción
  errors.descripcion = validateRequired(formData.descripcion, 'La descripción');
  if (!errors.descripcion) {
    errors.descripcion = validateMaxLength(formData.descripcion, 1000, 'La descripción');
  }
  if (errors.descripcion) isValid = false;

  // Validar moneda
  errors.moneda = validateRequired(formData.moneda, 'La moneda');
  if (errors.moneda) isValid = false;

  // Validar presupuesto
  errors.presupuesto = validatePresupuesto(formData.presupuesto);
  if (errors.presupuesto) isValid = false;

  // Validar actividad
  errors.actividad_id = validateRequired(formData.actividad_id, 'La actividad');
  if (errors.actividad_id) isValid = false;

  // Validar fechas y horas
  errors.fecha_inicio = validateRequired(formData.fecha_inicio, 'La fecha de inicio');
  if (!errors.fecha_inicio) {
    errors.fecha_inicio = validateDateFormat(formData.fecha_inicio);
  }
  if (errors.fecha_inicio) isValid = false;

  errors.hora_inicio = validateRequired(formData.hora_inicio, 'La hora de inicio');
  if (!errors.hora_inicio) {
    errors.hora_inicio = validateTimeFormat(formData.hora_inicio);
  }
  if (errors.hora_inicio) isValid = false;

  errors.fecha_cierre = validateRequired(formData.fecha_cierre, 'La fecha de cierre');
  if (!errors.fecha_cierre) {
    errors.fecha_cierre = validateDateFormat(formData.fecha_cierre);
  }
  if (errors.fecha_cierre) isValid = false;

  errors.hora_cierre = validateRequired(formData.hora_cierre, 'La hora de cierre');
  if (!errors.hora_cierre) {
    errors.hora_cierre = validateTimeFormat(formData.hora_cierre);
  }
  if (errors.hora_cierre) isValid = false;

  // Validar cronograma (fecha/hora inicio < fecha/hora cierre)
  errors.cronograma = validateFechaHoraCronograma(
    formData.fecha_inicio,
    formData.hora_inicio,
    formData.fecha_cierre,
    formData.hora_cierre
  );
  if (errors.cronograma) isValid = false;

  // Validar estado
  errors.estado = validateRequired(formData.estado, 'El estado');
  if (errors.estado) isValid = false;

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
    emit('submit', { ...formData });
  } catch (error) {
    console.error('Error al guardar oferta:', error);
  } finally {
    isSubmitting.value = false;
  }
}

// Observar cambios en initialData
watch(
  () => props.initialData,
  () => {
    initializeForm();
  },
  { immediate: true }
);

onMounted(() => {
  cargarActividades();
  initializeForm();
});
</script>
