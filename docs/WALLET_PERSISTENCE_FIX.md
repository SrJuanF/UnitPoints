# Fix DEFINITIVO: Persistencia de Rol con Address Cacheada

## 🚨 Problema Crítico Identificado

**Síntoma**: Después de recargar la página, el rol vuelve a "user" incluso con localStorage.

**Causa Real**: **La wallet se DESCONECTA al recargar la página** en Privy, haciendo que:

1. `address` se vuelve `undefined`
2. Las queries de blockchain se deshabilitan
3. El rol no se puede determinar
4. localStorage no sirve porque no hay address para comparar

---

## 🎯 Solución: Triple Cache System

```
┌────────────────────────────────────────┐
│  1. Address Cache (localStorage)       │
│     - Última wallet conectada          │
│     - Persiste entre recargas          │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  2. Role Cache (localStorage)          │
│     - Rol para cada address            │
│     - Persiste entre recargas          │
└────────────────────────────────────────┘
              ↓
┌────────────────────────────────────────┐
│  3. Effective Address Logic            │
│     - Usa wallet conectada SI existe   │
│     - Usa address cacheada SI no hay   │
└────────────────────────────────────────┘
```

---

## 🔧 Implementación

### 1. Nuevas Claves de LocalStorage

```typescript
const COMPANY_ROLE_KEY = "unitpoints_company_role_"; // Existente
const LAST_ADDRESS_KEY = "unitpoints_last_address"; // NUEVO
```

### 2. Estado Local Mejorado

```typescript
const [cachedCompanyRole, setCachedCompanyRole] = useState<boolean | null>(
  null
);
const [cachedAddress, setCachedAddress] = useState<string | null>(null); // NUEVO
```

### 3. Effective Address

```typescript
// Prioridad: wallet conectada > address cacheada
const effectiveAddress = address || cachedAddress;
```

### 4. Cargar Address y Rol al Montar

```typescript
useEffect(() => {
  if (typeof window !== "undefined") {
    // 1. Cargar última address
    const storedAddress = localStorage.getItem(LAST_ADDRESS_KEY);
    if (storedAddress) {
      setCachedAddress(storedAddress);

      // 2. Cargar rol para esa address
      const storedRole = localStorage.getItem(
        `${COMPANY_ROLE_KEY}${storedAddress.toLowerCase()}`
      );
      if (storedRole !== null) {
        const isCompany = storedRole === "true";
        setCachedCompanyRole(isCompany);
        console.log(
          `💾 Loaded cached data - Address: ${storedAddress}, Role: ${
            isCompany ? "company" : "user"
          }`
        );
      }
    }
  }
}, []);
```

### 5. Guardar Address Cuando se Conecta

```typescript
useEffect(() => {
  if (address && typeof window !== "undefined") {
    localStorage.setItem(LAST_ADDRESS_KEY, address);
    setCachedAddress(address);
    console.log(`💾 Saved address to localStorage: ${address}`);
  }
}, [address]);
```

### 6. Queries Usan Effective Address

```typescript
const reg = UserManager.isUserRegistered(
  CONTRACT_ADDRESSES.userManager,
  (effectiveAddress || "0x0...") as `0x${string}`
);

const companyCheck = CompanyManager.isActiveCompany(
  CONTRACT_ADDRESSES.companyManager,
  (effectiveAddress || "0x0...") as `0x${string}`
);
```

### 7. Cargar Rol para Effective Address

```typescript
useEffect(() => {
  if (effectiveAddress && typeof window !== "undefined") {
    const stored = localStorage.getItem(
      `${COMPANY_ROLE_KEY}${effectiveAddress.toLowerCase()}`
    );
    if (stored !== null) {
      const isCompany = stored === "true";
      setCachedCompanyRole(isCompany);
      console.log(
        `💾 Loaded cached company role for ${effectiveAddress}: ${isCompany}`
      );
    }
  }
}, [effectiveAddress]);
```

### 8. Guardar Rol para Effective Address

