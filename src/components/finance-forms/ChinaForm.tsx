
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
  idCardNumber: z.string().length(18),
  phone: z.string().min(11),
  income: z.coerce.number().min(1),
  loanAmount: z.coerce.number().min(1),
  consent: z.boolean().refine(val => val === true),
});

type FormValues = z.infer<typeof formSchema>;

export function ChinaForm() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", idCardNumber: "", phone: "", income: undefined, loanAmount: undefined, consent: false }
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({ title: "申请已提交" });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>贷款申请 (中国)</CardTitle>
        <CardDescription>请填写表格。</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>姓名</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="idCardNumber" render={({ field }) => (<FormItem><FormLabel>身份证号码</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>手机号码</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="income" render={({ field }) => (<FormItem><FormLabel>年收入 (人民币)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="loanAmount" render={({ field }) => (<FormItem><FormLabel>贷款金额 (人民币)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="consent" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div>
                    <FormLabel>同意征信与条款</FormLabel>
                    <FormMessage />
                    <p className="text-sm text-muted-foreground">
                        勾选此框即表示您授权征信查询并同意我们的{' '}
                        <Link href="/terms" className="underline hover:text-primary">服务条款</Link> 和{' '}
                        <Link href="/privacy" className="underline hover:text-primary">隐私政策</Link>。
                    </p>
                  </div>
                </FormItem>
            )} />
            <Button type="submit">提交申请</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
