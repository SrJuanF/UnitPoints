# Session 9 - Sistema de Filtros de Eventos

## Cambios Implementados

### 1. ✅ Dashboard de Company - Filtros Manuales (NO automáticos)

**Problema anterior:**

- Los eventos se filtraban automáticamente por ±10 días
- Las empresas no podían ver todos sus eventos

**Solución:**

- ✅ **Removido** el filtro automático de fechas
- ✅ **Agregado** sistema de filtros manuales con 3 opciones:
  1. **Búsqueda por nombre** - Input de texto con icono de búsqueda
  2. **Filtro de fecha inicio** - Date picker (eventos desde esta fecha)
  3. **Filtro de fecha fin** - Date picker (eventos hasta esta fecha)

#### Implementación:

**Estado de filtros:**

```typescript
const [eventSearchQuery, setEventSearchQuery] = useState("");
const [eventStartDateFilter, setEventStartDateFilter] = useState("");
const [eventEndDateFilter, setEventEndDateFilter] = useState("");
```

**UI de Filtros:**

```tsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  {/* Search by name */}
  <div className="relative">
    <Search className="absolute left-3 top-1/2 ..." />
    <Input
      placeholder="Search by event name..."
      value={eventSearchQuery}
      onChange={(e) => setEventSearchQuery(e.target.value)}
      className="pl-10 pr-10"
    />
    {eventSearchQuery && (
      <Button onClick={() => setEventSearchQuery("")}>
        <X className="h-4 w-4" />
      </Button>
    )}
  </div>

  {/* Start Date Filter */}
  <Input
    type="date"
    value={eventStartDateFilter}
    onChange={(e) => setEventStartDateFilter(e.target.value)}
  />

  {/* End Date Filter */}
  <Input
    type="date"
    value={eventEndDateFilter}
    onChange={(e) => setEventEndDateFilter(e.target.value)}
  />
</div>;

{
  /* Clear Filters Button */
}
{
  (eventSearchQuery || eventStartDateFilter || eventEndDateFilter) && (
    <Button
      onClick={() => {
        setEventSearchQuery("");
        setEventStartDateFilter("");
        setEventEndDateFilter("");
      }}
    >
      <X className="mr-2 h-4 w-4" />
      Clear Filters
    </Button>
  );
}
```

**Lógica de Filtrado en CompanyEventCard:**

```typescript
function CompanyEventCard({
  eventId,
  searchQuery = "",
  startDateFilter = "",
  endDateFilter = "",
}) {
  // ... obtener datos del evento ...

  // FILTER 1: Only events owned by this company
  if (
    address &&
    String(companyAddress).toLowerCase() !== address.toLowerCase()
  ) {
    return null;
  }

  // FILTER 2: Search by name
  if (
    searchQuery &&
    !String(name).toLowerCase().includes(searchQuery.toLowerCase())
  ) {
    return null;
  }

  // FILTER 3: Filter by start date range
  if (startDateFilter) {
    const filterStartDate = new Date(startDateFilter);
    if (startDateObj < filterStartDate) {
      return null;
    }
  }

  // FILTER 4: Filter by end date range
  if (endDateFilter) {
    const filterEndDate = new Date(endDateFilter);
    filterEndDate.setHours(23, 59, 59, 999); // End of day
    if (endDateObj > filterEndDate) {
      return null;
    }
  }

  return <Card>...</Card>;
}
```

**Características:**

- ✅ Búsqueda por nombre (case-insensitive)
- ✅ Filtro de rango de fechas (start/end)
- ✅ Botón X para limpiar búsqueda individual
- ✅ Botón "Clear Filters" para limpiar todos los filtros
- ✅ Los filtros se combinan (AND logic)
- ✅ Diseño responsive (3 columnas en desktop, 1 en mobile)

---

### 2. ✅ Página de Eventos (/events) - Búsqueda Funcional + Grid Alineado