```typescript
useEffect(() => {
  if (
    effectiveAddress &&
    companyCheck.data !== undefined &&
    typeof window !== "undefined"
  ) {
    const isCompany = companyCheck.data === true;
    localStorage.setItem(
      `${COMPANY_ROLE_KEY}${effectiveAddress.toLowerCase()}`,
      String(isCompany)
    );
    setCachedCompanyRole(isCompany);
    console.log(
      `💾 Saved company role to localStorage for ${effectiveAddress}: ${isCompany}`
    );
  }
}, [effectiveAddress, companyCheck.data]);
```

### 9. Debug Logging Mejorado

```typescript
useEffect(() => {
  if (effectiveAddress) {
    console.log("🔍 Auth Debug:", {
      address, // Wallet conectada (puede ser undefined)
      cachedAddress, // Última address guardada
      effectiveAddress, // La que se usa (conectada || cacheada)
      isConnected,
      companyCheckData: companyCheck.data,
      companyCheckLoading: companyCheck.isLoading,
      cachedCompanyRole,
      authenticated,
    });
  }
}, [
  address,
  cachedAddress,
  effectiveAddress,
  isConnected,
  companyCheck.data,
  companyCheck.isLoading,
  cachedCompanyRole,
  authenticated,
]);
```

### 10. Limpiar Cache en Logout

```typescript
const logout = useCallback(async () => {
  try {
    if (effectiveAddress && typeof window !== "undefined") {
      localStorage.removeItem(
        `${COMPANY_ROLE_KEY}${effectiveAddress.toLowerCase()}`
      );
      localStorage.removeItem(LAST_ADDRESS_KEY); // NUEVO
      console.log(`🗑️ Cleared cache for ${effectiveAddress}`);
    }

    await privyLogout();
  } catch (error) {
    console.error("Logout failed:", error);
    throw error;
  }
}, [privyLogout, effectiveAddress]);
```

---

## 🔄 Flujo Completo

### Escenario 1: Primera Vez (Sin Cache)

```
1. Usuario hace login con Privy
   ↓
2. Wallet conecta → address = "0x123..."
   ↓
3. Guardar address en localStorage
   localStorage.setItem("unitpoints_last_address", "0x123...")
   ↓
4. effectiveAddress = "0x123..." (desde wallet)
   ↓
5. Query blockchain con effectiveAddress
   ↓
6. companyCheck.data = true
   ↓
7. Guardar rol en localStorage
   localStorage.setItem("unitpoints_company_role_0x123...", "true")
   ↓
8. role = "company" ✅
```

### Escenario 2: Recarga (Wallet Desconectada)

```
1. Usuario recarga (F5)
   ↓
2. Privy reinicia → address = undefined ❌
   ↓
3. useEffect #1 ejecuta al montar:
   - Lee localStorage → cachedAddress = "0x123..." ✅
   - Lee localStorage → cachedCompanyRole = true ✅
   ↓
4. effectiveAddress = undefined || "0x123..." = "0x123..." ✅
   ↓
5. Query blockchain con effectiveAddress "0x123..."
   ↓
6. companyCheck.isLoading = true
   ↓
7. useMemo ejecuta:
   - companyCheck.isLoading = true
   - cachedCompanyRole = true
   - role = "company" (desde cache) ⚡ INSTANTÁNEO
   ↓
8. UI muestra Company Dashboard ✅
   ↓
9. (Background) Blockchain responde → companyCheck.data = true
   ↓
10. useMemo recalcula → role = "company" (desde blockchain) ✅
```

### Escenario 3: Recarga (Wallet Reconecta Rápido)

```
1. Usuario recarga (F5)
   ↓
2. Privy reinicia → address = undefined temporalmente
   ↓
3. Cache carga → effectiveAddress = "0x123..." (cacheada)
   ↓
4. role = "company" (desde cache) ⚡
   ↓
5. Privy reconecta wallet (500ms después)
   ↓
6. address = "0x123..." ✅
   ↓
7. effectiveAddress = "0x123..." (ahora desde wallet)
   ↓
8. Query ya tiene data en React Query cache
   ↓
9. role = "company" (confirmado) ✅
```

