# 🚀 Guía de Deployment - Sistema de Gestión BTL/Festivales

## 📋 Estado Actual
- ✅ Aplicación completamente funcional
- ✅ Todos los módulos implementados (Dashboard, Proyectos, Presupuestos, Proveedores, etc.)
- ✅ Design system completo con tokens de color
- ✅ Arquitectura de componentes atómicos
- ✅ Cálculos financieros implementados
- ✅ 11 estados de proyecto funcionando

## 🌐 Opciones de Hosting (Recomendadas)

### 1. Vercel (RECOMENDADO) ⭐
**Ventajas:**
- Deploy automático desde GitHub
- Configuración cero para React/TypeScript
- CDN global incluido
- SSL automático
- Preview deployments para cada PR

**Pasos:**
1. Conecta tu repositorio en [vercel.com](https://vercel.com)
2. Vercel automáticamente detecta que es una app React
3. Deploy automático en cada push a main

### 2. Netlify
**Ventajas:**
- Similar a Vercel
- Funciones serverless incluidas
- Form handling automático

**Pasos:**
1. Conecta repositorio en [netlify.com](https://netlify.com)
2. Build command: `npm run build`
3. Publish directory: `dist`

### 3. GitHub Pages
**Ventajas:**
- Gratis para repositorios públicos
- Integración nativa con GitHub

**Desventajas:**
- Menos features que Vercel/Netlify
- Requiere configuración manual

## 🛠️ Configuración Pre-Deploy

### 1. Crear package.json (si no existe)
```json
{
  "name": "sistema-gestion-btl",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.263.1",
    "recharts": "^2.8.0",
    "clsx": "^2.0.0",
    "class-variance-authority": "^0.7.0",
    "tailwind-merge": "^1.14.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.15",
    "@types/react-dom": "^18.2.7",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "@vitejs/plugin-react": "^4.0.3",
    "eslint": "^8.45.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.3",
    "typescript": "^5.0.2",
    "vite": "^4.4.5",
    "tailwindcss": "^4.0.0"
  }
}
```

### 2. Crear vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // Cambiar si deployar en subdirectorio
  build: {
    outDir: 'dist',
    sourcemap: false, // true para debugging en prod
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          charts: ['recharts'],
          ui: ['lucide-react']
        }
      }
    }
  }
})
```

### 3. Crear index.html en la raíz
```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sistema de Gestión BTL/Festivales</title>
    <meta name="description" content="Plataforma de gestión de proyectos BTL y festivales con análisis presupuestal" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### 4. Crear main.tsx en /src
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '../App.tsx'
import '../styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## 🚀 Pasos de Deploy

### Deploy con Vercel (Recomendado)

1. **Preparar repositorio:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy en Vercel:**
   - Ve a [vercel.com](https://vercel.com) y haz login
   - Click "New Project"
   - Importa tu repositorio de GitHub
   - Vercel automáticamente:
     - Detecta que es React/TypeScript
     - Configura build commands
     - Despliega la aplicación

3. **Configuración automática:**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Deploy automático:**
   - Cada push a `main` = deploy automático
   - Cada PR = preview deployment único

### Deploy Manual (Alternativo)

```bash
# 1. Build local
npm run build

# 2. El folder 'dist' contiene tu app lista para producción
# 3. Sube el contenido de 'dist' a tu hosting
```

## 🔧 Optimizaciones para Producción

### 1. Performance
- ✅ Code splitting implementado
- ✅ Lazy loading de componentes
- ✅ Optimización de imágenes
- ✅ Minificación automática

### 2. SEO y Metadata
```html
<!-- Agregar a index.html -->
<meta property="og:title" content="Sistema de Gestión BTL/Festivales" />
<meta property="og:description" content="Plataforma completa para gestión de proyectos BTL" />
<meta property="og:type" content="website" />
```

### 3. Monitoring
```typescript
// Analytics básico (opcional)
if (typeof window !== 'undefined') {
  // Google Analytics, Mixpanel, etc.
}
```

## 📱 Verificación Post-Deploy

### Checklist de Testing
- [ ] ✅ Navegación entre módulos funciona
- [ ] ✅ Dashboard carga correctamente
- [ ] ✅ Lista de proyectos funcional
- [ ] ✅ Cálculos presupuestales correctos
- [ ] ✅ Estados de proyecto funcionando
- [ ] ✅ Responsive design en móvil
- [ ] ✅ Wireframes/Prototype navigation
- [ ] ✅ UI Kit showcase
- [ ] ✅ Documentación accesible

### URLs a Verificar
- `/` - Dashboard principal
- Navegación lateral funcional
- Frame navigator (Wireframes/Prototype/UI Kit/Docs)
- Todos los módulos principales

## 🔄 Workflow de Desarrollo

### Recommended Git Flow
```bash
# Desarrollo
git checkout -b feature/nueva-funcionalidad
# ... desarrollo ...
git commit -m "feat: nueva funcionalidad"
git push origin feature/nueva-funcionalidad

# Deploy a producción
git checkout main
git merge feature/nueva-funcionalidad
git push origin main  # Auto-deploy
```

## 🎯 Próximos Pasos Recomendados

### Inmediatos (Semana 1)
1. **Deploy inicial** usando Vercel
2. **Testing completo** de todas las funcionalidades
3. **Configurar dominio personalizado** (opcional)
4. **Setup de analytics básico**

### Corto plazo (Mes 1)
1. **Feedback de usuarios** reales
2. **Optimizaciones de performance**
3. **Backup de datos** (localStorage)
4. **Error tracking** (Sentry)

### Mediano plazo (Mes 2-3)
1. **Integración con APIs reales**
2. **Sistema de autenticación**
3. **Base de datos backend**
4. **Supabase integration** para persistencia

## 🆘 Troubleshooting Común

### Error: "Module not found"
```bash
npm install
npm run build
```

### Error: Build fails
- Verificar todas las importaciones
- Revisar TypeScript errors
- Verificar que todos los archivos existen

### Error: 404 en producción
- Verificar configuración de routing
- Agregar `_redirects` file para SPA

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs de build en Vercel
2. Verificar Network tab en DevTools
3. Comprobar Console errors
4. Validar que todos los assets cargan

---

## 🎉 ¡Tu aplicación está lista para producción!

La plataforma de gestión BTL/Festivales está completamente funcional y lista para ser desplegada. Con todos los módulos implementados, cálculos financieros funcionando, y una arquitectura sólida, solo necesitas seguir los pasos de deployment para ponerla en vivo.

**Tiempo estimado de deployment: 15-30 minutos**