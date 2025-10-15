
"use client";

import Link from 'next/link';
import { ArrowLeft, Car, User, Bell, CreditCard, Shield, Settings, LogOut, Globe, Wallet, Megaphone, Trash2, Palette, ShoppingCart, Tag, ShieldAlert, Store, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { ThemeCustomizer } from '@/components/theme-customizer';
import { useRouter } from 'next/navigation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

const user = {
    displayName: "Demo User",
    email: "demo.user@example.com",
    photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
}

export default function SettingsPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    const notificationItems = [
        {
            id: 'newsletter',
            category: 'Communication',
            icon: <Megaphone className="w-5 h-5" />,
            label: 'Email Newsletter',
            description: "Receive updates and news from AutoVerse.",
            defaultChecked: true,
        },
        {
            id: 'promotions',
            category: 'Communication',
            icon: <Megaphone className="w-5 h-5" />,
            label: 'Promotional Offers',
            description: "Get notified about special deals and offers.",
            defaultChecked: false,
        },
        {
            id: 'new-bids',
            category: 'Bidding Alerts',
            icon: <Settings className="w-5 h-5" />,
            label: 'New Bids',
            description: "Notify me when someone bids on an item I'm watching.",
            defaultChecked: true,
        },
        {
            id: 'bidding-wars',
            category: 'Bidding Alerts',
            icon: <Settings className="w-5 h-5" />,
            label: 'Bidding Wars',
            description: "Notify me when I am outbid.",
            defaultChecked: true,
        },
        {
            id: 'auction-ending',
            category: 'Bidding Alerts',
            icon: <Settings className="w-5 h-5" />,
            label: 'Auction Ending Soon',
            description: "Get a reminder before an auction ends.",
            defaultChecked: false,
        },
        {
            id: 'purchase-success',
            category: 'Account Activity',
            icon: <User className="w-5 h-5" />,
            label: 'Successful Purchase',
            description: "Notify me when a purchase is completed.",
            defaultChecked: true,
        },
        {
            id: 'item-sold',
            category: 'Account Activity',
            icon: <User className="w-5 h-5" />,
            label: 'Item Sold',
            description: "Notify me when an item I've listed is sold.",
            defaultChecked: true,
        },
        {
            id: 'new-login',
            category: 'Account Activity',
            icon: <User className="w-5 h-5" />,
            label: 'New Login Alert',
            description: "Get a security alert for new device logins.",
            defaultChecked: false,
        }
    ];

    const filteredNotifications = notificationItems.filter(item => 
        item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const groupedNotifications = filteredNotifications.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = { icon: item.icon, items: [] };
        }
        acc[item.category].items.push(item);
        return acc;
    }, {} as Record<string, { icon: JSX.Element, items: typeof notificationItems }>);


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
            <Button variant="ghost" size="icon" onClick={() => router.push('/auth')}>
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
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/billing"><CreditCard className="w-4 h-4" /> Billing</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/security"><Shield className="w-4 h-4" /> Security</Link></Button>
                      <Button variant="secondary" className="justify-start gap-2" asChild><Link href="/profile/settings"><Settings className="w-4 h-4" /> Settings</Link></Button>
                       <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/dealer"><Store className="w-4 h-4" /> Dealer</Link></Button>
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
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Manage your account settings and preferences.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {/* Theme Customizer */}
                    <div>
                      <h3 className="font-semibold mb-4 flex items-center gap-2"><Palette className="w-5 h-5" /> Theme</h3>
                      <ThemeCustomizer />
                    </div>

                    <Separator />

                    {/* Language & Region */}
                    <div>
                      <h3 className="font-semibold mb-4 flex items-center gap-2"><Globe className="w-5 h-5" /> Language & Region</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="language">Language</Label>
                          <Select defaultValue="en">
                            <SelectTrigger id="language">
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Español</SelectItem>
                              <SelectItem value="fr">Français</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="currency">Currency</Label>
                          <Select defaultValue="usd">
                            <SelectTrigger id="currency">
                              <SelectValue placeholder="Select currency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="usd">USD</SelectItem>
                              <SelectItem value="eur">EUR</SelectItem>
                              <SelectItem value="gbp">GBP</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* Notification Preferences */}
                    <div>
                      <h3 className="font-semibold mb-4 flex items-center gap-2"><Bell className="w-5 h-5" /> Notifications</h3>
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Search notifications..." 
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                      <Accordion type="multiple" defaultValue={Object.keys(groupedNotifications)} className="w-full">
                        {Object.entries(groupedNotifications).map(([category, { icon, items }]) => (
                             <AccordionItem key={category} value={category}>
                                <AccordionTrigger>
                                    <h4 className="font-semibold flex items-center gap-2">{icon} {category}</h4>
                                </AccordionTrigger>
                                <AccordionContent className="space-y-4 pt-4">
                                    {items.map(item => (
                                        <div key={item.id} className="flex items-center justify-between">
                                            <Label htmlFor={item.id} className="flex flex-col gap-1">
                                                <span className="flex items-center gap-2">{item.label}</span>
                                                <span className="font-normal text-muted-foreground text-sm">{item.description}</span>
                                            </Label>
                                            <Switch id={item.id} defaultChecked={item.defaultChecked} />
                                        </div>
                                    ))}
                                </AccordionContent>
                             </AccordionItem>
                        ))}
                    </Accordion>
                    </div>

                    <Separator />

                    {/* Account Management */}
                    <div>
                      <h3 className="font-semibold mb-4 flex items-center gap-2"><Trash2 className="w-5 h-5" /> Account Management</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Button variant="outline">Deactivate Account</Button>
                          <Button variant="destructive">Delete Account</Button>
                       </div>
                       <p className="text-sm text-muted-foreground mt-2">Permanently delete your account and all associated data. This action cannot be undone.</p>
                    </div>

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

    