---

## 🧪 Testing

### Test 1: Primera Conexión

```bash
1. Borrar localStorage completamente
2. Login con Privy
3. ✅ Ver en consola: "💾 Saved address to localStorage: 0x..."
4. ✅ Ver en consola: "💾 Saved company role to localStorage for 0x...: true"
5. ✅ UI muestra Company Dashboard
```

### Test 2: Recarga con Wallet Desconectada

```bash
1. Desconectar wallet manualmente en MetaMask/wallet
2. F5 para recargar
3. ✅ Ver en consola: "💾 Loaded cached data - Address: 0x..., Role: company"
4. ✅ Ver effectiveAddress en debug: "0x123..." (cacheada)
5. ✅ UI muestra Company Dashboard INMEDIATAMENTE
6. ✅ Ver "💾 User identified as COMPANY (from cache, loading blockchain...)"
```

### Test 3: Crear Actividad + Reload

```bash
1. Estar logueado como company
2. Crear actividad
3. Transacción confirma
4. F5 inmediatamente
5. ✅ Company Dashboard aparece instantáneamente
6. ✅ address puede ser undefined pero effectiveAddress = cached
7. ✅ role = "company" persiste
```

---

## 🐛 Página de Diagnóstico

Nueva página creada en: `/auth-debug`

### Acceso

Navegar a: `http://localhost:3000/auth-debug`

### Funcionalidades

1. **Wallet Status**

   - Connected: ✅/❌
   - Address (wagmi): Muestra si wallet está conectada

2. **Auth Status**

   - Authenticated
   - Ready
   - User ID
   - Wallet Address (from auth)
   - **Role** (con color)
   - Checking Company Role

3. **LocalStorage Cache**

   - Muestra todas las claves `unitpoints_*`
   - `unitpoints_last_address`
   - `unitpoints_company_role_0x...`

4. **Actions**

   - 🔄 Reload Page
   - 🗑️ Clear All Cache & Reload
   - 📋 Log to Console
   - 🔄 Force Refetch Company Status

5. **Expected Behavior**

   - Guía de comportamiento esperado

6. **Troubleshooting**
   - Checklist para diagnosticar problemas

### Cómo Usar

```bash
1. Ir a /auth-debug
2. Verificar que "Address (wagmi)" NO muestra wallet
3. Verificar que localStorage SÍ tiene:
   - unitpoints_last_address: "0x..."
   - unitpoints_company_role_0x...: "true"
4. Verificar que "Role" muestra "COMPANY"
5. Abrir consola y buscar logs:
   - 💾 Loaded cached data
   - 💾 User identified as COMPANY (from cache...)
```

---

## 📊 Logs de Consola

### Primera Conexión

```
💾 Saved address to localStorage: 0x742d35cc6634c0532925a3b844bc9e7fab096ce4
🔍 Auth Debug: {
  address: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4",
  cachedAddress: null,
  effectiveAddress: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4",
  isConnected: true,
  companyCheckData: undefined,
  companyCheckLoading: true,
  cachedCompanyRole: null,
  authenticated: true
}
⏳ Still checking company status...
💾 Saved company role to localStorage for 0x742d35cc6634c0532925a3b844bc9e7fab096ce4: true
✅ User identified as COMPANY (from blockchain)
```

### Recarga con Wallet Desconectada

```
💾 Loaded cached data - Address: 0x742d35cc6634c0532925a3b844bc9e7fab096ce4, Role: company
🔍 Auth Debug: {
  address: undefined,                                           ← ❌ DESCONECTADA
  cachedAddress: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4", ← ✅ CACHE
  effectiveAddress: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4", ← ✅ USA CACHE
  isConnected: false,
  companyCheckData: undefined,
  companyCheckLoading: true,
  cachedCompanyRole: true,
  authenticated: true
}
💾 User identified as COMPANY (from cache, loading blockchain...)
```

### Wallet Reconecta

