# MediReminder Final - Unidades 2 a 5
Versión final estructurada académicamente con carpeta `src`.

## Estructura

Text
src/
├── components/
├── context/
├── screens/
├── services/
├── styles/
└── utils/


## Instalación limpia

Powershell:
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm cache verify
npm install
npm run web

## Funcionalidades

- Login y registro.
- CRUD de medicamentos.
- Buscador y ordenamiento.
- Historial de tomas.
- Generación de PDF.
- WhatsApp PDF.
- Estadísticas y calendario semanal.
- Foto de perfil.
- Accesibilidad.
- Notificaciones.
- Persistencia local por usuario.