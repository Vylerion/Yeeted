"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Car } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';


function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48px" height="48px">
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.902,36.631,44,30.836,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
        </svg>
    );
}

function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.01,2.07c-2.03,0-3.34,1.15-4.25,2.12-1.01,1.06-1.8,2.57-1.8,4.27,0,2.19,1.06,3.61,2.5,4.55.51.33.95.6,1.48.6,0.49,0,.81-0.21,1.3-0.21s0.82,0.21,1.33,0.21c0.55,0,1-0.28,1.51-0.62,1.4-0.93,2.39-2.3,2.39-4.46,0-1.72-0.69-3.26-1.8-4.32-0.91-0.87-2.06-1.96-3.65-1.96Zm-3,13.1c-0.7,0-1.57-0.4-2.18-1.2-0.56-0.74-1.02-1.78-1.02-2.95,0-1.29,0.51-2.45,1.21-3.2,0.68-0.72,1.6-1.15,2.3-1.15,0.7,0,1.55,0.4,2.15,1.15,0.58,0.71,1,1.83,1,2.9,0,1.3-0.5,2.49-1.2,3.22-0.68,0.71-1.63,1.13-2.26,1.13Z"/>
        </svg>
    );
}

function AutoTempestIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
            <path d="M12 12.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 3.5 12 3.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-7c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5z" fill="currentColor"/>
            <path d="M12 14c-4.67 0-8.5 2.91-8.5 6.5v1.5h17v-1.5c0-3.59-3.83-6.5-8.5-6.5zm-6.5 6.5c.34-2.04 3.03-4.5 6.5-4.5s6.16 2.46 6.5 4.5h-13z" fill="currentColor"/>
        </svg>
    );
}


export default function AuthPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { signUp, signIn, signInWithGoogle, signInWithApple } = useAuth();

  const [nameUp, setNameUp] = useState('');
  const [emailUp, setEmailUp] = useState('');
  const [passwordUp, setPasswordUp] = useState('');
  const [emailIn, setEmailIn] = useState('');
  const [passwordIn, setPasswordIn] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isValidEmail(emailUp)) {
      setError("Please enter a valid email address.");
      return;
    }
    try {
      await signUp(emailUp, passwordUp);
      toast({
        title: "Account Created!",
        description: "You've successfully signed up. Welcome to AutoVerse!",
      });
      router.push('/profile');
    } catch (err: any) {
      setError(err.message);
    }
  };
  
  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
     if (!isValidEmail(emailIn)) {
      setError("Please enter a valid email address.");
      return;
    }
    try {
      await signIn(emailIn, passwordIn);
       toast({
        title: "Signed In!",
        description: "Welcome back to AutoVerse!",
      });
      router.push('/profile');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSocialSignIn = async (provider: 'google' | 'apple') => {
    setError(null);
    try {
      const signInMethod = provider === 'google' ? signInWithGoogle : signInWithApple;
      await signInMethod();
      toast({
        title: "Signed In!",
        description: `Welcome to AutoVerse!`,
      });
      router.push('/profile');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
            <Link href="/" className="flex items-center gap-2 justify-center">
                <Car className="h-8 w-8 text-primary" />
                <span className="font-bold text-2xl">AutoVerse</span>
            </Link>
        </div>
        <Tabs defaultValue="sign-up" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
            <TabsTrigger value="sign-in">Sign In</TabsTrigger>
          </TabsList>
          <TabsContent value="sign-up">
            <Card>
              <form onSubmit={handleSignUp}>
                <CardHeader>
                  <CardTitle>Create an Account</CardTitle>
                  <CardDescription>
                    Join the AutoVerse experience. Enter your details below to get started.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="name-up">Full Name</Label>
                    <Input id="name-up" type="text" placeholder="John Doe" required value={nameUp} onChange={(e) => setNameUp(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-up">Email</Label>
                    <Input id="email-up" type="email" placeholder="m@example.com" required value={emailUp} onChange={(e) => setEmailUp(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-up">Password</Label>
                    <Input id="password-up" type="password" required value={passwordUp} onChange={(e) => setPasswordUp(e.target.value)} />
                  </div>
                   <Button type="submit" className="w-full">Create Account</Button>
                </CardContent>
                <CardFooter>
                  <div className="w-full">
                     <div className="relative my-4">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <Button variant="outline" type="button" onClick={() => handleSocialSignIn('google')}><GoogleIcon className="mr-2 h-5 w-5"/> Google</Button>
                      <Button variant="outline" type="button" onClick={() => handleSocialSignIn('apple')}><AppleIcon className="mr-2 h-5 w-5"/> Apple</Button>
                      <Button variant="outline" type="button"><AutoTempestIcon className="mr-2 h-5 w-5"/> AutoTempest</Button>
                    </div>
                  </div>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          <TabsContent value="sign-in">
            <Card>
              <form onSubmit={handleSignIn}>
                <CardHeader>
                  <CardTitle>Welcome Back</CardTitle>
                  <CardDescription>
                    Sign in to your account to continue your journey with AutoVerse.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="email-in">Email</Label>
                    <Input id="email-in" type="email" placeholder="m@example.com" required value={emailIn} onChange={(e) => setEmailIn(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-in">Password</Label>
                    <Input id="password-in" type="password" required value={passwordIn} onChange={(e) => setPasswordIn(e.target.value)} />
                  </div>
                  <Button type="submit" className="w-full">Sign In</Button>
                </CardContent>
                 <CardFooter>
                  <div className="w-full">
                    <div className="relative my-4">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">Or sign in with</span>
                      </div>
                    </div>
                     <div className="grid grid-cols-3 gap-2">
                      <Button variant="outline" type="button" onClick={() => handleSocialSignIn('google')}><GoogleIcon className="mr-2 h-5 w-5"/> Google</Button>
                      <Button variant="outline" type="button" onClick={() => handleSocialSignIn('apple')}><AppleIcon className="mr-2 h-5 w-5"/> Apple</Button>
                      <Button variant="outline" type="button"><AutoTempestIcon className="mr-2 h-5 w-5"/> AutoTempest</Button>
                    </div>
                  </div>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
