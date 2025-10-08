
"use client";

import Link from 'next/link';
import { ArrowLeft, Car, User, Bell, CreditCard, Shield, Settings, LogOut, Megaphone, ShoppingCart, Tag, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { useRouter } from 'next/navigation';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const user = {
    displayName: "Demo User",
    email: "demo.user@example.com",
    photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
}

export default function NotificationsPage() {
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

      <main className="flex-1 py-12 md:py-20">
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
                      <Button variant="secondary" className="justify-start gap-2" asChild><Link href="/profile/notifications"><Bell className="w-4 h-4" /> Notifications</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/billing"><CreditCard className="w-4 h-4" /> Billing</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/security"><Shield className="w-4 h-4" /> Security</Link></Button>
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
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Manage your notification settings.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="multiple" defaultValue={['item-1', 'item-2', 'item-3']} className="w-full">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>
                            <h3 className="font-semibold flex items-center gap-2"><Megaphone className="w-5 h-5" /> Communication Preferences</h3>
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
                            <h3 className="font-semibold flex items-center gap-2"><Bell className="w-5 h-5" /> Bidding Alerts</h3>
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
                            <h3 className="font-semibold flex items-center gap-2"><User className="w-5 h-5" /> Account Activity</h3>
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
