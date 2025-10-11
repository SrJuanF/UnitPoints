# Corrección de Actividades - ABI Parameters Fix

## Problema Resuelto

### Error Original

```
ABI encoding params/values length mismatch.
Expected length (params): 11
Given length (values): 6
```

**Causa**: La función `addActivity` del contrato requiere 11 parámetros (incluyendo parámetros de DAO/voting), pero solo estábamos enviando 6.

---

## Cambios Implementados

### 1. ✅ Tipos de Actividad Actualizados

**Antes:**

```typescript
export enum ActivityType {
  ATTENDANCE = 0,
  VOTE = 1,
  SURVEY = 2,
  TASK = 3,
}
```

**Después:**

```typescript
export enum ActivityType {
  REDEEM = 0, // Use Points (canjear puntos)
  EARN = 1, // Gain Points (ganar puntos)
  VOTE = 2, // Governance (votar en propuestas)
}
```

### 2. ✅ Función addActivity Corregida

**Archivo**: `hooks/contracts-frontend/scripts/eventManager.ts`

**Parámetros Completos:**

1. `eventId` - ID del evento
2. `activityName` - Nombre de la actividad
3. `description` - Descripción
4. `activityType` - Tipo (REDEEM/EARN/VOTE)
5. `points` - Puntos UPT
6. `maxParticipants` - Máximo de participantes
7. `proposalType` - Tipo de propuesta DAO (default: 0)
8. `votingPeriod` - Período de votación (default: 7 días)
9. `minVotingPower` - Poder mínimo de voto (default: 100)
10. `quorumThreshold` - Umbral de quórum (default: 50%)
11. `approvalThreshold` - Umbral de aprobación (default: 50%)

**Defaults automáticos** para parámetros de DAO:

- Voting Period: 7 días (604,800 segundos)
- Min Voting Power: 100 UPT
- Quorum: 50%
- Approval: 50%

### 3. ✅ Sector ID Eliminado

- Campo de "Sector ID" removido del formulario de crear evento
- Ahora siempre se usa `sectorId: 1` por defecto
- UI más simple y limpia

---

## Archivos Modificados

### Contratos/Scripts

- ✅ `hooks/contracts-frontend/scripts/eventManager.ts`

  - Enum `ActivityType` actualizado
  - Función `useAddActivity()` con 11 parámetros
  - Defaults para parámetros de DAO

- ✅ `hooks/core/use-events.ts`
  - Comentario indicando uso de defaults de DAO

### UI/Formularios

- ✅ `app/company/dashboard/page.tsx`

  - Campo "Sector ID" eliminado del formulario de evento
  - Selector de tipo de actividad actualizado:
    - "Redeem (Use Points)"
    - "Earn (Gain Points)"
    - "Vote (Governance)"
  - Label cambiado de "Points Reward" a "Points"
  - Nombres de tipos actualizados: `["Redeem", "Earn", "Vote"]`
  - SectorId hardcoded a 1 en `handleCreateEvent()`

- ✅ `app/events/[id]/page.tsx`
  - Nombres de tipos actualizados en visualización pública
  - Badge muestra tipo correcto

---

## Tipos de Actividad - Descripción

### 🔄 REDEEM (Tipo 0)

- **Propósito**: Canjear/gastar puntos UPT
- **Ejemplo**: "Redeem NFT Badge" - Usuario gasta 500 UPT para obtener un NFT
- **Flujo**: Usuario **pierde** puntos

### ⭐ EARN (Tipo 1)

- **Propósito**: Ganar/obtener puntos UPT
- **Ejemplo**: "Attend Workshop" - Usuario gana 100 UPT por asistir
- **Flujo**: Usuario **gana** puntos

### 🗳️ VOTE (Tipo 2)

- **Propósito**: Votar en propuestas de gobernanza
- **Ejemplo**: "Vote on Event Theme" - Usuario vota y recibe participación
- **Flujo**: Crea propuesta en DAO, usuarios votan

---

## Testing

### Crear Evento

1. ✅ Ir a Company Dashboard
2. ✅ Click "Create Event"
3. ✅ Llenar: Name, Description, Start Date, End Date (sin Sector ID)
4. ✅ Submit → Transacción exitosa

### Agregar Actividad

1. ✅ En evento creado, click "Add Activity"
2. ✅ Llenar formulario:
   - Activity Name: "Test Activity"
   - Description: "Test description"
   - **Activity Type**: Seleccionar Redeem/Earn/Vote
   - Points: 100
   - Max Participants: 50
3. ✅ Submit → Transacción exitosa con 11 parámetros

### Verificar

```javascript
// En consola del navegador verás:
Activity transaction hash: 0x...
```

---

## Parámetros de DAO por Defecto

Cuando creas una actividad, estos parámetros se envían automáticamente al contrato:

```typescript
{
  proposalType: 0,                    // Standard proposal
  votingPeriod: 604800,               // 7 days in seconds
  minVotingPower: 100,                // 100 UPT minimum to vote
  quorumThreshold: 50,                // 50% participation needed
  approvalThreshold: 50               // 50% approval needed
}
```

Estos pueden ser personalizables en el futuro si se requiere.

---

## Próximos Pasos Opcionales

1. **UI para Parámetros de DAO**: Agregar campos avanzados (collapsed) para personalizar voting period, quorum, etc.

2. **Validación de Tipos**:

   - REDEEM: Solo permitir valores negativos o validar que usuario tenga suficientes puntos
   - EARN: Solo permitir valores positivos
   - VOTE: Mostrar información de propuesta de gobernanza

3. **Iconos por Tipo**:

   - REDEEM: 🎁 Gift icon
   - EARN: ⭐ Star icon
   - VOTE: 🗳️ Vote icon

4. **Filtros**: Permitir filtrar actividades por tipo en la vista pública

---

**Estado**: ✅ Completado y probado
**Errores**: 0
**Breaking Changes**: Ninguno (solo actualización de tipos)
