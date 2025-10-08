
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function TermsPage() {
  const router = useRouter();

  const sections = [
    {
      lang: "English",
      title: "Terms of Service",
      content: [
        {
          heading: "1. Introduction",
          body: "Welcome to AutoVerse. These are our terms and conditions for use of the website, which you may access in several ways, including but not limited to the World Wide Web via autoverse.com, mobile phone, and RSS feeds. These terms and conditions apply whenever you access the site, on whatever device."
        },
        {
          heading: "2. Use of this site",
          body: "By using this site, you agree to be bound by these terms and conditions. If you do not agree to be bound by all of the following terms please do not access, use and/or contribute to autoverse.com."
        },
        {
            heading: "3. Changes to these terms",
            body: "AutoVerse reserves the right to change these terms from time to time and so you should check these terms regularly. Your continued use of this site will be deemed acceptance of the updated or amended terms."
        }
      ]
    },
    {
      lang: "German (Deutsch)",
      title: "Nutzungsbedingungen",
      content: [
        {
          heading: "1. Einleitung",
          body: "Willkommen bei AutoVerse. Dies sind unsere Nutzungsbedingungen für die Website, auf die Sie auf verschiedene Weisen zugreifen können. Diese Bedingungen gelten, wann immer Sie auf die Website zugreifen, unabhängig vom Gerät."
        },
        {
          heading: "2. Nutzung dieser Website",
          body: "Durch die Nutzung dieser Website erklären Sie sich mit diesen Nutzungsbedingungen einverstanden. Wenn Sie nicht an alle folgenden Bedingungen gebunden sein möchten, greifen Sie bitte nicht auf autoverse.com zu."
        },
        {
            heading: "3. Änderungen dieser Bedingungen",
            body: "AutoVerse behält sich das Recht vor, diese Bedingungen von Zeit zu Zeit zu ändern. Daher sollten Sie diese Bedingungen regelmäßig überprüfen. Ihre fortgesetzte Nutzung dieser Website gilt als Annahme der aktualisierten oder geänderten Bedingungen."
        }
      ]
    },
    {
      lang: "Italian (Italiano)",
      title: "Termini di Servizio",
      content: [
        {
          heading: "1. Introduzione",
          body: "Benvenuti in AutoVerse. Questi sono i nostri termini e condizioni per l'uso del sito web. Questi termini e condizioni si applicano ogni volta che accedi al sito, su qualsiasi dispositivo."
        },
        {
          heading: "2. Uso di questo sito",
          body: "Utilizzando questo sito, accetti di essere vincolato da questi termini e condizioni. Se non accetti di essere vincolato da tutti i seguenti termini, ti preghiamo di non accedere e/o utilizzare autoverse.com."
        },
        {
            heading: "3. Modifiche a questi termini",
            body: "AutoVerse si riserva il diritto di modificare questi termini di volta in volta, pertanto è necessario controllarli regolarmente. L'uso continuato di questo sito sarà considerato come accettazione dei termini aggiornati o modificati."
        }
      ]
    },
    {
      lang: "Japanese (日本語)",
      title: "利用規約",
      content: [
        {
          heading: "1. はじめに",
          body: "AutoVerseへようこそ。これらはウェブサイトの利用規約です。これらの利用規約は、どのデバイスでサイトにアクセスしても適用されます。"
        },
        {
          heading: "2. このサイトの利用",
          body: "このサイトを利用することにより、これらの利用規約に拘束されることに同意したことになります。以下のすべての条件に拘束されることに同意しない場合は、autoverse.comにアクセス、使用、貢献しないでください。"
        },
        {
            heading: "3. 本規約の変更",
            body: "AutoVerseは、本規約を随時変更する権利を留保しますので、定期的に本規約を確認してください。本サイトの継続的な利用は、更新または修正された規約に同意したものとみなされます。"
        }
      ]
    },
    {
      lang: "Chinese (中文)",
      title: "服务条款",
      content: [
        {
          heading: "1. 简介",
          body: "欢迎来到AutoVerse。这些是网站的使用条款和条件。无论您何时访问本网站，无论使用何种设备，这些条款和条件均适用。"
        },
        {
          heading: "2. 使用本网站",
          body: "使用本网站，即表示您同意受这些条款和条件的约束。如果您不同意受以下所有条款的约束，请不要访问、使用和/或贡献autoverse.com。"
        },
        {
            heading: "3. 条款变更",
            body: "AutoVerse保留随时更改这些条款的权利，因此您应定期查看这些条款。您继续使用本网站将被视为接受更新或修订的条款。"
        }
      ]
    },
    {
      lang: "French (Français)",
      title: "Conditions d'Utilisation",
      content: [
        {
          heading: "1. Introduction",
          body: "Bienvenue sur AutoVerse. Ce sont nos termes et conditions d'utilisation du site web, auxquels vous pouvez accéder de plusieurs manières. Ces termes et conditions s'appliquent chaque fois que vous accédez au site, quel que soit l'appareil."
        },
        {
          heading: "2. Utilisation de ce site",
          body: "En utilisant ce site, vous acceptez d'être lié par ces termes and conditions. Si vous n'acceptez pas d'être lié par tous les termes suivants, veuillez ne pas accéder, utiliser et/ou contribuer à autoverse.com."
        },
        {
            heading: "3. Modifications de ces termes",
            body: "AutoVerse se réserve le droit de modifier ces termes de temps à autre et vous devez donc les vérifier régulièrement. Votre utilisation continue de ce site sera considérée comme une acceptation des termes mis à jour ou modifiés."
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
          <div className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
              <FileText className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Terms of Service</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              Please review our terms and conditions.
            </p>
          </div>
          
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
        </div>
      </main>
    </div>
  );
}

    
