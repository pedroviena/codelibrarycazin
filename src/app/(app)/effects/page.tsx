
'use client'
import { PageHeader } from '@/components/page-header';
import { effects } from '@/lib/data';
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

export default function EffectsPage() {
  const [modalContent, setModalContent] = useState<ModalContentType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filteredEffects, setFilteredEffects] = useState(effects);

  const allTags = Array.from(new Set(effects.flatMap(item => item.tags)));
  
  useEffect(() => {
    const filtered = effects.filter(item => {
      const searchTermMatch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      const tagMatch =
        selectedTags.length === 0 ||
        selectedTags.every(tag => item.tags.includes(tag));

      return searchTermMatch && tagMatch;
    });
    setFilteredEffects(filtered);
  }, [searchTerm, selectedTags]);

  useEffect(() => {
    const accordions = document.querySelectorAll('.accordion-preview');
    const handleClick = function(this: Element) {
      this.classList.toggle('active');
      const panel = this.nextElementSibling as HTMLElement;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = '';
      } else {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    };
    accordions.forEach(acc => {
      acc.addEventListener('click', handleClick);
    });

    const spotlightCards = document.querySelectorAll('.spotlight-card-preview');
    const handleMouseMove = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        target.style.setProperty('--mouse-x', `${x}px`);
        target.style.setProperty('--mouse-y', `${y}px`);
    };
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', handleMouseMove);
    });
    
    const cryptoTexts = document.querySelectorAll('.crypto-text-preview');
    const handleCryptoMouseOver = (event: Event) => {
        const target = event.target as HTMLElement;
        if (target.dataset.running) return;
        target.dataset.running = 'true';

        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let iterations = 0;
        
        const interval = setInterval(() => {
            target.innerText = target.innerText.split("")
            .map((letter, index) => {
                if(index < iterations) {
                    return target.dataset.value![index];
                }
                return letters[Math.floor(Math.random() * 26)]
                })
            .join("");
            
            if(iterations >= target.dataset.value!.length){
                clearInterval(interval);
                delete target.dataset.running;
            }
            
            iterations += 1 / 3;
        }, 30);
    }
    cryptoTexts.forEach(cryptoText => {
      cryptoText.addEventListener('mouseover', handleCryptoMouseOver);
    });

     const parallaxContainer = document.querySelector('.parallax-container-preview');
    const handleParallaxScroll = () => {
      if (!parallaxContainer) return;
      const scrollTop = parallaxContainer.scrollTop;
      const bg = parallaxContainer.querySelector('.parallax-bg-preview') as HTMLElement;
      const content = parallaxContainer.querySelector('.parallax-content-preview') as HTMLElement;
      if (bg) bg.style.transform = `translateY(${scrollTop * 0.5}px)`;
      if (content) content.style.transform = `translateY(${scrollTop * 0.25}px)`;
    };
    parallaxContainer?.addEventListener('scroll', handleParallaxScroll);

    const revealContainers = document.querySelectorAll('.reveal-container-preview');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.5 });
    revealContainers.forEach(container => {
        observer.observe(container);
    });

    const trailContainer = document.querySelector('.cursor-trail-container-preview');
    const handleTrailMove = (e: PointerEvent) => {
      if (!trailContainer) return;
      const trail = document.createElement('div');
      trail.className = 'trail-preview';
      trailContainer.appendChild(trail);
      trail.style.left = `${e.pageX - 5}px`;
      trail.style.top = `${e.pageY - 5}px`;
      setTimeout(() => {
        if (trail.parentNode === trailContainer) {
            trailContainer.removeChild(trail);
        }
      }, 1000);
    };
    if (trailContainer) {
      window.addEventListener('pointermove', handleTrailMove);
    }

    const flickerContainer = document.getElementById("flicker-text-container-preview");
    let flickerInterval: NodeJS.Timeout | null = null;
    if (flickerContainer) {
        const text = flickerContainer.textContent || "";
        flickerContainer.innerHTML = "";
        [...text].forEach(letter => {
            const span = document.createElement("span");
            span.textContent = letter;
            flickerContainer.appendChild(span);
        });
        flickerInterval = setInterval(() => {
            flickerContainer.querySelectorAll("span").forEach(span => {
                const randomValue = Math.random();
                span.style.opacity = (randomValue < 0.9 ? randomValue * 0.5 + 0.5 : 1).toFixed(2);
            });
        }, 300);
    }

    return () => {
      accordions.forEach(acc => acc.removeEventListener('click', handleClick));
      spotlightCards.forEach(card => card.removeEventListener('mousemove', handleMouseMove));
      cryptoTexts.forEach(cryptoText => cryptoText.removeEventListener('mouseover', handleCryptoMouseOver));
      parallaxContainer?.removeEventListener('scroll', handleParallaxScroll);
      observer.disconnect();
      if (trailContainer) {
        window.removeEventListener('pointermove', handleTrailMove);
      }
      if (flickerInterval) {
        clearInterval(flickerInterval);
      }
    };
  }, [filteredEffects]);

  const handleTagChange = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Biblioteca de Efeitos"
        description="Uma coleção de efeitos visuais como transições, animações e estados de hover."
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEffects.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center p-6 relative overflow-hidden min-h-[250px] bg-muted/20 rounded-md border">
              {item.preview}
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
    </div>
  );
}
