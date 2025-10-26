
'use client'
import { PageHeader } from '@/components/page-header';
import { snippets } from '@/lib/data';
import { CodeBlock } from '@/components/code-block';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import type { LibraryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Code, FileText, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

type ModalContentType = {
  item: LibraryItem;
  type: 'code' | 'notes';
}

export default function SnippetsPage() {
  const [modalContent, setModalContent] = useState<ModalContentType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filteredSnippets, setFilteredSnippets] = useState(snippets);

  const allTags = Array.from(new Set(snippets.flatMap(item => item.tags)));

  useEffect(() => {
    const filtered = snippets.filter(item => {
      const searchTermMatch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      const tagMatch =
        selectedTags.length === 0 ||
        selectedTags.every(tag => item.tags.includes(tag));

      return searchTermMatch && tagMatch;
    });
    setFilteredSnippets(filtered);
  }, [searchTerm, selectedTags]);

  useEffect(() => {
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");

    if (scrollToTopBtn) {
        const handleScroll = () => {
            if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                scrollToTopBtn.style.display = "block";
            } else {
                scrollToTopBtn.style.display = "none";
            }
        };

        const handleClick = () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        window.addEventListener('scroll', handleScroll);
        scrollToTopBtn.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            scrollToTopBtn.removeEventListener('click', handleClick);
        };
    }
  }, []);

  const handleTagChange = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Biblioteca de Snippets"
        description="Uma coleção de trechos de código utilitários, incluindo funções JS e helpers úteis."
        className="mb-8"
      />

      <div className="mb-8 space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar por nome ou descrição..."
            className="w-full max-w-lg pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Filtrar por função:</span>
          {allTags.map(tag => (
            <Button
              key={tag}
              variant={selectedTags.includes(tag) ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleTagChange(tag)}
              className="rounded-full"
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredSnippets.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center p-6 relative overflow-hidden min-h-[250px] bg-muted/20 rounded-md border">
                {item.preview || <div className="text-center text-muted-foreground italic">Sem pré-visualização disponível</div>}
            </CardContent>
            <CardFooter className="flex justify-end gap-2 pt-6">
                <Button variant="ghost" size="sm" onClick={() => setModalContent({ item, type: 'code' })}>
                    <Code className="mr-2 h-4 w-4" /> Ver Código
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setModalContent({ item, type: 'notes' })}>
                    <FileText className="mr-2 h-4 w-4" /> Ver Notas
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

       {modalContent && (
        <Dialog open={!!modalContent} onOpenChange={() => setModalContent(null)}>
          <DialogContent className="max-w-4xl w-[90vw]">
            <DialogHeader>
              <DialogTitle>{modalContent.item.name} - {modalContent.type === 'code' ? 'Código Fonte' : 'Notas'}</DialogTitle>
               <DialogDescription>
                {modalContent.type === 'code'
                  ? `Tecnologias: ${modalContent.item.technologies.join(', ')}`
                  : 'Dicas de implementação e variações.'}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 max-h-[70vh] overflow-y-auto">
              {modalContent.type === 'code' ? (
                <CodeBlock code={modalContent.item.code} />
              ) : (
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div>
                    <h4 className="mb-2 font-semibold text-foreground">Notas de Implementação</h4>
                    <p>{modalContent.item.implementationNotes}</p>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold text-foreground">Variações e Extensões</h4>
                    <p>{modalContent.item.variations}</p>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}

      <button id="scrollToTopBtn" title="Voltar ao topo" style={{
        display: 'none',
        position: 'fixed',
        bottom: '20px',
        right: '30px',
        zIndex: 99,
        border: 'none',
        outline: 'none',
        backgroundColor: 'hsl(var(--primary))',
        color: 'hsl(var(--primary-foreground))',
        cursor: 'pointer',
        padding: '15px',
        borderRadius: '10px'
      }}>Topo</button>
    </div>
  );
}
