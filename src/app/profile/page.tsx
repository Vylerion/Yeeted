
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Car, User, Bell, CreditCard, Shield, Settings, LogOut, CarIcon, ShieldCheck, Heart, History, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const user = {
    displayName: "Demo User",
    email: "demo.user@example.com",
    photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
}

export default function ProfilePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/experience">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to Experiences</span>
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
                      <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? user.email ?? ''} />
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
                      <Button variant="secondary" className="justify-start gap-2" asChild><Link href="/profile"><User className="w-4 h-4" /> Profile</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/details"><User className="w-4 h-4" /> Details</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/billing"><CreditCard className="w-4 h-4" /> Billing</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/security"><Shield className="w-4 h-4" /> Security</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/settings"><Settings className="w-4 h-4" /> Settings</Link></Button>
                       <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/dealer"><Store className="w-4 h-4" /> Dealer</Link></Button>
                    </nav>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Store className="w-5 h-5" />
                      Dealer Account
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Upgrade to a dealer account to list and manage your own inventory.</CardDescription>
                    <Button className="w-full mt-4" asChild>
                        <Link href="/profile/dealer">Upgrade Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            {/* Right Column: Main Content */}
            <div className="md:col-span-2 space-y-8">
              <AnimatedSection>
                 <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <History className="w-5 h-5" />
                      Vehicle History
                      </CardTitle>
                    <CardDescription>A record of your vehicle transactions.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <h3 className="font-semibold text-lg">Recently Purchased</h3>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                              <Image src="/images/porsche-911.jpg" alt="Porsche 911" data-ai-hint="sports car" width={100} height={50} className="rounded-md object-cover" />
                              <div>
                                  <h4 className="font-semibold">2024 Porsche 911 GT3</h4>
                                  <p className="text-sm text-muted-foreground">Purchased: July 2024</p>
                              </div>
                          </div>
                          <Button variant="outline">Manage</Button>
                      </div>
                      <h3 className="font-semibold text-lg mt-6">Recently Sold</h3>
                       <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                               <Image src="/images/mustang-mach-e.jpg" alt="Ford Mustang Mach-E" data-ai-hint="electric suv" width={100} height={50} className="rounded-md object-cover" />
                              <div>
                                  <h4 className="font-semibold">2023 Ford Mustang Mach-E</h4>
                                  <p className="text-sm text-muted-foreground">Sold: June 2024</p>
                              </div>
                          </div>
                          <Button variant="outline">View Transaction</Button>
                      </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection>
                <Card>
                  <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                          <Heart className="w-5 h-5" />
                          My Wishlist
                      </CardTitle>
                      <CardDescription>Vehicles you are interested in.</CardDescription>
                  </CardHeader>
                  <CardContent>
                       <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                               <Image src="/images/tesla-model-s.jpg" alt="Tesla Model S" data-ai-hint="electric sedan" width={100} height={50} className="rounded-md object-cover" />
                              <div>
                                  <h3 className="font-semibold">2023 Tesla Model S Plaid</h3>
                                  <p className="text-sm text-muted-foreground">Saved for later</p>
                              </div>
                          </div>
                          <Button variant="secondary">View</Button>
                      </div>
                  </CardContent>
                </Card>
              </AnimatedSection>

              <AnimatedSection>
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Your recent interactions with AutoVerse.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <ul className="space-y-4">
                          <li className="flex items-center gap-4">
                              <div className="p-2 bg-primary/10 rounded-full text-primary"><CarIcon className="w-5 h-5"/></div>
                              <div>
                                  <p>You scheduled a test drive for the <strong>2023 Ford Mustang Mach-E</strong>.</p>
                                  <p className="text-sm text-muted-foreground">2 days ago</p>
                              </div>
                          </li>
                          <li className="flex items-center gap-4">
                              <div className="p-2 bg-primary/10 rounded-full text-primary"><ShieldCheck className="w-5 h-5"/></div>
                              <div>
                                  <p>Your insurance quote for the <strong>Porsche 911 GT3</strong> was updated.</p>
                                  <p className="text-sm text-muted-foreground">1 week ago</p>
                              </div>
                          </li>
                      </ul>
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
