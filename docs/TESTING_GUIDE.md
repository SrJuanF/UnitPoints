# 🔧 SOLUCIÓN AL PROBLEMA DE ROL

## 🚨 El Problema Real

**NO era el cache de React Query** ❌
**ES la wallet que se DESCONECTA al recargar** ✅

```
Antes:
Login → address = "0x123..." → role = "company" ✅
Reload → address = undefined ❌ → role = "user" ❌
```

## ✅ La Solución

**Triple Cache System**:

1. **Address Cache** (localStorage) - Guarda última wallet
2. **Role Cache** (localStorage) - Guarda rol por wallet
3. **Effective Address** - Usa wallet SI conectada, sino usa cache

```
Ahora:
Login → address = "0x123..." → Guardar en localStorage ✅
Reload → address = undefined → Usar cached = "0x123..." ✅
      → role = "company" (desde cache) ⚡ INSTANTÁNEO
```

---

## 🧪 CÓMO PROBAR

### Paso 1: Ir a la Página de Diagnóstico

```
http://localhost:3000/auth-debug
```

### Paso 2: Verificar Estado ANTES

1. Login como empresa
2. Ir a `/auth-debug`
3. Verificar que ves:
   - ✅ Connected: Yes
   - ✅ Address (wagmi): 0x...
   - ✅ Role: COMPANY
   - ✅ LocalStorage muestra:
     ```
     unitpoints_last_address: "0x..."
     unitpoints_company_role_0x...: "true"
     ```

### Paso 3: RECARGAR (F5)

```
F5
```

### Paso 4: Verificar Estado DESPUÉS

Debería ver:

- ✅ Role: COMPANY (SIN parpadear a USER)
- ✅ Company Dashboard visible INMEDIATAMENTE
- ⚠️ Connected: Puede ser "No" si wallet no reconectó aún
- ✅ LocalStorage sigue teniendo los datos

### Paso 5: Ver Consola

Abrir DevTools (F12) → Console

Deberías ver:

```
💾 Loaded cached data - Address: 0x..., Role: company
🔍 Auth Debug: {
  address: undefined,               ← Wallet desconectada
  cachedAddress: "0x...",           ← Cache tiene la address
  effectiveAddress: "0x...",        ← Usa la cacheada
  ...
}
💾 User identified as COMPANY (from cache, loading blockchain...)
```

---

## 🎯 Test Completo

### Test 1: Crear Actividad + Reload

```bash
1. Login como empresa
2. Ir a /company/dashboard
3. Crear una actividad
4. Esperar confirmación de transacción ✅
5. F5 para recargar
6. ✅ DEBE seguir mostrando Company Dashboard
7. ✅ NO debe mostrar "Access Denied"
```

### Test 2: Múltiples Recargas

```bash
1. F5
2. Esperar 2 segundos
3. F5 de nuevo
4. Esperar 2 segundos
5. F5 de nuevo
6. ✅ SIEMPRE debe mostrar Company Dashboard
```

### Test 3: Cerrar y Abrir Tab

```bash
1. Cerrar tab completamente (Ctrl+W)
2. Abrir nueva tab
3. Ir a http://localhost:3000/company/dashboard
4. ✅ DEBE mostrar Company Dashboard (puede pedir reconnect)
```

---

## 🐛 Si NO Funciona

### Debug Checklist

1. **Abrir `/auth-debug`**

2. **Verificar LocalStorage**

   - ¿Ves `unitpoints_last_address`?
   - ¿Ves `unitpoints_company_role_0x...`?
   - Si NO → Cache no se guardó

3. **Verificar Consola**

   - ¿Ves logs con 💾?
   - ¿Ves `effectiveAddress`?
   - Si NO → useEffects no se ejecutaron

4. **Forzar Limpieza**

   - En `/auth-debug` → Clic en "🗑️ Clear All Cache & Reload"
   - Login de nuevo
   - Verificar que se crean los caches

5. **Verificar Address Format**
   - localStorage keys deben ser LOWERCASE
   - `unitpoints_company_role_0x742d...` (minúsculas)

---

## 📊 Logs Esperados

### ✅ Funcionando Correctamente

```
// Primera carga
💾 Loaded cached data - Address: 0x742d35cc..., Role: company
💾 User identified as COMPANY (from cache, loading blockchain...)
✅ User identified as COMPANY (from blockchain)

// Después de algunos segundos (wallet reconecta)
💾 Saved address to localStorage: 0x742d35cc...
✅ User identified as COMPANY (from blockchain)
```

### ❌ NO Funcionando

```
// Sin cache
⏳ Still checking company status...
👤 User identified as USER (from blockchain)

// Problema: No se cargó el cache
```

---

## 🔥 Acciones Rápidas

### Si Ves "Access Denied"

```bash
1. Ir a /auth-debug
2. Clic en "📋 Log to Console"
3. Buscar en consola:
   - effectiveAddress: ¿Es undefined o tiene valor?
   - cachedCompanyRole: ¿Es true o null?
4. Si ambos son null/undefined:
   - Clic en "🗑️ Clear All Cache & Reload"
   - Login de nuevo
```

### Si LocalStorage Vacío

```bash
1. Logout
2. Borrar manualmente:
   localStorage.clear()
3. Login de nuevo
4. Crear actividad (para ser empresa)
5. Verificar en /auth-debug que aparecen los caches
```

### Si Efectiv Address es Undefined

```bash
// En consola de DevTools
localStorage.setItem('unitpoints_last_address', 'TU_ADDRESS_AQUI')
location.reload()
```

---

## 📁 Archivos Cambiados

```
✅ hooks/core/use-auth.ts           - Triple cache system
✅ app/auth-debug/page.tsx          - Página de diagnóstico (NUEVO)
✅ docs/WALLET_PERSISTENCE_FIX.md   - Documentación completa
✅ docs/TESTING_GUIDE.md            - Esta guía (NUEVO)
```

---

## 🎉 Éxito Se Ve Así

1. ✅ Login → localStorage tiene 2 entradas
2. ✅ F5 → Company Dashboard aparece INMEDIATAMENTE
3. ✅ Consola muestra logs 💾
4. ✅ Crear actividad → F5 → Sigue en Company Dashboard
5. ✅ Cerrar tab → Abrir → Sigue en Company Dashboard

---

## 🆘 Si Aún Falla

Compartir:

1. Screenshot de `/auth-debug`
2. Logs de consola (todos los 🔍 y 💾)
3. localStorage keys (Object.keys(localStorage))
4. Resultado de crear actividad + reload

**¡Ahora pruébalo!** 🚀
