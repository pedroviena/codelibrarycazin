
import { PageHeader } from '@/components/page-header';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2, Puzzle, FileCode, ArrowRight, Bot } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Biblioteca de Efeitos',
    description: 'Explore uma coleção de efeitos visuais modernos para dar vida à sua UI.',
    href: '/effects',
    icon: <Wand2 className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Biblioteca de Componentes',
    description: 'Navegue por componentes reutilizáveis para construir interfaces mais rápidas e consistentes.',
    href: '/components',
    icon: <Puzzle className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Biblioteca de Snippets',
    description: 'Encontre trechos de código e utilitários úteis para otimizar seu processo de desenvolvimento.',
    href: '/snippets',
    icon: <FileCode className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Automações n8n',
    description: 'Descubra fluxos de trabalho prontos para automatizar tarefas com o n8n.',
    href: '/n8n',
    icon: <Bot className="h-8 w-8 text-primary" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Bem-vindo à Code Library Cazin"
        description="Sua biblioteca modular de efeitos, componentes e trechos de código para interfaces web modernas."
        className="mb-12 text-center"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader className="flex-1">
              <div className="mb-4">{feature.icon}</div>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="secondary" className="w-full">
                <Link href={feature.href}>
                  Explorar
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
