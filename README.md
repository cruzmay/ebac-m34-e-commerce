# E-Commerce React Project

Proyecto de e-commerce desarrollado con React, Redux Toolkit, React Router y Styled-Components.

## Instalación

1. Navega al directorio del proyecto:
```bash
cd /Users/peter/develop/personal/ebac/ebac-ecommerce-third-project
```

2. Instala las dependencias:
```bash
npm install
```

Si encuentras errores de permisos:
```bash
npm cache clean --force
npm install
```

O usa yarn si está disponible:
```bash
yarn install
```

## Ejecutar el Proyecto

Inicia el servidor de desarrollo:
```bash
npm run dev
```

El proyecto se abrirá en http://localhost:5173

## Comandos Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas unitarias
- `npm run lint` - Ejecuta el linter

## Credenciales de Demo

Para probar la aplicación:

- Email: `demo@example.com`
- Contraseña: `demo123`

O crea una nueva cuenta desde el formulario de registro.

## Solución de Problemas

### Error de permisos con npm

Si encuentras errores de permisos al ejecutar `npm install`:

1. Verifica que estés en el directorio correcto
2. Limpia la caché: `npm cache clean --force`
3. Verifica versiones: `node --version` y `npm --version`
4. Si usas nvm, verifica los permisos del directorio

### Error de módulos no encontrados

Si ves errores de módulos no encontrados después de instalar:

1. Elimina node_modules y package-lock.json
2. Reinstala: `npm install`
3. Reinicia el servidor de desarrollo

### Limpiar caché de Vite

Si hay problemas con el servidor de desarrollo:

```bash
rm -rf node_modules/.vite
npm run dev
```