**Problemas anteriores:**

- Barra de búsqueda existía pero NO funcionaba
- Grid no alineaba los eventos correctamente a la izquierda

**Solución:**

#### A. Búsqueda Funcional

**Antes:**

```tsx
function EventCard({ eventId }: { eventId: number }) {
  // NO usaba searchQuery
}
```

**Ahora:**

```tsx
function EventCard({
  eventId,
  searchQuery = "",
}: {
  eventId: number;
  searchQuery?: string;
}) {
  // ...obtener datos del evento...

  // Filter by search query (name)
  if (
    searchQuery &&
    !String(name).toLowerCase().includes(searchQuery.toLowerCase())
  ) {
    return null;
  }

  // ...resto del componente...
}
```

**Pasando el searchQuery:**

```tsx
{
  eventIds.map((eventId) => (
    <EventCard
      eventId={eventId}
      searchQuery={searchQuery} // ✅ AHORA SE PASA
    />
  ));
}
```

#### B. Grid Alineado a la Izquierda

**Antes:**

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Los eventos se estiraban para llenar la altura */}
</div>
```

**Ahora:**

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
  {/* items-start alinea todos los cards al top */}
</div>
```

**Cambio clave:** `items-start`

- Antes: Los cards se estiraban verticalmente (comportamiento por defecto de grid)
- Ahora: Los cards mantienen su altura natural y se alinean arriba

---

## Resumen de Archivos Modificados

### `app/dashboard/page.tsx` (Dashboard Company)

1. ✅ Removido filtro automático de ±10 días
2. ✅ Agregados 3 estados de filtro: `eventSearchQuery`, `eventStartDateFilter`, `eventEndDateFilter`
3. ✅ Agregado UI de filtros con búsqueda y date pickers
4. ✅ Agregado botón "Clear Filters"
5. ✅ Modificado `CompanyEventCard` para aceptar props de filtros
6. ✅ Implementada lógica de filtrado en `CompanyEventCard`
7. ✅ Importados iconos: `Search`, `X`

### `app/events/page.tsx` (Página Pública de Eventos)

1. ✅ Modificado `EventCard` para aceptar `searchQuery` prop
2. ✅ Implementado filtro por nombre en `EventCard`
3. ✅ Agregado `items-start` al grid para alinear a la izquierda
4. ✅ Pasado `searchQuery` a cada `EventCard`

---

## Cómo Funcionan los Filtros

### Dashboard de Company

**Búsqueda por nombre:**

- Usuario escribe en el campo "Search by event name..."
- Filtra en tiempo real (case-insensitive)
- Muestra botón X para limpiar

**Filtro de fechas:**

- **Start Date**: Muestra eventos que empiezan desde esta fecha en adelante
- **End Date**: Muestra eventos que terminan hasta esta fecha
- Se pueden usar juntos para un rango específico

**Ejemplos de uso:**

```
1. Solo búsqueda: "Hackathon" → Muestra todos los eventos con "Hackathon" en el nombre

2. Solo fechas:
   Start: 2025-10-01
   End: 2025-10-31
   → Muestra eventos de octubre 2025

3. Combinado:
   Búsqueda: "Workshop"
   Start: 2025-11-01
   → Muestra workshops que empiezan desde noviembre
```

**Clear Filters:**

- Solo aparece si hay algún filtro activo
- Limpia todos los filtros de una vez

---

### Página de Eventos (/events)

**Búsqueda:**

- Usuario escribe en "Search events..."
- Filtra eventos por nombre en tiempo real
- Se combina con el filtro de ±10 días existente

**Filtros activos:**

1. ±10 días desde hoy (automático)
2. Búsqueda por nombre (manual)

---

## Testing Checklist

### Dashboard de Company:

