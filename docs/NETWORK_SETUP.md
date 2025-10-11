# Configuración de Passet Hub Testnet en MetaMask

## Problema

MetaMask está intentando realizar transacciones en Ethereum Mainnet en lugar de Passet Hub Testnet.

## Solución 1: Cambio Automático desde la App (Recomendado)

1. Conecta tu wallet en la aplicación
2. Ve al Dashboard
3. Si ves una alerta roja "Wrong Network Detected", haz clic en **"Switch Network"**
4. MetaMask te pedirá permiso para cambiar de red - Acepta

## Solución 2: Agregar la Red Manualmente en MetaMask

### Pasos:

1. **Abre MetaMask**

2. **Haz clic en el selector de redes** (arriba a la izquierda)

3. **Selecciona "Add Network" o "Agregar Red"**

4. **Haz clic en "Add a network manually" o "Agregar red manualmente"**

5. **Ingresa los siguientes datos:**

```
Network Name (Nombre de la red):
Polkadot Hub TestNet

RPC URL:
https://testnet-passet-hub-eth-rpc.polkadot.io

Chain ID:
420420422

Currency Symbol:
PAS

Block Explorer URL (opcional):
https://blockscout-passet-hub.parity-testnet.parity.io
```

6. **Haz clic en "Save" o "Guardar"**

7. **Cambia a la nueva red** - Selecciona "Polkadot Hub TestNet" en el selector de redes

## Verificación

Después de cambiar la red, deberías ver:

- ✅ Nombre de la red: **Polkadot Hub TestNet**
- ✅ Balance en **PAS** (no ETH)
- ✅ En el dashboard de la app aparecerá un check verde

## Obtener Fondos de Testnet

Una vez en la red correcta, necesitas fondos PAS para pagar el gas:

### Opción 1: Faucet de Polkadot

🔗 https://faucet.polkadot.io/

1. Visita el faucet
2. Conecta tu wallet o pega tu dirección (0x77BA2...)
3. Selecciona "Passet Hub Testnet"
4. Solicita tokens PAS

### Opción 2: Faucet en Discord/Telegram

Algunos proyectos de Polkadot tienen bots de faucet en sus canales de Discord/Telegram.

## Resumen de la Red

| Campo         | Valor                                                  |
| ------------- | ------------------------------------------------------ |
| **Nombre**    | Polkadot Hub TestNet                                   |
| **Chain ID**  | 420420422                                              |
| **RPC**       | https://testnet-passet-hub-eth-rpc.polkadot.io         |
| **Símbolo**   | PAS                                                    |
| **Decimales** | 12                                                     |
| **Explorer**  | https://blockscout-passet-hub.parity-testnet.parity.io |

## Troubleshooting

### "Network fee Alert" muestra $0.33 ETH

- ✅ Esto es normal - es solo una estimación en USD
- ✅ La transacción real se pagará en **PAS**, no en ETH
- ✅ Asegúrate de estar en la red correcta (verifica el nombre arriba en MetaMask)

### No tengo fondos PAS

- ✅ Usa el faucet: https://faucet.polkadot.io/
- ✅ Solo necesitas una pequeña cantidad para gas (unos 0.1 PAS es suficiente)

### La transacción falla

- ✅ Verifica que estés en Passet Hub Testnet (no en Ethereum Mainnet)
- ✅ Asegúrate de tener fondos PAS suficientes
- ✅ Refresca la página e intenta de nuevo
