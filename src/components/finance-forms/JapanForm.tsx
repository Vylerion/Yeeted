
"use client";

import { useToast } from '@/hooks/use-toast';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const formSchema = z.object({
  fullName: z.string().min(2),
  address: z.string().min(5),
  phone: z.string().min(10),
  residenceCardNumber: z.string().min(10),
  income: z.coerce.number().min(1),
  loanAmount: z.coerce.number().min(1),
  consent: z.boolean().refine(val => val === true),
});

type FormValues = z.infer<typeof formSchema>;

export function JapanForm() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", address: "", phone: "", residenceCardNumber: "", income: undefined, loanAmount: undefined, consent: false }
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({ title: "申し込みが送信されました" });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>ローン申し込み (日本)</CardTitle>
        <CardDescription>フォームにご記入ください。</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>氏名</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>住所</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>電話番号</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="residenceCardNumber" render={({ field }) => (<FormItem><FormLabel>在留カード番号</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="income" render={({ field }) => (<FormItem><FormLabel>年収 (円)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="loanAmount" render={({ field }) => (<FormItem><FormLabel>希望融資額 (円)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="consent" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div>
                    <FormLabel>同意とポリシー</FormLabel>
                    <FormMessage />
                    <p className="text-sm text-muted-foreground">
                        このボックスにチェックを入れることにより、信用情報機関への照会に同意し、当社の{' '}
                        <Link href="/terms" className="underline hover:text-primary">利用規約</Link> と{' '}
                        <Link href="/privacy" className="underline hover:text-primary">プライバシーポリシー</Link>に同意したことになります。
                    </p>
                  </div>
                </FormItem>
            )} />
            <Button type="submit">申し込む</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
