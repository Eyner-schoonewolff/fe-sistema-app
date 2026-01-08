# Sistema de Gestión de Ofertas

Aplicación frontend desarrollada con Vue.js 3 para la gestión de ofertas (licitaciones), incluyendo creación, edición, visualización y gestión de documentos.

## Tecnologías

- **Vue.js 3** - Framework JavaScript progresivo
- **Vue Router 4** - Enrutamiento para aplicaciones SPA
- **Axios** - Cliente HTTP para peticiones a la API
- **Tailwind CSS** - Framework de utilidades CSS
- **Heroicons** - Iconos SVG optimizados
- **Vite** - Herramienta de construcción rápida

## Requisitos Previos

- Node.js (versión ^20.19.0 || >=22.12.0)
- npm o yarn
- Backend PHP corriendo en `http://localhost:8000` (o configurar la URL en variables de entorno)

## Instalación

1. Clonar el repositorio (si aplica)
2. Instalar dependencias:

```sh
npm install
```

3. Configurar variables de entorno (opcional):

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Si no se configura, se usará `http://localhost:8000` por defecto.

## Desarrollo

Iniciar el servidor de desarrollo:

```sh
npm run dev
```

La aplicación estará disponible en `http://localhost:5173` (o el puerto que Vite asigne).

## Compilación para Producción

```sh
npm run build
```

Los archivos compilados se generarán en la carpeta `dist/`.

## Estructura del Proyecto

```
src/
├── assets/          # Recursos estáticos (CSS, imágenes)
├── components/      # Componentes reutilizables
│   ├── DocumentModal.vue
│   └── OfertaForm.vue
├── config/          # Configuración (API, etc.)
│   └── api.js
├── router/          # Configuración de rutas
│   └── index.js
├── services/       # Servicios de API
│   ├── api.js
│   ├── ofertaService.js
│   └── actividadService.js
├── utils/          # Utilidades (validadores, formateadores)
│   ├── validators.js
│   └── formatters.js
├── views/          # Vistas/páginas principales
│   ├── OfertaList.vue
│   ├── OfertaCreate.vue
│   ├── OfertaEdit.vue
│   └── OfertaDetail.vue
├── App.vue         # Componente raíz
└── main.js         # Punto de entrada
```

## Funcionalidades

### Gestión de Ofertas

- ✅ Listar ofertas con paginación y filtros
- ✅ Crear nueva oferta
- ✅ Editar oferta existente
- ✅ Ver detalle completo de oferta
- ✅ Exportar ofertas a Excel

### Gestión de Documentos

- ✅ Subir documentos (PDF o ZIP)
- ✅ Ver lista de documentos asociados
- ✅ Descargar documentos

### Validaciones

- ✅ Validación de campos obligatorios
- ✅ Validación de formatos (fechas, horas)
- ✅ Validación de cronograma (fecha/hora inicio < fecha/hora cierre)
- ✅ Validación de tipos de archivo
- ✅ Validación de presupuesto > 0

## Endpoints de la API

La aplicación se comunica con el backend a través de los siguientes endpoints:

- `GET /ofertas` - Listar ofertas
- `POST /ofertas` - Crear oferta
- `GET /ofertas/{id}` - Obtener detalle de oferta
- `PUT /ofertas/{id}` - Actualizar oferta
- `POST /ofertas/{id}/documentos` - Subir documento
- `GET /ofertas/export/excel` - Exportar a Excel

## Reglas de Negocio Implementadas

1. **Consecutivo automático**: Generado en el backend con formato `O-{000N}-{YY}`
2. **Validación de cronograma**: La fecha y hora de inicio deben ser menores a la fecha y hora de cierre
3. **Documentos en edición**: La oferta debe tener al menos un documento para poder editarse
4. **Tipos de archivo**: Solo se permiten archivos PDF o ZIP
5. **Validaciones frontend y backend**: Todos los campos obligatorios se validan en ambos lados

## Notas de Desarrollo

- El código sigue las convenciones: funciones y variables en inglés, comentarios en español
- Se utiliza Tailwind CSS para los estilos
- Los iconos provienen de Heroicons
- La aplicación es completamente responsiva

## Troubleshooting

### Error de conexión con la API

Verificar que:
1. El backend esté corriendo en la URL configurada
2. La variable `VITE_API_BASE_URL` esté correctamente configurada
3. No haya problemas de CORS (el backend debe permitir peticiones desde el frontend)

### Error al instalar dependencias

Si hay problemas con permisos, intentar:
```sh
sudo npm install
```

O verificar los permisos de Node.js y npm.

