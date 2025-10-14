
"use client";

import Link from 'next/link';
import { ArrowLeft, Car, User, Bell, CreditCard, Shield, Settings, LogOut, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const user = {
    displayName: "Demo User",
    email: "demo.user@example.com",
    photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    phoneNumber: "555-123-4567",
    address: "123 Auto Lane",
    city: "Carson",
    state: "CA",
    zip: "90745",
    country: "USA"
}

const countries = [
    { value: 'canada', label: 'Canada' },
    { value: 'china', label: 'China' },
    { value: 'france', label: 'France' },
    { value: 'germany', label: 'Germany' },
    { value: 'italy', label: 'Italy' },
    { value: 'japan', label: 'Japan' },
    { value: 'nigeria', label: 'Nigeria' },
    { value: 'south_africa', label: 'South Africa' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'usa', label: 'United States' },
];

export default function ProfileDetailsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('');


  useEffect(() => {
    setDisplayName(user.displayName || '');
    setPhotoURL(user.photoURL || '');
    setPhoneNumber(user.phoneNumber || '');
    setAddress(user.address || '');
    setCity(user.city || '');
    setState(user.state || '');
    setZip(user.zip || '');
    setCountry(user.country || '');
  }, []);

  const handleSaveChanges = async () => {
    toast({
        title: "Profile Updated!",
        description: "Your changes have been saved successfully.",
    });
  };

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
                      <Button variant="secondary" className="justify-start gap-2" asChild><Link href="/profile/details"><User className="w-4 h-4" /> Details</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/billing"><CreditCard className="w-4 h-4" /> Billing</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/security"><Shield className="w-4 h-4" /> Security</Link></Button>
                      <Button variant="ghost" className="justify-start gap-2" asChild><Link href="/profile/settings"><Settings className="w-4 h-4" /> Settings</Link></Button>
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
                    <CardTitle>Profile Details</CardTitle>
                    <CardDescription>Update your personal information.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input id="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" value={user.email ?? ''} disabled />
                        </div>
                         <div className="space-y-2">
                          <Label htmlFor="avatar">Avatar URL</Label>
                          <Input id="avatar" value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} />
                        </div>
                    </div>

                    <Separator />

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="address">Address</Label>
                                <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="space-y-2 lg:col-span-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="state">State</Label>
                                    <Input id="state" value={state} onChange={(e) => setState(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="zip">ZIP Code</Label>
                                    <Input id="zip" value={zip} onChange={(e) => setZip(e.target.value)} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="country">Country</Label>
                                <Select value={country.toLowerCase()} onValueChange={setCountry}>
                                    <SelectTrigger id="country">
                                        <SelectValue placeholder="Select a country" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {countries.map(country => (
                                            <SelectItem key={country.value} value={country.value}>{country.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    
                    <Button onClick={handleSaveChanges}>Save Changes</Button>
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
