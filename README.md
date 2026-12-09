# Centro Médico Costa Norte – App de reserva de horas médicas

Aplicación móvil hecha con **React Native + Expo + TypeScript** que permite a los pacientes consultar profesionales de la salud y reservar horas médicas sin llamar ni acudir al establecimiento.

Autor: Sebastián Atero

## Funcionalidades

- **Inicio:** identidad del centro médico, bienvenida, acceso a especialidades y a las horas agendadas, y visualización de la próxima hora (si existe).
- **Especialidades y profesionales:** medicina general, pediatría, dermatología, traumatología y cardiología, con 2 profesionales cada una (nombre, foto, descripción, valor de consulta y botón para reservar). Filtro por especialidad y búsqueda por nombre (ignora tildes y mayúsculas).
- **Reserva:** selección de fecha y horario disponible, nombre completo, RUT (8 a 9 dígitos) y motivo de consulta (opcional). Los campos obligatorios se validan, se muestra una confirmación y se actualizan las horas agendadas. Un horario reservado deja de estar disponible mientras exista la cita.
- **Mis horas:** listado de horas agendadas y cancelación con confirmación (el horario vuelve a quedar disponible).

## Estructura

```
App.tsx                      Navegación (React Navigation, stack)
src/data/*.json              Datos simulados (especialidades y profesionales)
src/data/index.ts            Carga tipada de los JSON
src/context/CitasContext.tsx Estado de las citas (persistido con AsyncStorage)
src/utils/                   Fechas/formatos y validación del formulario
src/components/              Avatar, Logo, tarjeta de profesional
src/screens/                 Inicio, Profesionales, Reserva, Mis horas
```

Cada profesional define en el JSON sus `diasAtencion` (0 = domingo … 6 = sábado) y sus `horarios`. La app genera las fechas de los próximos 21 días según esos días y bloquea los horarios ya reservados o que ya pasaron.

## Ejecución

```bash
npm install
npx expo install --fix   # alinea las versiones con tu versión de Expo
npx expo start
```

Escanea el QR con **Expo Go** o presiona `a` (Android) / `i` (iOS) para usar un emulador. Verificación de tipos: `npm run typecheck`.

> Las fotos de los profesionales se cargan desde `randomuser.me`; si no hay conexión se muestran las iniciales.

## AI Disclosure

En el desarrollo de este proyecto se utilizó **Claude (Anthropic)**, un asistente de inteligencia artificial, de la siguiente manera:

- **Generación de código:** a partir de los requisitos del proyecto, Claude generó la estructura inicial, los componentes, las pantallas, la navegación, el manejo de estado, las funciones de validación y de fechas, y los tipos de TypeScript.
- **Datos simulados:** Claude redactó los archivos JSON con las especialidades, los 10 profesionales ficticios (nombres, descripciones, valores y horarios). Los profesionales y sus fotos son ficticios.
- **Documentación:** Claude redactó este README.