- [ ] Login como company
- [ ] Ir a /dashboard
- [ ] Ver sección "My Events"
- [ ] Verificar que aparecen TODOS los eventos (no solo ±10 días)
- [ ] Probar búsqueda por nombre
- [ ] Probar filtro de fecha inicio
- [ ] Probar filtro de fecha fin
- [ ] Probar combinación de filtros
- [ ] Hacer clic en "Clear Filters"
- [ ] Verificar que el botón X en búsqueda funciona

### Página de Eventos (/events):

- [ ] Ir a /events
- [ ] Verificar que los eventos están alineados a la izquierda
- [ ] Escribir en la barra de búsqueda
- [ ] Verificar que filtra por nombre correctamente
- [ ] Probar con diferentes términos de búsqueda
- [ ] Verificar que solo muestra eventos de ±10 días

---

## Notas Técnicas

### Filtrado en Cliente vs Servidor

- Actualmente: Filtrado en **cliente** (JavaScript)
- Los eventos se cargan todos y luego se filtran con `return null`
- Ventaja: Rápido, no requiere queries adicionales
- Desventaja: Carga todos los eventos (OK si hay pocos)

### Case-Insensitive Search

```typescript
String(name).toLowerCase().includes(searchQuery.toLowerCase());
```

- Convierte ambos a minúsculas para comparar
- "Hackathon" matchea con "hackathon", "HACKATHON", "HaCkAtHoN"

### Date Range Logic

```typescript
// Start filter: Show events that start FROM this date onwards
if (startDateFilter) {
  const filterStartDate = new Date(startDateFilter);
  if (startDateObj < filterStartDate) {
    return null; // Event starts before filter, hide it
  }
}

// End filter: Show events that end UNTIL this date
if (endDateFilter) {
  const filterEndDate = new Date(endDateFilter);
  filterEndDate.setHours(23, 59, 59, 999); // Include whole day
  if (endDateObj > filterEndDate) {
    return null; // Event ends after filter, hide it
  }
}
```

---

## Mejoras Futuras (Opcional)

1. **Filtros Adicionales:**

   - Por sector/categoría
   - Por número de actividades
   - Por estado (active/inactive)

2. **Contador de Resultados:**

   - "Showing X of Y events"
   - Update en tiempo real

3. **Ordenamiento:**

   - Por fecha (más reciente primero)
   - Por nombre (alfabético)
   - Por número de participantes

4. **Persistencia:**

   - Guardar filtros en localStorage
   - Restaurar al volver a la página

5. **Debounce:**
   - En la búsqueda para reducir renders
   - Útil si hay muchos eventos

---

## Resultado Final

### Dashboard de Company:

```
┌─────────────────────────────────────────────────┐
│ My Events                                       │
├─────────────────────────────────────────────────┤
│ [🔍 Search by name...] [📅 Start] [📅 End]      │
│ [X Clear Filters]                               │
├─────────────────────────────────────────────────┤
│ ┌─────────────────┐                             │
│ │ Hackathon 2025  │ ← Todos los eventos         │
│ │ Nov 1 - Nov 3   │   (sin filtro automático)   │
│ └─────────────────┘                             │
│ ┌─────────────────┐                             │
│ │ Workshop Básico │                             │
│ │ Sep 15 - Sep 16 │                             │
│ └─────────────────┘                             │
└─────────────────────────────────────────────────┘
```

### Página de Eventos:

```
┌─────────────────────────────────────────────────┐
│ [🔍 Search events...]                           │
├─────────────────────────────────────────────────┤
│ ┌────┐ ┌────┐ ┌────┐  ← Alineados a la         │
│ │ E1 │ │ E2 │ │ E3 │    izquierda (items-start) │
│ └────┘ └────┘ └────┘                            │
│ ┌────┐ ┌────┐                                   │
│ │ E4 │ │ E5 │         ← Búsqueda funcional      │
│ └────┘ └────┘                                   │
└─────────────────────────────────────────────────┘
```

✅ **Completado - Sin errores de compilación!**
