# 🔧 Fix CSP Error - Privy Frame Blocked

## 🚨 El Error

```
Refused to frame 'https://auth.privy.io/' because it violates
the following Content Security Policy directive: "frame-src 'self'".
```

## ✅ Solución Aplicada

He actualizado `next.config.mjs` para permitir los iframes de Privy:

```javascript
"frame-src 'self' https://auth.privy.io https://verify.walletconnect.com https://verify.walletconnect.org";
```

También agregué:

- `script-src` → Permite scripts de Privy
- `connect-src` → Permite conexiones WebSocket y API de Privy

---

## 🚀 PASOS PARA APLICAR

### 1. Detener el Servidor

```bash
Ctrl + C  # en la terminal donde corre npm run dev
```

### 2. Reiniciar el Servidor

```bash
npm run dev
```

### 3. Recargar la Página

```bash
F5 o Ctrl + R
```

### 4. Verificar

1. Ve a `/company/dashboard`
2. El "Access Denied" debería desaparecer
3. La wallet debería poder conectarse
4. El rol de COMPANY debería funcionar

---

## 🎯 Estado Actual (ANTES del Reinicio)

Según tu screenshot de `/auth-debug`:

✅ **Lo que SÍ funciona:**

- Authenticated: ✅ Yes
- Role: ✅ COMPANY
- LocalStorage Cache: ✅ Ambos valores guardados
- Sistema de cache: ✅ Funcionando

❌ **Lo que NO funciona (por CSP):**

- Wallet Connected: ❌ No (bloqueado por CSP)
- Privy iframe: ❌ Bloqueado

---

## 📊 Después del Reinicio

Deberías ver:

✅ **Wallet Status:**

- Connected: ✅ Yes
- Address (wagmi): ✅ 0x6cf01eb80f9c3De6a8Dc741e57ad77f9e09f494a

✅ **Auth Status:**

- Authenticated: ✅ Yes
- Role: ✅ COMPANY
- Checking Company Role: ✅ Done

✅ **LocalStorage Cache:**

- ✅ Los mismos valores que ya tienes

---

## 🧪 Test Completo

Después de reiniciar:

### Test 1: Conectar Wallet

```bash
1. Reiniciar servidor (npm run dev)
2. F5 en la página
3. ✅ Wallet debería conectarse automáticamente
4. ✅ Role debería ser COMPANY
5. ✅ NO debería ver "Access Denied"
```

### Test 2: Company Dashboard

```bash
1. Ir a /company/dashboard
2. ✅ Debería ver el dashboard completo
3. ✅ NO debería ver error de CSP en consola
4. ✅ Debería poder crear actividades
```

### Test 3: Crear Actividad + Reload

```bash
1. Crear una actividad
2. Esperar confirmación ✅
3. F5 para recargar
4. ✅ Debería seguir en Company Dashboard
5. ✅ Role debería persistir como COMPANY
```

---

## 🐛 Si Aún Hay Problemas

### Verificar CSP en Consola

1. Abre DevTools (F12)
2. Ve a Console
3. Busca errores de "Content Security Policy"
4. Si ves alguno nuevo, compártelo

### Verificar Headers

```javascript
// En consola de DevTools
fetch(location.href).then((r) => r.headers.get("Content-Security-Policy"));
```

Deberías ver:

```
frame-src 'self' https://auth.privy.io ...
```

### Limpiar Cache del Navegador

Si persiste:

```bash
1. Ctrl + Shift + Delete
2. Seleccionar "Cache" y "Cookies"
3. Limpiar
4. Recargar
```

---

## 📁 Archivo Modificado

```
✅ next.config.mjs - Actualizado CSP headers
```

### Cambios Específicos:

```diff
- "frame-src 'self'",
+ "frame-src 'self' https://auth.privy.io https://verify.walletconnect.com https://verify.walletconnect.org",

- "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",
+ "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://auth.privy.io https://api.privy.io",

- "connect-src 'self' https:",
+ "connect-src 'self' https: wss: https://auth.privy.io https://api.privy.io https://*.privy.io",
```

---

## ✅ Checklist

Antes de continuar:

- [ ] Detener servidor (Ctrl+C)
- [ ] Reiniciar servidor (npm run dev)
- [ ] Recargar página (F5)
- [ ] Verificar que NO hay error CSP en consola
- [ ] Verificar que wallet conecta
- [ ] Ir a /company/dashboard
- [ ] Verificar que NO hay "Access Denied"
- [ ] Crear actividad de prueba
- [ ] F5 para verificar persistencia

---

## 🎉 Resultado Esperado

```
Wallet Status:
✅ Connected: Yes
✅ Address (wagmi): 0x6cf01eb80f9c3De6a8Dc741e57ad77f9e09f494a

Auth Status:
✅ Authenticated: Yes
✅ Ready: Yes
✅ Role: 🎯 COMPANY
✅ Checking Company Role: Done

Company Dashboard:
✅ Sin "Access Denied"
✅ Puede crear actividades
✅ Rol persiste después de F5
```

---

**¡REINICIA EL SERVIDOR AHORA Y PRUEBA!** 🚀
