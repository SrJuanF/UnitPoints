

"use client"

import { useState } from "react"
import { Address } from "viem"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

// CompanyManager reads
import { isActiveCompany, getCompany, getCompanyEvents } from "@/hooks/contracts-frontend/scripts/companyManager"
// EventManager reads
import { useGetEventInfo, useGetActivityInfo, useGetEventActivities, useGetNextEventId } from "@/hooks/contracts-frontend/scripts/eventManager"
// UnitPointsTokens reads
import { name, symbol, decimals, totalSupply, balanceOf, allowance, sectorDescription } from "@/hooks/contracts-frontend/scripts/unitPointsTokens"
// UserManager reads
import { isUserRegistered, isUserSubscribed, getUserSubscribedEvents, getUser } from "@/hooks/contracts-frontend/scripts/userManager"

export function ReadContracts() {
  // UnitPointsTokens basic info (no params)
  const tokenName = name()
  const tokenSymbol = symbol()
  const tokenDecimals = decimals()
  const tokenTotalSupply = totalSupply()
  const tokenSectorDescription = sectorDescription()

  // balanceOf & allowance inputs
  const [balanceAddress, setBalanceAddress] = useState<string>("")
  const balanceHook = balanceOf(balanceAddress as Address)

  const [ownerAddress, setOwnerAddress] = useState<string>("")
  const [spenderAddress, setSpawnerAddress] = useState<string>("")
  const tokenAllowance = allowance(ownerAddress as Address, spenderAddress as Address)

  // CompanyManager inputs
  const [companyAddr, setCompanyAddr] = useState<string>("")
  const isActiveCompanyHook = isActiveCompany(companyAddr as Address)
  const companyInfoHook = getCompany(companyAddr as Address)
  const companyEventsHook = getCompanyEvents(companyAddr as Address)

  // EventManager inputs
  const [eventIdStr, setEventIdStr] = useState<string>("")
  const eventId = eventIdStr ? BigInt(eventIdStr) : (undefined as unknown as bigint)
  const eventInfoHook = eventIdStr ? useGetEventInfo(eventId) : ({} as any)
  const eventActivitiesHook = eventIdStr ? useGetEventActivities(eventId) : ({} as any)
  const nextEventIdHook = useGetNextEventId()

  const [activityName, setActivityName] = useState<string>("")
  const activityInfoHook = eventIdStr && activityName ? useGetActivityInfo(eventId, activityName) : ({} as any)

  // UserManager inputs
  const [userAddr, setUserAddr] = useState<string>("")
  const userRegisteredHook = isUserRegistered(userAddr as Address)
  const userInfoHook = getUser(userAddr as Address)

  const [subEventIdStr, setSubEventIdStr] = useState<string>("")
  const subEventId = subEventIdStr ? BigInt(subEventIdStr) : (undefined as unknown as bigint)
  const userSubscribedHook = isUserSubscribed(userAddr as Address, subEventId as bigint)
  const userSubscribedEventsHook = getUserSubscribedEvents(userAddr as Address)

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* UnitPointsTokens basic info */}
      <Card>
        <CardHeader>
          <CardTitle>UnitPointsTokens - Información básica</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Label>Nombre</Label>
            <div>{tokenName ?? "-"}</div>
            <Label>Símbolo</Label>
            <div>{tokenSymbol ?? "-"}</div>
            <Label>Decimales</Label>
            <div>{tokenDecimals ?? "-"}</div>
            <Label>Suministro total</Label>
            <div>{tokenTotalSupply ? tokenTotalSupply.toString() : "-"}</div>
            <Label>Sector</Label>
            <div>{tokenSectorDescription ?? "-"}</div>
          </div>
        </CardContent>
      </Card>

      {/* balanceOf & allowance */}
      <Card>
        <CardHeader>
          <CardTitle>UnitPointsTokens - balanceOf y allowance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Dirección (balanceOf)</Label>
            <Input placeholder="0x..." value={balanceAddress} onChange={(e) => setBalanceAddress(e.target.value)} />
            <div className="text-sm">Balance: {balanceHook?.data ? (balanceHook.data as bigint).toString() : "-"}</div>
            <Button variant="secondary" onClick={() => balanceHook?.refetch?.()}>Consultar balance</Button>
          </div>
          <div className="space-y-2">
            <Label>Owner (allowance)</Label>
            <Input placeholder="0x..." value={ownerAddress} onChange={(e) => setOwnerAddress(e.target.value)} />
            <Label>Spender (allowance)</Label>
            <Input placeholder="0x..." value={spenderAddress} onChange={(e) => setSpawnerAddress(e.target.value)} />
            <div className="text-sm">Allowance: {tokenAllowance ? tokenAllowance.toString() : "-"}</div>
          </div>
        </CardContent>
      </Card>

      {/* CompanyManager */}
      <Card>
        <CardHeader>
          <CardTitle>CompanyManager</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label>Dirección de la empresa</Label>
          <Input placeholder="0x..." value={companyAddr} onChange={(e) => setCompanyAddr(e.target.value)} />
          <div className="text-sm">¿Activa?: {isActiveCompanyHook?.data === undefined ? "-" : String(isActiveCompanyHook.data)}</div>
          <div className="text-sm">Info: <pre className="whitespace-pre-wrap break-words">{companyInfoHook?.data ? JSON.stringify(companyInfoHook.data, null, 2) : "-"}</pre></div>
          <div className="text-sm">Eventos: <pre className="whitespace-pre-wrap break-words">{companyEventsHook?.data ? JSON.stringify(companyEventsHook.data, null, 2) : "-"}</pre></div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => isActiveCompanyHook?.refetch?.()}>Consultar estado</Button>
          <Button className="ml-2" onClick={() => companyInfoHook?.refetch?.()}>Consultar info</Button>
          <Button className="ml-2" onClick={() => companyEventsHook?.refetch?.()}>Consultar eventos</Button>
        </CardFooter>
      </Card>

      {/* EventManager */}
      <Card>
        <CardHeader>
          <CardTitle>EventManager</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label>ID de evento</Label>
            <Input type="number" placeholder="ej. 1" value={eventIdStr} onChange={(e) => setEventIdStr(e.target.value)} />
            <Button variant="secondary" onClick={() => eventInfoHook?.refetch?.()}>Consultar evento</Button>
            <div className="text-sm">Evento: <pre className="whitespace-pre-wrap break-words">{eventInfoHook?.data ? JSON.stringify(eventInfoHook.data, null, 2) : "-"}</pre></div>
          </div>
          <div className="space-y-2">
            <Label>Nombre de actividad</Label>
            <Input placeholder="ej. vote-proposal" value={activityName} onChange={(e) => setActivityName(e.target.value)} />
            <Button variant="secondary" onClick={() => activityInfoHook?.refetch?.()}>Consultar actividad</Button>
            <div className="text-sm">Actividad: <pre className="whitespace-pre-wrap break-words">{activityInfoHook?.data ? JSON.stringify(activityInfoHook.data, null, 2) : "-"}</pre></div>
          </div>
          <div className="space-y-2">
            <Button variant="secondary" onClick={() => eventActivitiesHook?.refetch?.()}>Consultar actividades del evento</Button>
            <div className="text-sm">Actividades: <pre className="whitespace-pre-wrap break-words">{eventActivitiesHook?.data ? JSON.stringify(eventActivitiesHook.data, null, 2) : "-"}</pre></div>
          </div>
          <div className="space-y-2">
            <Label>Próximo ID de evento</Label>
            <div className="text-sm">{nextEventIdHook?.data ? (nextEventIdHook.data as bigint).toString() : "-"}</div>
          </div>
        </CardContent>
      </Card>

      {/* UserManager */}
      <Card>
        <CardHeader>
          <CardTitle>UserManager</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label>Dirección de usuario</Label>
          <Input placeholder="0x..." value={userAddr} onChange={(e) => setUserAddr(e.target.value)} />
          <div className="text-sm">¿Registrado?: {userRegisteredHook?.data === undefined ? "-" : String(userRegisteredHook.data)}</div>
          <div className="text-sm">Info: <pre className="whitespace-pre-wrap break-words">{userInfoHook?.data ? JSON.stringify(userInfoHook.data, null, 2) : "-"}</pre></div>
          <div className="space-y-2">
            <Label>Event ID (suscripción)</Label>
            <Input type="number" value={subEventIdStr} onChange={(e) => setSubEventIdStr(e.target.value)} />
            <div className="text-sm">¿Suscrito al evento?: {userSubscribedHook?.data === undefined ? "-" : String(userSubscribedHook.data)}</div>
          </div>
          <div className="text-sm">Eventos suscritos: <pre className="whitespace-pre-wrap break-words">{userSubscribedEventsHook?.data ? JSON.stringify(userSubscribedEventsHook.data, null, 2) : "-"}</pre></div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => userRegisteredHook?.refetch?.()}>Consultar registro</Button>
          <Button className="ml-2" onClick={() => userInfoHook?.refetch?.()}>Consultar usuario</Button>
          <Button className="ml-2" onClick={() => userSubscribedHook?.refetch?.()}>Consultar suscripción</Button>
          <Button className="ml-2" onClick={() => userSubscribedEventsHook?.refetch?.()}>Consultar eventos</Button>
        </CardFooter>
      </Card>
    </div>
  )
}