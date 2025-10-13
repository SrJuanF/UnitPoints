# UnitPoints – Earn & Govern

Demo en producción: https://unit-points-1.vercel.app/

## Descripción del proyecto
UnitPoints es una plataforma universal de eventos y recompensas que hace accesible la transparencia y seguridad de la blockchain a cualquier persona, sin fricción ni jerga técnica. Unifica la experiencia Web2 (registro con email) con capacidades Web3 (wallets y transacciones) mediante la creación automática de wallets como puente invisible. Las comunidades pueden gestionar eventos con múltiples métodos de participación (suscripciones digitales, códigos QR presenciales y actividades virtuales) que generan puntos tokenizados (UPT), redimibles por beneficios o intercambiables con tokens de otras organizaciones. La gobernanza se integra mediante estructuras tipo DAO donde propuestas y actividades se votan colectivamente según la participación.

### Problema a resolver (resumen)
- Los sistemas de recompensas tradicionales en Latinoamérica sufren de opacidad, centralización excesiva y falta de confianza.
- Las organizaciones enfrentan dificultades para crear programas de fidelización efectivos; los usuarios desconfían por reglas cambiantes y beneficios poco tangibles.
- Aunque la blockchain podría resolver estos problemas, su acceso está limitado por interfaces complejas, jerga técnica y el miedo a gestionar claves privadas.
- Esta brecha impide la participación masiva en gobernanza descentralizada, gestión comunitaria y economías tokenizadas, perpetuando la exclusión financiera y la desigualdad.

### Idea o solución (resumen)
- Eliminar la barrera entre Web2 y Web3: registro con email y creación automática de wallets.
- Plataforma de eventos y recompensas con múltiples formas de participación (digital, QR presencial y actividades virtuales).
- Puntos universales tokenizados (UPT) redimibles e intercambiables; integración de swap con otros tokens.
- Gobernanza colectiva: propuestas y actividades votadas según participación, democratizando decisiones.
- Arquitectura híbrida que expone transparencia y seguridad blockchain sin necesidad de conocimientos técnicos, fomentando ecosistemas inclusivos.

## Características clave
- Onboarding sin fricción (email) con wallet creada automáticamente.
- Gestión de eventos, actividades y participación (suscripción, QR, virtual).
- Token UPT (ERC20) y sistema de recompensas gamificado.
- Swap entre UPT y otros tokens (por ejemplo, PAS) con bajas comisiones.
- Gobernanza tipo DAO: propuestas y votaciones on-chain.
- UI de pruebas para contratos: lectura y escritura con formularios y modales en la ruta `/test`.

## Tecnologías principales
- Next.js (App Router) y Vercel para despliegue.
- Tailwind CSS + shadcn/ui para componentes.
- Privy para autenticación y creación de wallets.
- Wagmi + viem para interacción con contratos.

## Inicio rápido (desarrollo local)
1. Clona el repositorio:
   ```bash
   git clone https://github.com/SrJuanF/UnitPoints.git
   cd UnitPoints
   ```
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Configura variables de entorno (por ejemplo en `.env.local`):
   ```bash
   NEXT_PUBLIC_PRIVY_APP_ID=tu_app_id_de_privy
   NEXT_PUBLIC_PRIVY_AUTH_URL=https://api.privy.io
   # Agrega aquí otras variables necesarias (RPC, direcciones de contratos, etc.)
   ```
4. Inicia el entorno de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre `http://localhost:3000` y navega a `/test` para la UI de pruebas de contratos.

## UI de pruebas de contratos
- Lectura: `components/test/read-contracts.tsx` con entradas pequeñas para parámetros y resultados abajo.
- Escritura: `components/test/write-contracts.tsx` con modales para ingresar parámetros, mostrando hash y estado de la transacción.
- Los scripts de los contratos están en `hooks/contracts-frontend/scripts/` y las direcciones/ABIs en `hooks/contracts-frontend/addresses` y `hooks/contracts-frontend/abis`.

## Despliegue
- Vercel detecta automáticamente el proyecto Next.js. No se requiere `vercel.json`.
- Configura las variables de entorno en Vercel (Production y Preview) y despliega.
- Demo público: https://unit-points-1.vercel.app/

## Estructura del proyecto (parcial)
- `app/` – páginas y layout (App Router).
- `components/` – UI y módulos funcionales (auth, eventos, test, etc.).
- `hooks/` – lógica de negocio y helpers para contratos y entidades.
- `lib/` – utilidades, configuraciones y constantes.

## Contribución
- Usa mensajes de commit claros (por ejemplo, estilo Conventional Commits: `feat:`, `fix:`, `docs:`).
- Crea PRs con descripción del cambio y pruebas manuales cuando aplique.

## Licencia
- Por definir.