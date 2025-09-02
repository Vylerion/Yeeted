"use client";

import Link from 'next/link';
import { ArrowLeft, Car, User, Bell, CreditCard, Shield, Settings, LogOut, KeyRound, Smartphone, ShieldAlert, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SecurityPage() {
    const { user, logOut, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
        router.push('/auth');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Loading...</p>
            </div>
        )
    }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/profile">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to Profile</span>
                </Link>
            </Button>
            <div className="flex-1 text-center">
                <Link href="/" className="flex items-center gap-2 justify-center">
                    <Car className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">AutoVerse</span>
                </Link>
            </div>
            <Button variant="ghost" size="icon" onClick={logOut}>
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Logout</span>
            </Button>
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20 bg-muted/20">
        <div className="container px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Left Column: Profile Card & Navigation */}
            <div className="md:col-span-1 space-y-8">
              <AnimatedSection>
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ''} />
                      <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <CardTitle>{user.displayName ?? 'Welcome'}</CardTitle>
                      <CardDescription className="truncate">{user.email}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </AnimatedSection>
              <AnimatedSection>
                <Card>
                  <CardContent className="p-4">
                    <nav className="flex flex-col gap-2">
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile"><User className="w-4 h-4" /> Profile</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/details"><User className="w-4 h-4" /> Details</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/notifications"><Bell className="w-4 h-4" /> Notifications</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/billing"><CreditCard className="w-4 h-4" /> Billing</Link></Button>
                      <Button variant="secondary" className="justify-start gap-2" asChild><Link href="/profile/security"><Shield className="w-4 h-4" /> Security</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/settings"><Settings className="w-4 h-4" /> Settings</Link></Button>
                    </nav>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            {/* Right Column: Main Content */}
            <div className="md:col-span-2 space-y-8">
               <AnimatedSection>
                 <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><KeyRound className="w-5 h-5"/>Change Password</CardTitle>
                    <CardDescription>Update your password for enhanced security.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                    <Button>Update Password</Button>
                  </CardContent>
                </Card>
              </AnimatedSection>

               <AnimatedSection>
                 <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Smartphone className="w-5 h-5"/>Two-Factor Authentication</CardTitle>
                    <CardDescription>Add an extra layer of security to your account.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <Label htmlFor="2fa-switch">Enable 2FA</Label>
                    <Switch id="2fa-switch" />
                  </CardContent>
                </Card>
              </AnimatedSection>

               <AnimatedSection>
                 <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5"/>Family Accounts</CardTitle>
                    <CardDescription>Manage content and feature restrictions for family members.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="parental-switch" className="flex flex-col gap-1">
                          <span>Enable Parental Guidance</span>
                          <span className="font-normal text-muted-foreground text-sm">Restrict features for linked accounts.</span>
                      </Label>
                      <Switch id="parental-switch" />
                    </div>
                    <Separator />
                    <Button variant="outline" className="w-full">
                      <User className="w-4 h-4 mr-2" />
                      Add Family Member
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
              
               <AnimatedSection>
                 <Card>
                  <CardHeader>
                    <CardTitle>Security Actions</CardTitle>
                    <CardDescription>Report suspicious activity or track your vehicle's location.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline"><ShieldAlert className="w-4 h-4 mr-2"/>Report a Scam</Button>
                    <Button variant="outline"><MapPin className="w-4 h-4 mr-2"/>Track Vehicle</Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
