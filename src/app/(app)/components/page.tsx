
'use client'
import { PageHeader } from '@/components/page-header';
import { components } from '@/lib/data';
import { CodeBlock } from '@/components/code-block';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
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

export default function ComponentsPage() {
  const [modalContent, setModalContent] = useState<ModalContentType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filteredComponents, setFilteredComponents] = useState(components);

  const allTags = Array.from(new Set(components.flatMap(item => item.tags)));
  
  useEffect(() => {
    const filtered = components.filter(item => {
      const searchTermMatch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
  
      const tagMatch =
        selectedTags.length === 0 ||
        selectedTags.every(tag => item.tags.includes(tag));
  
      return searchTermMatch && tagMatch;
    });
    setFilteredComponents(filtered);
  }, [searchTerm, selectedTags]);

  useEffect(() => {
    const accordions = document.querySelectorAll('.accordion-preview');
    const handleAccordionClick = function(this: Element) {
      this.classList.toggle('active');
      const panel = this.nextElementSibling as HTMLElement;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = '';
      } else {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    };
    accordions.forEach(acc => {
      acc.addEventListener('click', handleAccordionClick);
    });

    const tabButtons = document.querySelectorAll('.tab-button-preview');
    const handleTabClick = (event: Event) => {
        const target = event.currentTarget as HTMLElement;
        const tabId = target.dataset.tab;

        const container = target.closest('.tabs-container-preview');
        if (!container) return;

        const buttonsInContainer = container.querySelectorAll('.tab-button-preview');
        const contentsInContainer = container.parentElement?.querySelectorAll('.tab-content-preview');

        buttonsInContainer.forEach(button => {
            button.classList.remove('active');
        });
        target.classList.add('active');

        contentsInContainer?.forEach(content => {
             const contentElement = content as HTMLElement;
            if (contentElement.dataset.tabContent === tabId) {
                contentElement.style.display = 'block';
            } else {
                contentElement.style.display = 'none';
            }
        });
    };

    tabButtons.forEach(button => {
        button.addEventListener('click', handleTabClick);
    });
    
    document.querySelectorAll('.tabs-container-preview').forEach(container => {
        const firstButton = container.querySelector('.tab-button-preview') as HTMLElement;
        if(firstButton && !container.querySelector('.tab-button-preview.active')) {
            firstButton.click();
        }
    });
    
    document.querySelectorAll('[id^="myBtn-preview-"]').forEach(btn => {
      btn.onclick = function() {
        const modalId = btn.id.replace('myBtn-preview-', 'myModal-preview-');
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = "block";
      }
    });

    document.querySelectorAll('.close-preview').forEach(span => {
      span.onclick = function() {
        const modal = (span as HTMLElement).closest('.modal-preview') as HTMLElement;
        if (modal) modal.style.display = "none";
      }
    });

    window.onclick = function(event) {
      if ((event.target as HTMLElement).classList.contains('modal-preview')) {
        (event.target as HTMLElement).style.display = "none";
      }
    }

    const draggableElements = document.querySelectorAll('[id^="draggable-element-preview-"]');
    draggableElements.forEach(draggableElement => {
        let isDragging = false;
        let offsetX = 0, offsetY = 0;
        
        const onMouseDown = (e: MouseEvent) => {
          isDragging = true;
          offsetX = e.clientX - (draggableElement as HTMLElement).offsetLeft;
          offsetY = e.clientY - (draggableElement as HTMLElement).offsetTop;
          (draggableElement as HTMLElement).style.cursor = 'grabbing';
        }

        const onMouseMove = (e: MouseEvent) => {
          if (!isDragging) return;
          (draggableElement as HTMLElement).style.left = (e.clientX - offsetX) + 'px';
          (draggableElement as HTMLElement).style.top = (e.clientY - offsetY) + 'px';
        }

        const onMouseUp = () => {
          isDragging = false;
          (draggableElement as HTMLElement).style.cursor = 'grab';
        }
        
        draggableElement.addEventListener('mousedown', onMouseDown as EventListener);
        document.addEventListener('mousemove', onMouseMove as EventListener);
        document.addEventListener('mouseup', onMouseUp as EventListener);

        (draggableElement as any).cleanup = () => {
            draggableElement.removeEventListener('mousedown', onMouseDown as EventListener);
            document.removeEventListener('mousemove', onMouseMove as EventListener);
            document.removeEventListener('mouseup', onMouseUp as EventListener);
        };
    });

    const carousels = document.querySelectorAll('.carousel-container-preview');
    carousels.forEach(carouselContainer => {
      const carouselTrack = carouselContainer.querySelector('.carousel-track-preview') as HTMLElement;
      if (carouselTrack) {
          const items = Array.from(carouselTrack.children) as HTMLElement[];
          const nextButton = carouselContainer.querySelector('.carousel-next-preview');
          const prevButton = carouselContainer.querySelector('.carousel-prev-preview');
          if (items.length === 0) return;
          const itemWidth = items[0].getBoundingClientRect().width;
          let currentIndex = 0;

          const moveToSlide = (targetIndex: number) => {
              if (!carouselTrack) return;
              carouselTrack.style.transform = 'translateX(-' + itemWidth * targetIndex + 'px)';
              currentIndex = targetIndex;
          }

          const handleNext = () => {
              const nextIndex = (currentIndex + 1) % items.length;
              moveToSlide(nextIndex);
          };
          const handlePrev = () => {
              const prevIndex = (currentIndex - 1 + items.length) % items.length;
              moveToSlide(prevIndex);
          };

          nextButton?.addEventListener('click', handleNext);
          prevButton?.addEventListener('click', handlePrev);
          
          (carouselContainer as any).cleanup = () => {
              nextButton?.removeEventListener('click', handleNext);
              prevButton?.removeEventListener('click', handlePrev);
          };
      }
    });

     const autocompleteContainers = document.querySelectorAll('.autocomplete-container-preview');
     autocompleteContainers.forEach(container => {
      const input = container.querySelector('.autocomplete-input-preview') as HTMLInputElement;
      const list = container.querySelector('.autocomplete-list-preview') as HTMLElement;
      const items = ['React', 'Angular', 'Vue', 'Svelte', 'JavaScript', 'TypeScript'];

      const handleInput = () => {
        const filter = input.value.toLowerCase();
        list.innerHTML = '';
        if (!filter) {
          list.style.display = 'none';
          return;
        }
        const filteredItems = items.filter(item => item.toLowerCase().includes(filter));
        if (filteredItems.length) {
          list.style.display = 'block';
          filteredItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.textContent = item;
            itemElement.onclick = () => {
              input.value = item;
              list.style.display = 'none';
            };
            list.appendChild(itemElement);
          });
        } else {
          list.style.display = 'none';
        }
      };
      
      const handleClickOutside = (e: MouseEvent) => {
        if (!container.contains(e.target as Node)) {
          list.style.display = 'none';
        }
      };

      input.addEventListener('input', handleInput);
      document.addEventListener('click', handleClickOutside);
      (container as any).cleanup = () => {
        input.removeEventListener('input', handleInput);
        document.removeEventListener('click', handleClickOutside);
      }
    });

    const comparisonSliders = document.querySelectorAll('.comparison-slider-preview');
    comparisonSliders.forEach(slider => {
      const handle = slider.querySelector('.handle-preview') as HTMLElement;
      const imageWrapper = slider.querySelector('.image-wrapper-preview') as HTMLElement;
      let isDragging = false;

      const onDown = () => { isDragging = true; };
      const onUp = () => { isDragging = false; };
      const onMove = (e: MouseEvent | TouchEvent) => {
        if (!isDragging) return;
        const rect = slider.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        let x = clientX - rect.left;
        if (x < 0) x = 0;
        if (x > rect.width) x = rect.width;
        handle.style.left = x + 'px';
        imageWrapper.style.width = x + 'px';
      };

      handle.addEventListener('mousedown', onDown);
      document.addEventListener('mouseup', onUp);
      document.addEventListener('mousemove', onMove);
      handle.addEventListener('touchstart', onDown);
      document.addEventListener('touchend', onUp);
      document.addEventListener('touchmove', onMove);

      (slider as any).cleanup = () => {
        handle.removeEventListener('mousedown', onDown);
        document.removeEventListener('mouseup', onUp);
        document.removeEventListener('mousemove', onMove);
        handle.removeEventListener('touchstart', onDown);
        document.removeEventListener('touchend', onUp);
        document.removeEventListener('touchmove', onMove);
      };
    });

    const sortableLists = document.querySelectorAll('.sortable-list-preview');
    sortableLists.forEach(list => {
      let draggingElement: HTMLElement | null = null;
      const listItems = list.querySelectorAll('li');

      const onDragStart = (e: DragEvent) => {
        draggingElement = e.target as HTMLElement;
        setTimeout(() => {
          if (draggingElement) draggingElement.classList.add('dragging-preview');
        }, 0);
      };

      const onDragEnd = () => {
        if (draggingElement) {
          draggingElement.classList.remove('dragging-preview');
          draggingElement = null;
        }
      };
      
      const onDragOver = (e: DragEvent) => {
        e.preventDefault();
        if(!draggingElement) return;
        const afterElement = getDragAfterElement(list as HTMLElement, e.clientY);
        if (afterElement == null) {
          list.appendChild(draggingElement);
        } else {
          list.insertBefore(draggingElement, afterElement);
        }
      };

      const getDragAfterElement = (container: HTMLElement, y: number): HTMLElement | null => {
        const draggableElements = [...container.querySelectorAll('li:not(.dragging-preview)')] as HTMLElement[];
        
        return draggableElements.reduce((closest, child) => {
          const box = child.getBoundingClientRect();
          const offset = y - box.top - box.height / 2;
          if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
          } else {
            return closest;
          }
        }, { offset: Number.NEGATIVE_INFINITY, element: null as HTMLElement | null }).element;
      };

      list.addEventListener('dragover', onDragOver as EventListener);
      
      listItems.forEach(item => {
        item.addEventListener('dragstart', onDragStart as EventListener);
        item.addEventListener('dragend', onDragEnd as EventListener);
      });
      
      (list as any).cleanup = () => {
        list.removeEventListener('dragover', onDragOver as EventListener);
        listItems.forEach(item => {
          item.removeEventListener('dragstart', onDragStart as EventListener);
          item.removeEventListener('dragend', onDragEnd as EventListener);
        });
      }
    });

    document.querySelectorAll('.masked-gradient-btn-preview').forEach(btn => {
      if (!btn.querySelector('.text-content')) {
        const text = btn.textContent;
        btn.innerHTML = '<span class="text-content">' + text + '</span>';
      }
    });
    
    document.querySelectorAll('.golden-border-btn-preview').forEach(btn => {
        if (!btn.querySelector('.text-content')) {
          const text = btn.textContent;
          btn.innerHTML = '<span class="text-content">' + text + '</span>';
        }
    });

    const magneticButtons = document.querySelectorAll('.magnetic-btn-preview');
    magneticButtons.forEach(function (magnetico) {
        const listener = (e: MouseEvent) => {
            const rect = magnetico.getBoundingClientRect();
            const offsetX = (e.clientX - rect.left) - rect.width / 2;
            const offsetY = (e.clientY - rect.top) - rect.height / 2;
            (magnetico as HTMLElement).style.transform = `translate(${offsetX * 0.6}px, ${offsetY * 1}px)`;
        };
        const leaveListener = () => {
            (magnetico as HTMLElement).style.transform = 'translate(0, 0)';
        };

        magnetico.addEventListener('mousemove', listener as EventListener);
        magnetico.addEventListener('mouseleave', leaveListener);

        (magnetico as any).cleanup = () => {
          magnetico.removeEventListener('mousemove', listener as EventListener);
          magnetico.removeEventListener('mouseleave', leaveListener);
        }
    });

    const carouselIntervals: NodeJS.Timeout[] = [];

    const setupCarouselAnimation = (containerSelector: string, itemSelector: string, classes: string[]) => {
      const carousel = document.querySelector(containerSelector);
      if (carousel) {
        const items = Array.from(carousel.querySelectorAll(itemSelector));
        let currentIndex = Math.floor(items.length / 2);
    
        const updateClasses = () => {
          items.forEach((item, index) => {
            item.classList.remove(...classes);
            const relativeIndex = index - currentIndex;
            if (relativeIndex === 0) item.classList.add('swiper-slide-active');
            if (relativeIndex === 1) item.classList.add('swiper-slide-next');
            if (relativeIndex === -1) item.classList.add('swiper-slide-prev');
          });
        };
    
        updateClasses();
    
        const intervalId = setInterval(() => {
          currentIndex = (currentIndex + 1) % items.length;
          updateClasses();
        }, 2000);
        
        carouselIntervals.push(intervalId);
      }
    };
    
    setupCarouselAnimation('.focus-carousel-preview', '.swiper-slide', ['swiper-slide-active']);
    setupCarouselAnimation('.carrosselvertical-preview', '.swiper-slide', ['swiper-slide-prev', 'swiper-slide-active', 'swiper-slide-next']);
    setupCarouselAnimation('.animated-content-carousel-preview', '.swiper-slide', ['swiper-slide-active']);

    return () => {
        accordions.forEach(acc => acc.removeEventListener('click', handleAccordionClick));
        tabButtons.forEach(button => button.removeEventListener('click', handleTabClick));
        draggableElements.forEach(el => (el as any).cleanup?.());
        carousels.forEach(el => (el as any).cleanup?.());
        autocompleteContainers.forEach(el => (el as any).cleanup?.());
        comparisonSliders.forEach(el => (el as any).cleanup?.());
        sortableLists.forEach(el => (el as any).cleanup?.());
        magneticButtons.forEach(el => (el as any).cleanup?.());
        carouselIntervals.forEach(clearInterval);
    };
  }, [filteredComponents]);

  const handleTagChange = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Biblioteca de Componentes"
        description="Uma coleção de componentes reutilizáveis como botões, cartões e menus interativos."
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
        {filteredComponents.map((item) => (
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

    