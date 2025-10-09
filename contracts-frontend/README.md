# UnitPoints Contracts Frontend

Este paquete proporciona utilidades para interactuar con los contratos inteligentes de UnitPoints desde el frontend usando wagmi y viem.

## Instalación

```bash
npm install unitpoints-contracts-frontend
```

## Dependencias

- `wagmi`: Biblioteca de hooks de React para Ethereum
- `viem`: Cliente TypeScript para Ethereum
- `@tanstack/react-query`: Para manejo de estado y caché

## Estructura

```
contracts-frontend/
├── scripts/           # Scripts de utilidad para cada contrato
│   ├── userManager.ts
│   ├── companyManager.ts
│   ├── tokenAdministrator.ts
│   ├── eventManager.ts
│   └── unitPointsTokens.ts
├── abis/             # ABIs de los contratos
│   ├── UserManager.json
│   ├── CompanyManager.json
│   ├── TokenAdministrator.json
│   ├── EventManager.json
│   └── UnitPointsTokens.json
├── addresses/        # Direcciones de los contratos
│   └── contracts.json
└── package.json
```

## Uso

### UserManager

```typescript
import { userManagerUtils } from "unitpoints-contracts-frontend/scripts/userManager";

// Verificar si un usuario está registrado
const { isRegistered, isLoading, error } =
  userManagerUtils.checkUserRegistration(userAddress);

// Registrar un usuario
const { registerUser, isLoading, error } = userManagerUtils.registerUser();
```

### CompanyManager

```typescript
import { companyManagerUtils } from "unitpoints-contracts-frontend/scripts/companyManager";

// Verificar si una empresa está activa
const { isActive, isLoading, error } =
  companyManagerUtils.checkCompanyStatus(companyAddress);

// Registrar una empresa
const { registerCompany, isLoading, error } =
  companyManagerUtils.registerCompany(name, description);
```

### TokenAdministrator

```typescript
import { tokenAdministratorUtils } from "unitpoints-contracts-frontend/scripts/tokenAdministrator";

// Suscribirse a un evento
const { subscribeToEvent, isLoading, error } =
  tokenAdministratorUtils.subscribeToEvent(eventId);

// Participar en una actividad
const { participateInActivity, isLoading, error } =
  tokenAdministratorUtils.participateInActivity(eventId, activityName, support);
```

### EventManager

```typescript
import { eventManagerUtils } from "unitpoints-contracts-frontend/scripts/eventManager";

// Crear un evento
const { createEvent, isLoading, error } = eventManagerUtils.createEvent(
  name,
  description,
  startDate,
  endDate,
  maxParticipants,
  sectorId,
  companyAddress
);

// Obtener información de un evento
const { event, isLoading, error } = eventManagerUtils.getEvent(eventId);
```

### UnitPointsTokens

```typescript
import { unitPointsTokensUtils } from "unitpoints-contracts-frontend/scripts/unitPointsTokens";

// Obtener balance de tokens
const { balance, isLoading, error } =
  unitPointsTokensUtils.getBalance(userAddress);

// Transferir tokens
const { transfer, isLoading, error } = unitPointsTokensUtils.transfer(
  toAddress,
  amount
);

// Aprobar tokens
const { approve, isLoading, error } = unitPointsTokensUtils.approve(
  spenderAddress,
  amount
);

// Mintear tokens (admin)
const { mint, isLoading, error } = unitPointsTokensUtils.mint(
  toAddress,
  amount
);
```

## Configuración

Asegúrate de tener configurado wagmi en tu aplicación:

```typescript
import { createConfig, http } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";

export const config = createConfig({
  chains: [mainnet, sepolia],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
});
```

## Tipos

Todos los scripts están tipados con TypeScript y incluyen:

- Tipos para direcciones de contratos (`0x${string}`)
- Tipos para parámetros de funciones
- Tipos para respuestas de contratos
- Estados de carga y errores

## Contribuir

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add some amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## Licencia

MIT
