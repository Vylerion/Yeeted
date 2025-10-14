
"use client";

import Link from 'next/link';
import { ArrowLeft, Car, User, Bell, CreditCard, Shield, Settings, LogOut, Globe, Wallet, Megaphone, Trash2, Palette, ShoppingCart, Tag, ShieldAlert, Store } from 'lucide-react';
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

const user = {
    displayName: "Demo User",
    email: "demo.user@example.com",
    photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
}

export default function SettingsPage() {
    const router = useRouter();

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
                      <Accordion type="multiple" defaultValue={['item-1']} className="w-full">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>
                            <h4 className="font-semibold flex items-center gap-2"><Megaphone className="w-5 h-5" /> Communication</h4>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="newsletter" className="flex flex-col gap-1">
                                    <span>Email Newsletter</span>
                                    <span className="font-normal text-muted-foreground text-sm">Receive updates and news from AutoVerse.</span>
                                </Label>
                                <Switch id="newsletter" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="promotions" className="flex flex-col gap-1">
                                    <span>Promotional Offers</span>
                                    <span className="font-normal text-muted-foreground text-sm">Get notified about special deals and offers.</span>
                                </Label>
                                <Switch id="promotions" />
                            </div>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                        <AccordionTrigger>
                            <h4 className="font-semibold flex items-center gap-2"><Settings className="w-5 h-5" /> Bidding Alerts</h4>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="new-bids" className="flex flex-col gap-1">
                                    <span>New Bids</span>
                                    <span className="font-normal text-muted-foreground text-sm">Notify me when someone bids on an item I'm watching.</span>
                                </Label>
                                <Switch id="new-bids" defaultChecked />
                            </div>
                             <div className="flex items-center justify-between">
                                <Label htmlFor="bidding-wars" className="flex flex-col gap-1">
                                    <span>Bidding Wars</span>
                                    <span className="font-normal text-muted-foreground text-sm">Notify me when I am outbid.</span>
                                </Label>
                                <Switch id="bidding-wars" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="auction-ending" className="flex flex-col gap-1">
                                    <span>Auction Ending Soon</span>
                                    <span className="font-normal text-muted-foreground text-sm">Get a reminder before an auction ends.</span>
                                </Label>
                                <Switch id="auction-ending" />
                            </div>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-3">
                        <AccordionTrigger>
                            <h4 className="font-semibold flex items-center gap-2"><User className="w-5 h-5" /> Account Activity</h4>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="purchase-success" className="flex flex-col gap-1">
                                    <span className="flex items-center gap-2"><ShoppingCart className="w-4 h-4"/> Successful Purchase</span>
                                    <span className="font-normal text-muted-foreground text-sm">Notify me when a purchase is completed.</span>
                                </Label>
                                <Switch id="purchase-success" defaultChecked />
                            </div>
                             <div className="flex items-center justify-between">
                                <Label htmlFor="item-sold" className="flex flex-col gap-1">
                                    <span className="flex items-center gap-2"><Tag className="w-4 h-4"/> Item Sold</span>
                                    <span className="font-normal text-muted-foreground text-sm">Notify me when an item I've listed is sold.</span>
                                </Label>
                                <Switch id="item-sold" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="new-login" className="flex flex-col gap-1">
                                    <span className="flex items-center gap-2"><ShieldAlert className="w-4 h-4"/> New Login Alert</span>
                                    <span className="font-normal text-muted-foreground text-sm">Get a security alert for new device logins.</span>
                                </Label>
                                <Switch id="new-login" />
                            </div>
                        </AccordionContent>
                      </AccordionItem>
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
