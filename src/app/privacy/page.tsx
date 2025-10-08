
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AnimatedSection } from '@/components/animated-section';

export default function PrivacyPage() {
  const router = useRouter();

  const sections = [
    {
      lang: "English",
      title: "Privacy Policy",
      content: [
        {
          heading: "1. Information We Collect",
          body: "We collect information you provide directly to us, such as when you create an account, fill out a form, or communicate with us. This may include personal details like your name, email, and phone number."
        },
        {
          heading: "2. How We Use Your Information",
          body: "We use the information we collect to provide, maintain, and improve our services, including to process transactions, develop new products, and personalize your experience on AutoVerse."
        },
        {
            heading: "3. Data Security",
            body: "We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction."
        }
      ]
    },
    {
      lang: "German (Deutsch)",
      title: "Datenschutzrichtlinie",
      content: [
        {
          heading: "1. Von uns erfasste Informationen",
          body: "Wir erfassen Informationen, die Sie uns direkt zur Verfügung stellen, z. B. wenn Sie ein Konto erstellen, ein Formular ausfüllen oder mit uns kommunizieren. Dies können persönliche Daten wie Ihr Name, Ihre E-Mail-Adresse und Ihre Telefonnummer sein."
        },
        {
          heading: "2. Wie wir Ihre Informationen verwenden",
          body: "Wir verwenden die von uns erfassten Informationen, um unsere Dienste bereitzustellen, zu warten und zu verbessern, einschließlich der Abwicklung von Transaktionen, der Entwicklung neuer Produkte und der Personalisierung Ihrer Erfahrung auf AutoVerse."
        },
        {
            heading: "3. Datensicherheit",
            body: "Wir ergreifen angemessene Maßnahmen, um Ihre Daten vor Verlust, Diebstahl, Missbrauch und unbefugtem Zugriff, Offenlegung, Änderung und Zerstörung zu schützen."
        }
      ]
    },
    {
      lang: "Italian (Italiano)",
      title: "Politica sulla Privacy",
      content: [
        {
          heading: "1. Informazioni che raccogliamo",
          body: "Raccogliamo le informazioni che ci fornisci direttamente, ad esempio quando crei un account, compili un modulo o comunichi con noi. Ciò può includere dettagli personali come nome, email e numero di telefono."
        },
        {
          heading: "2. Come utilizziamo le tue informazioni",
          body: "Utilizziamo le informazioni che raccogliamo per fornire, mantenere e migliorare i nostri servizi, incluso per elaborare transazioni, sviluppare nuovi prodotti e personalizzare la tua esperienza su AutoVerse."
        },
        {
            heading: "3. Sicurezza dei dati",
            body: "Adottiamo misure ragionevoli per proteggere le informazioni su di te da perdita, furto, uso improprio e accesso non autorizzato, divulgazione, alterazione e distruzione."
        }
      ]
    },
    {
      lang: "Japanese (日本語)",
      title: "プライバシーポリシー",
      content: [
        {
          heading: "1. 収集する情報",
          body: "アカウントの作成、フォームへの記入、または当社との通信など、お客様が直接当社に提供する情報を収集します。これには、お客様の名前、電子メール、電話番号などの個人情報が含まれる場合があります。"
        },
        {
          heading: "2. お客様の情報の使用方法",
          body: "収集した情報は、取引の処理、新製品の開発、AutoVerseでのエクスペリエンスのパーソナライズなど、当社のサービスを提供、維持、改善するために使用します。"
        },
        {
            heading: "3. データセキュリティ",
            body: "当社は、お客様に関する情報の損失、盗難、誤用、不正アクセス、開示、改ざん、破壊から保護するための合理的な措置を講じます。"
        }
      ]
    },
    {
      lang: "Chinese (中文)",
      title: "隐私政策",
      content: [
        {
          heading: "1. 我们收集的信息",
          body: "我们收集您直接提供给我们的信息，例如当您创建帐户、填写表格或与我们沟通时。这可能包括您的姓名、电子邮件和电话号码等个人详细信息。"
        },
        {
          heading: "2. 我们如何使用您的信息",
          body: "我们使用收集的信息来提供、维护和改进我们的服务，包括处理交易、开发新产品以及个性化您在 AutoVerse 上的体验。"
        },
        {
            heading: "3. 数据安全",
            body: "我们采取合理措施，帮助保护您的信息免遭丢失、盗窃、滥用和未经授权的访问、披露、更改和破坏。"
        }
      ]
    },
    {
      lang: "French (Français)",
      title: "Politique de Confidentialité",
      content: [
        {
          heading: "1. Informations que nous collectons",
          body: "Nous collectons les informations que vous nous fournissez directement, par exemple lorsque vous créez un compte, remplissez un formulaire ou communiquez avec nous. Cela peut inclure des détails personnels comme votre nom, votre adresse e-mail et votre numéro de téléphone."
        },
        {
          heading: "2. Comment nous utilisons vos informations",
          body: "Nous utilisons les informations que nous collectons pour fournir, maintenir et améliorer nos services, y compris pour traiter les transactions, développer de nouveaux produits et personnaliser votre expérience sur AutoVerse."
        },
        {
            heading: "3. Sécurité des données",
            body: "Nous prenons des mesures raisonnables pour aider à protéger les informations vous concernant contre la perte, le vol, l'utilisation abusive et l'accès, la divulgation, l'altération et la destruction non autorisés."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Button>
            <div className="flex-1 text-center">
                <Link href="/" className="flex items-center gap-2 justify-center">
                    <Car className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">AutoVerse</span>
                </Link>
            </div>
            <div className="w-8"></div> {/* Spacer */}
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
              <Shield className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Privacy Policy</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              Your privacy is important to us.
            </p>
          </AnimatedSection>
          
          <AnimatedSection>
            <Card className="max-w-4xl mx-auto">
              <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                  {sections.map((section, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-xl font-semibold">{section.lang}</AccordionTrigger>
                      <AccordionContent className="pt-4">
                        <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                        <div className="space-y-4">
                          {section.content.map((item, itemIndex) => (
                            <div key={itemIndex}>
                              <h3 className="text-lg font-semibold">{item.heading}</h3>
                              <p className="text-muted-foreground">{item.body}</p>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}
