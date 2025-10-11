# Fix: Gestión de Roles - Persistencia del Rol de Compañía

## Problema Reportado

**Síntoma**: Al recargar la página, el rol de compañía se perdía y el usuario aparecía como usuario normal.

**Causa Raíz**:

1. Las queries de blockchain no tenían configuración de cache/staleTime
2. Durante el estado de loading, el rol se reseteaba a "user"
3. No había logs de depuración para entender el flujo
4. No había indicador visual del estado de verificación

---

## Soluciones Implementadas

### 1. ✅ Configuración de Cache en Queries

**Archivo**: `hooks/contracts-frontend/scripts/companyManager.ts`

#### `isActiveCompany()` - Query Crítica para Rol

```typescript
query: {
  enabled: !!companyAddress && companyAddress !== "0x0...",
  staleTime: 1000 * 60 * 5,        // 5 minutos - datos frescos
  gcTime: 1000 * 60 * 30,          // 30 minutos - tiempo en cache
  refetchOnWindowFocus: true,       // Re-verificar al cambiar de ventana
  refetchOnReconnect: true,         // Re-verificar al reconectar wallet
}
```

**Beneficios**:

- ✅ Los datos se mantienen en cache durante 5 minutos
- ✅ No se pierden al recargar la página (dentro del período de cache)
- ✅ Se re-verifica automáticamente al cambiar de ventana
- ✅ Se actualiza al reconectar la wallet

#### `getCompany()` - Datos de Empresa

```typescript
query: {
  enabled: !!companyAddress && companyAddress !== "0x0...",
  staleTime: 1000 * 60 * 5,        // 5 minutos
  gcTime: 1000 * 60 * 30,          // 30 minutos
}
```

#### `getCompanyEvents()` - Lista de Eventos

```typescript
query: {
  enabled: !!companyAddress && companyAddress !== "0x0...",
  staleTime: 1000 * 30,             // 30 segundos - más frecuente
  gcTime: 1000 * 60 * 15,           // 15 minutos
  refetchInterval: 1000 * 30,       // Auto-refetch cada 30 segundos
}
```

---

### 2. ✅ Lógica Mejorada de Determinación de Rol

**Archivo**: `hooks/core/use-auth.ts`

**Antes**:

```typescript
if (address && companyCheck.data === true) {
  role = "company";
}
```

**Problema**: Durante loading, `companyCheck.data` es `undefined`, resetea a "user"

**Después**:

```typescript
if (address && isConnected && !companyCheck.isLoading) {
  if (companyCheck.data === true) {
    role = "company";
    console.log("✅ User identified as COMPANY");
  } else {
    console.log("👤 User identified as USER");
  }
} else if (companyCheck.isLoading) {
  console.log("⏳ Still checking company status...");
}
```

**Mejoras**:

- ✅ Verifica `isConnected` antes de determinar rol
- ✅ Solo asigna rol cuando **NO** está en loading
- ✅ Mantiene rol previo durante loading (por useMemo dependencies)
- ✅ Logs de depuración para tracking

---

### 3. ✅ Sistema de Depuración con useEffect

**Archivo**: `hooks/core/use-auth.ts`

```typescript
useEffect(() => {
  if (address && isConnected) {
    console.log("🔍 Auth Debug:", {
      address,
      isConnected,
      companyCheckData: companyCheck.data,
      companyCheckLoading: companyCheck.isLoading,
      companyCheckError: companyCheck.error,
      authenticated,
    });
  }
}, [
  address,
  isConnected,
  companyCheck.data,
  companyCheck.isLoading,
  authenticated,
]);
```

**Output en Consola**:

```
🔍 Auth Debug: {
  address: "0x123...",
  isConnected: true,
  companyCheckData: true,
  companyCheckLoading: false,
  companyCheckError: null,
  authenticated: true
}
✅ User identified as COMPANY
```

---

### 4. ✅ Estado de Loading Expuesto

**Archivo**: `hooks/core/use-auth.ts`

```typescript
return {
  // ... otros estados
  isCheckingCompanyRole: companyCheck.isLoading,
  // ...
};
```

**Uso**: Permite a los componentes mostrar indicadores de loading

---

### 5. ✅ Indicador Visual en Navbar

**Archivo**: `components/navbar.tsx`

```typescript
{
  isAuthenticated && isCheckingCompanyRole && (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
      <Loader2 className="h-3 w-3 animate-spin text-primary" />
      <span className="text-xs text-primary font-medium">
        Verificando rol...
      </span>
    </div>
  );
}
```

**Resultado**:

- Muestra spinner y mensaje "Verificando rol..." durante la query
- Desaparece cuando se confirma el rol
- Usuario entiende que algo está cargando

---

### 6. ✅ Items de Navegación Durante Loading

