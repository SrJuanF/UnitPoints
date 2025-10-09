"use client";

import { useState } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EmailLogin } from './email-login';
import { Wallet, Mail, Smartphone } from 'lucide-react';

export function AuthModal() {
  const { login, authenticated, ready } = usePrivy();
  const [isOpen, setIsOpen] = useState(false);

  if (!ready) {
    return (
      <Button disabled className="gap-2">
        <Wallet className="h-4 w-4" />
        Loading...
      </Button>
    );
  }

  if (authenticated) {
    return null; // User is already authenticated
  }

  const handleWalletLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error('Wallet login failed:', error);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Smartphone className="h-5 w-5" />
            Connect to UnitPoints
          </CardTitle>
          <CardDescription>
            Choose how you'd like to connect to start earning points
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="wallet" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="wallet" className="flex items-center gap-2">
                <Wallet className="h-4 w-4" />
                Wallet
              </TabsTrigger>
              <TabsTrigger value="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="wallet" className="space-y-4 mt-4">
              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Connect with your existing wallet or create a new one
                </p>
                <Button 
                  onClick={handleWalletLogin}
                  className="w-full gap-2"
                >
                  <Wallet className="h-4 w-4" />
                  Connect Wallet
                </Button>
                <p className="text-xs text-muted-foreground">
                  Supports MetaMask, WalletConnect, Coinbase Wallet, and more
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="email" className="mt-4">
              <EmailLogin />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
