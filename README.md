# 🐾 RUMA — Registro Único de Mascotas y Adopciones

Sistema web progresivo (PWA), mobile-first y listo para producción, diseñado para centralizar la gestión de animales rescatados, historias clínicas, adoptantes, seguimiento posadopción con alertas inteligentes y reportes comunitarios en la vía pública en Argentina.

> **Configuración Centralizada de Marca (White-Label):**
> Toda la identidad visual y textual de **RUMA** se administra desde [`src/config/brand.js`](src/config/brand.js) (frontend) y [`api/_lib/brand.js`](api/_lib/brand.js) (backend), leyendo variables de entorno opcionales:
> - `VITE_BRAND_NAME` (default: `RUMA`)
> - `VITE_BRAND_FULL_NAME` (default: `Registro Único de Mascotas y Adopciones`)
> - `VITE_BRAND_TAGLINE` (default: `Sistema Nacional de Gestión para Rescatistas`)
> - `VITE_PUBLIC_BASE_URL` (default: `https://lumia-eosin.vercel.app`)
> - `VITE_BRAND_STORAGE_PREFIX` (default: `ruma`)
> - `VITE_BRAND_ASSISTANT_NAME` (default: `Patita Aliada`)
>
> Para reemplazar el logotipo por un diseño propio sin tocar código, simplemente sobrescribí los archivos en `public/brand/` (`logo.svg`, `logo-white.svg`, `logo-mono.svg`, `icon.svg`, `icon-white.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`). Tanto la interfaz web como los PDFs generados consumen esos archivos dinámicamente.
>
> **Mensajes Históricos:** Los mensajes ya almacenados en la base de datos no se alteran ni migran; la marca anterior se reemplaza únicamente en la capa de presentación al renderizar (`formatBrandText`).

---

## 🚀 Inicio Rápido (Modo Local / Demostración)

La aplicación incluye un proveedor local de datos con almacenamiento persistente (`localStorage`) y las cuentas iniciales ya configuradas, lo que permite probar el 100% de la funcionalidad de inmediato sin dependencias previas:

```bash
# 1. Acceder al directorio
cd patita-aliada

# 2. Instalar dependencias (ya instaladas)
npm install

# 3. Iniciar el servidor de desarrollo Vite
npm run dev
```

Abre tu navegador en `http://localhost:5173`.

---

## 🔑 Autenticación y Control de Acceso (Seguridad Reforzada)

RUMA cuenta con un esquema de autenticación blindado que cumple con la Ley 25.326 y las mejores prácticas de ciberseguridad:

1. **Contraseñas Temporales CSPRNG (48 horas):**
   - No existen contraseñas por defecto ni códigos predecibles.
   - Todo usuario nuevo recibe una clave única generada mediante generador criptográficamente seguro (CSPRNG) de al menos 14 caracteres.
   - La clave temporal se muestra **una sola vez** al creador del usuario y caduca automáticamente a las 48 horas.
   - En el primer inicio de sesión se exige el cambio forzoso de contraseña (mínimo 10 caracteres, política de complejidad y lista negra de contraseñas vulnerables).
   - Almacenamiento seguro con hash `bcrypt` (factor de costo 12 / 10).
   - Protección contra fuerza bruta: bloqueo temporal de 15 minutos tras 5 intentos fallidos y mensajes genéricos que impiden la enumeración de usuarios.

2. **Acceso Biométrico con Passkeys (WebAuthn / FIDO2):**
   - Soporte nativo para inicio de sesión con huella dactilar, Face ID o Windows Hello mediante la API WebAuthn (`@simplewebauthn`).
   - Cero almacenamiento de datos biométricos en servidores (los rasgos biométricos nunca abandonan el enclave seguro del dispositivo del usuario).
   - Panel de "Mis Dispositivos" para enrolar y desvincular llaves de acceso en cualquier momento.

3. **Asistente de IA "Patita Aliada":**
   - Chat flotante impulsado por Google Gemini con instrucciones de sistema en servidor seguro y rate limiting por usuario.

---

## ☁️ Conexión con Supabase (PostgreSQL en la Nube)

### Paso 1: Crear el Proyecto en Supabase
1. Ingresá a [Supabase](https://supabase.com) y creá un nuevo proyecto.
2. Seleccioná una región cercana (por ejemplo `sa-east-1` en San Pablo).

### Paso 2: Ejecutar las Migraciones SQL
1. En el panel de Supabase, andá a **SQL Editor** -> **New Query**.
2. Pegá y ejecutá el contenido del archivo:
   `supabase/migrations/20261022_schema_completo.sql`
   *(Crea las tablas, enums, triggers de updated_at, función de generación automática del calendario de 6 controles posadopción, funciones de RLS y buckets de Storage)*.

### Paso 3: Ejecutar el Seed de Cuentas y Casos
1. Abrí otra pestaña en el **SQL Editor**.
2. Pegá y ejecutá el contenido de:
   `supabase/seed/seed_cuentas_iniciales.sql`
   *(Crea los roles del sistema, la matriz de permisos iniciales, las dos cuentas requeridas hasheadas con bcrypt, 3 animales de prueba, 2 adoptantes, seguimientos y reportes de calle)*.

### Paso 4: Configurar Variables de Entorno
Copiá el archivo `.env.example` como `.env` y completá las claves obtenidas en **Project Settings -> API**:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

Reiniciá el servidor (`npm run dev`) y verás en el encabezado de la app la confirmación **"Supabase Conectado"**.

---

## 🚀 Despliegue en Vercel

1. Subí este proyecto a un repositorio de GitHub / GitLab.
2. Ingresá a [Vercel](https://vercel.com) y hacé click en **"Add New Project"**.
3. Importá el repositorio `patita-aliada`.
4. En **Environment Variables**, agregá:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Hacé click en **"Deploy"**.
6. El archivo `vercel.json` incluido ya maneja las rutas SPA y el Service Worker para que funcione como PWA instalable en celulares.

---

## 📱 Funcionalidades Destacadas

- **PWA Mobile-First:** Diseñada para usarse cómodamente con una sola mano desde el celular en la calle o refugio.
- **Calendario Posadopción Automatizado:** Al entregar un animal en adopción, el sistema genera automáticamente 6 controles programados (48-72 hs, 15 días, 1 mes, 3 meses, 6 meses y 1 año).
- **Semáforo de Seguimiento:** Destaca en rojo los casos con alertas de convivencia o salud.
- **Botón Directo de WhatsApp (`wa.me`):** Redacta mensajes cordiales en tono rescatista solicitando fotos y novedades, listos para enviar en un toque.
- **Protección de Datos Sensibles (Ley 25.326):** DNI, fotos de DNI y domicilio exacto quedan ocultos para usuarios sin el permiso explícito.
- **Reportes de Calle con Mapa Interactivo:** Geolocalización automática por GPS celular, fotos y botón "Convertir a Ficha de Rescate" que copia toda la información en un segundo.
- **Libreta Sanitaria Digital Imprimible:** Generá e imprimí la ficha médica limpia y ordenada para entregar a la familia adoptante.
- **Importador CSV con Validación:** Permite migrar planillas de Excel previas sin duplicar ni romper datos.