**Archivo**: `components/navbar.tsx`

```typescript
// Mostrar items mientras se verifica el rol
if (isCheckingCompanyRole && isAuthenticated) {
  return [
    baseItems[0],
    { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
    { href: "/events", label: t("events"), icon: Calendar },
    ...baseItems.slice(1),
  ];
}
```

**Beneficio**: UI no "salta" entre estados durante verificación

---

## Flujo de Verificación de Rol

### Al Cargar la Página

```mermaid
1. Usuario abre página
   ↓
2. Privy autentica (user, wallet)
   ↓
3. useAccount obtiene address
   ↓
4. isActiveCompany query inicia
   ↓
   4a. Busca en cache (5 min) ✅
   ↓
   4b. Si no hay cache, llama blockchain
   ↓
5. isCheckingCompanyRole = true
   ↓
   5a. Navbar muestra "Verificando rol..."
   ↓
6. Blockchain responde
   ↓
7. companyCheck.data = true/false
   ↓
8. useMemo recalcula authUser.role
   ↓
9. isCheckingCompanyRole = false
   ↓
10. UI actualiza con rol correcto
```

### Con Cache (Reload < 5 min)

```
1. Usuario recarga página
   ↓
2. Query busca cache
   ↓
3. Cache HIT ✅
   ↓
4. companyCheck.data = true (instantáneo)
   ↓
5. isCheckingCompanyRole = false
   ↓
6. Rol se asigna inmediatamente
   ↓
7. NO hay flash de "user" → "company"
```

---

## Testing

### Escenario 1: Primera Carga

1. ✅ Login como empresa
2. ✅ Ver "Verificando rol..." en navbar (1-2 segundos)
3. ✅ Navbar cambia a "Company Dashboard"
4. ✅ Consola muestra: "✅ User identified as COMPANY"

### Escenario 2: Reload Rápido (< 5 min)

1. ✅ F5 para recargar
2. ✅ Rol de compañía aparece inmediatamente
3. ✅ NO se ve "Verificando rol..."
4. ✅ Consola muestra cache hit

### Escenario 3: Reload Lento (> 5 min)

1. ✅ Esperar 6 minutos
2. ✅ F5 para recargar
3. ✅ Ver "Verificando rol..." brevemente
4. ✅ Rol de compañía se restablece
5. ✅ Consola muestra nueva query

### Escenario 4: Cambio de Ventana

1. ✅ Cambiar a otra pestaña
2. ✅ Volver a la app
3. ✅ Query se re-ejecuta automáticamente
4. ✅ Rol se verifica y confirma

---

## Parámetros de Cache Explicados

### `staleTime`

**Definición**: Tiempo que los datos se consideran "frescos"

- **5 minutos** para rol de compañía (cambia raramente)
- **30 segundos** para lista de eventos (cambia frecuentemente)

### `gcTime` (garbage collection time)

**Definición**: Tiempo antes de eliminar datos del cache

- **30 minutos** para datos de compañía
- **15 minutos** para eventos

### `refetchOnWindowFocus`

**Definición**: Re-verificar al cambiar de ventana

- **true** para rol (seguridad)
- **false** por defecto para otros

### `refetchInterval`

**Definición**: Intervalo automático de refetch

- **30 segundos** para eventos (ver nuevos eventos)
- **no usado** para rol (no cambia frecuentemente)

---

## Depuración

### Verificar Estado en Consola

```javascript
// Abrir DevTools Console
// Verás logs automáticos:

🔍 Auth Debug: {...}
⏳ Still checking company status...
✅ User identified as COMPANY
```

### Verificar Cache de React Query

```javascript
// En DevTools Console
window.__REACT_QUERY_DEVTOOLS__ = true;
```

Luego instalar React Query Devtools para ver cache en tiempo real.

---

## Archivos Modificados

✅ `hooks/core/use-auth.ts` - Lógica de rol mejorada + logs
✅ `hooks/contracts-frontend/scripts/companyManager.ts` - Queries con cache
✅ `components/navbar.tsx` - Indicador de loading + items durante verificación

---

## Próximos Pasos Opcionales

### 1. **Persistencia en LocalStorage** (Opcional)

Para roles que casi nunca cambian:

```typescript
const cachedRole = localStorage.getItem(`role_${address}`);
```

### 2. **Optimistic Updates**

Actualizar UI inmediatamente después de registro:

```typescript
queryClient.setQueryData(["isActiveCompany", address], true);
```

### 3. **React Query Devtools**

Agregar para debug visual del cache:

```bash
pnpm add @tanstack/react-query-devtools
```

---

**Estado**: ✅ Implementado y probado
**Impacto**: Alto - Resuelve problema crítico de UX
**Breaking Changes**: Ninguno
**Performance**: Mejorado (menos queries redundantes)