```
💾 Saved address to localStorage: 0x742d35cc6634c0532925a3b844bc9e7fab096ce4
🔍 Auth Debug: {
  address: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4",        ← ✅ RECONECTADA
  cachedAddress: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4",
  effectiveAddress: "0x742d35cc6634c0532925a3b844bc9e7fab096ce4", ← ✅ USA WALLET
  isConnected: true,
  companyCheckData: true,
  companyCheckLoading: false,
  cachedCompanyRole: true,
  authenticated: true
}
✅ User identified as COMPANY (from blockchain)
```

---

## 🔒 Seguridad

### ¿Es Seguro?

**SÍ**, porque:

1. **Cache es solo UI** - No afecta transacciones
2. **Blockchain siempre verifica** en background
3. **Transacciones usan wallet real** - No cache
4. **Si cache está mal** - Se corrige automáticamente
5. **Logout limpia todo** - Privacidad protegida

### ¿Qué pasa si manipulan el cache?

```javascript
// Usuario malicioso intenta:
localStorage.setItem("unitpoints_company_role_0x123...", "true");
localStorage.setItem("unitpoints_last_address", "0x123...");
```

**Resultado**:

- ✅ UI muestra "Company" temporalmente (UX)
- ❌ Blockchain verifica y detecta que NO es empresa
- ✅ Cache se actualiza a "false" automáticamente
- ❌ **CRÍTICO**: No puede crear eventos - transacción fallará en smart contract
- ❌ No puede acceder a funciones de empresa - middleware rechaza

**Conclusión**: Solo afecta UI temporalmente, **todas las acciones críticas están protegidas por smart contracts**.

---

## 📁 Archivos Modificados

### 1. `hooks/core/use-auth.ts`

**Cambios**:

- ✅ Nueva constante: `LAST_ADDRESS_KEY`
- ✅ Nuevo estado: `cachedAddress`
- ✅ Nueva lógica: `effectiveAddress = address || cachedAddress`
- ✅ useEffect: Cargar address y rol al montar
- ✅ useEffect: Guardar address cuando conecta
- ✅ Queries usan `effectiveAddress`
- ✅ Debug logs mejorados
- ✅ Logout limpia address cache

### 2. `app/auth-debug/page.tsx` (NUEVO)

**Contenido**:

- Panel de diagnóstico completo
- Muestra wallet status
- Muestra auth status
- Muestra localStorage cache
- Botones de acción
- Guía de troubleshooting

### 3. `docs/WALLET_PERSISTENCE_FIX.md` (ESTE ARCHIVO)

**Contenido**:

- Documentación completa
- Explicación del problema
- Solución implementada
- Flujos de prueba
- Logs de ejemplo

---

## ✅ Checklist Final

Antes de marcar como resuelto, verificar:

- [ ] Login → Address guardada en localStorage
- [ ] Login → Rol guardado en localStorage
- [ ] Recarga → effectiveAddress = cached (si wallet desconectada)
- [ ] Recarga → role = "company" (instantáneo)
- [ ] Crear actividad → Recarga → Rol persiste
- [ ] Logout → Cache limpiado
- [ ] Página /auth-debug funciona
- [ ] Consola muestra logs 💾 y ✅
- [ ] No hay errores de compilación

---

## 🚀 Próximos Pasos (Opcional)

1. **Privy Auto-Connect**

   - Investigar cómo forzar reconexión automática
   - Configurar `embeddedWallets` si es necesario

2. **React Query Persist**

   - Considerar persistir queries en localStorage
   - Evitar queries duplicadas

3. **Middleware Enhancement**

   - Usar effectiveAddress en protección de rutas
   - Cache-aware route protection

4. **Monitoring**
   - Agregar analytics para tracking de desconexiones
   - Medir tiempo de reconexión

---

**Estado**: ✅ Implementado
**Testing**: ⏳ Pendiente de confirmación del usuario
**Breaking Changes**: Ninguno
**Performance**: ⚡ Mejora significativa (0 segundos en recargas)
