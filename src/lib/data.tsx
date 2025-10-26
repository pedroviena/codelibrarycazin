
'use client'
import type { LibraryItem } from '@/lib/types';
import { Wand2, Puzzle, FileCode } from 'lucide-react';
import { TiltPreview } from '@/components/previews/tilt-preview';
import { HorizontalDragScrollPreview } from '@/components/previews/horizontal-drag-scroll-preview';
import React, { useEffect } from 'react';

const cardStyle: React.CSSProperties = {
  width: '300px',
  height: '200px',
  background: 'rgba(255, 255, 255, 0.2)',
  borderRadius: '16px',
  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
  backdropFilter: 'blur(5px)',
  WebkitBackdropFilter: 'blur(5px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  padding: '20px',
  color: 'white',
};

const cardContentStyle: React.CSSProperties = {
  textAlign: 'center',
};

const PulsingButton = () => (
    <>
      <button className="pulsing-btn-preview">Clique Aqui</button>
      <style>{`
        .pulsing-btn-preview {
          padding: 12px 24px;
          border: none;
          background-color: #3F51B5;
          color: white;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          box-shadow: 0 0 0 0 rgba(63, 81, 181, 1);
          animation: pulse-preview 2s infinite;
        }

        @keyframes pulse-preview {
          0% {
            box-shadow: 0 0 0 0 rgba(63, 81, 181, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(63, 81, 181, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(63, 81, 181, 0);
          }
        }
      `}</style>
    </>
  );

  const NeonButton = () => (
    <>
        <button className="neon-btn-preview">Neon</button>
        <style>{`
        .neon-btn-preview {
            position: relative;
            padding: 15px 30px;
            font-size: 1.5rem;
            color: #03e9f4;
            background-color: transparent;
            border: 2px solid #03e9f4;
            border-radius: 5px;
            text-transform: uppercase;
            letter-spacing: 4px;
            cursor: pointer;
            transition: 0.5s;
            overflow: hidden;
        }
        .neon-btn-preview:hover {
            background: #03e9f4;
            color: #050801;
            box-shadow: 0 0 5px #03e9f4,
                        0 0 25px #03e9f4,
                        0 0 50px #03e9f4,
                        0 0 200px #03e9f4;
        }
        `}</style>
    </>
  )

  const FlipCard = () => (
    <>
      <div className="flip-card-preview">
        <div className="flip-card-inner-preview">
          <div className="flip-card-front-preview">
            <p>Passe o mouse aqui</p>
          </div>
          <div className="flip-card-back-preview">
            <p>Efeito Revelado!</p>
          </div>
        </div>
      </div>
      <style>{`
        .flip-card-preview {
          background-color: transparent;
          width: 190px;
          height: 254px;
          perspective: 1000px;
          font-family: sans-serif;
        }
        .flip-card-inner-preview {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }
        .flip-card-preview:hover .flip-card-inner-preview {
          transform: rotateY(180deg);
        }
        .flip-card-front-preview, .flip-card-back-preview {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 1rem;
        }
        .flip-card-front-preview {
          background-color: #673AB7;
          color: white;
        }
        .flip-card-back-preview {
          background-color: dodgerblue;
          color: white;
          transform: rotateY(180deg);
        }
      `}</style>
    </>
  );

const AccordionComponent = () => (
    <>
      <div className="accordion-container-preview">
        <button className="accordion-preview">Seção 1</button>
        <div className="panel-preview">
          <p>Conteúdo da seção 1.</p>
        </div>
        <button className="accordion-preview">Seção 2</button>
        <div className="panel-preview">
          <p>Conteúdo da seção 2.</p>
        </div>
      </div>
      <style>{`
        .accordion-container-preview { width: 100%; max-width: 300px; }
        .accordion-preview {
          background-color: #eee;
          color: #444;
          cursor: pointer;
          padding: 12px;
          width: 100%;
          border: none;
          text-align: left;
          outline: none;
          font-size: 15px;
          transition: 0.4s;
          border-radius: 4px;
          margin-top: 5px;
        }
        .accordion-preview.active, .accordion-preview:hover {
          background-color: #ccc;
        }
        .panel-preview {
          padding: 0 18px;
          background-color: white;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.2s ease-out;
          border-radius: 4px;
          border: 1px solid #eee;
        }
        .accordion-preview:after {
          content: '\\002B';
          font-size: 13px;
          color: #777;
          float: right;
          margin-left: 5px;
        }
        .accordion-preview.active:after {
          content: "\\2212";
        }
      `}</style>
    </>
  );

const TabsComponent = () => (
    <>
        <div className="tabs-component-preview w-full max-w-sm">
            <div className="tabs-container-preview">
                <button className="tab-button-preview active" data-tab="tab1-preview">Aba 1</button>
                <button className="tab-button-preview" data-tab="tab2-preview">Aba 2</button>
                <button className="tab-button-preview" data-tab="tab3-preview">Aba 3</button>
            </div>
            <div>
                <div id="tab1-preview" data-tab-content="tab1-preview" className="tab-content-preview">
                    <h3>Conteúdo da Aba 1</h3>
                    <p>Este é o conteúdo da primeira aba.</p>
                </div>
                <div id="tab2-preview" data-tab-content="tab2-preview" className="tab-content-preview" style={{display: 'none'}}>
                    <h3>Conteúdo da Aba 2</h3>
                    <p>Este é o conteúdo da segunda aba.</p>
                </div>
                <div id="tab3-preview" data-tab-content="tab3-preview" className="tab-content-preview" style={{display: 'none'}}>
                    <h3>Conteúdo da Aba 3</h3>
                    <p>Este é o conteúdo da terceira aba.</p>
                </div>
            </div>
        </div>
        <style>{`
            .tabs-container-preview {
                display: flex;
                border-bottom: 2px solid #ccc;
            }
            .tab-button-preview {
                padding: 10px 20px;
                cursor: pointer;
                border: none;
                background-color: #f1f1f1;
                border-bottom: 2px solid transparent;
                transition: background-color 0.3s, border-color 0.3s;
            }
            .tab-button-preview:hover {
                background-color: #ddd;
            }
            .tab-button-preview.active {
                background-color: #fff;
                border-color: #673AB7;
                border-bottom: 2px solid #fff;
                margin-bottom: -2px;
                border-left: 2px solid #ccc;
                border-right: 2px solid #ccc;
                border-top: 2px solid #673AB7;
            }
            .tab-content-preview {
                padding: 20px;
                border: 2px solid #ccc;
                border-top: none;
                background-color: #fff;
            }
        `}</style>
    </>
);

const SpotlightHoverEffect = () => (
    <>
        <div className="spotlight-card-preview">
            <div className="spotlight-content-preview">
                <h3>Efeito Spotlight</h3>
                <p>Passe o mouse para ver o efeito de luz.</p>
            </div>
        </div>
        <style>{`
            .spotlight-card-preview {
                position: relative;
                width: 300px;
                height: 200px;
                background-color: #1a1a1a;
                border-radius: 16px;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
            }
            .spotlight-card-preview::before {
                content: '';
                position: absolute;
                left: var(--mouse-x, -100px);
                top: var(--mouse-y, -100px);
                width: 150px;
                height: 150px;
                background: radial-gradient(circle at center, rgba(103, 58, 183, 0.5) 0%, transparent 70%);
                transform: translate(-50%, -50%);
                transition: left 0.1s ease, top 0.1s ease;
                pointer-events: none;
            }
            .spotlight-content-preview {
                text-align: center;
                z-index: 1;
            }
        `}</style>
    </>
);

const AnimatedGradientText = () => (
    <>
        <h2 className="animated-gradient-text-preview">Texto com Gradiente Animado</h2>
        <style>{`
            .animated-gradient-text-preview {
                font-size: 2.5rem;
                font-weight: bold;
                background: linear-gradient(90deg, #ff8a00, #e52e71, #8a2be2, #4169e1);
                background-size: 400% 400%;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: gradient-animation-preview 8s ease infinite;
            }

            @keyframes gradient-animation-preview {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
        `}</style>
    </>
);

const ModalComponent = ({id}: {id: string}) => (
    <>
      <button id={`myBtn-preview-${id}`}>Abrir Modal</button>

      <div id={`myModal-preview-${id}`} className="modal-preview">
        <div className="modal-content-preview">
          <span className="close-preview">&times;</span>
          <p>Este é um modal simples!</p>
        </div>
      </div>
      <style>{`
        #myBtn-preview-${id} {
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
            background-color: #673AB7;
            color: white;
            border: none;
            border-radius: 5px;
        }
        .modal-preview {
            display: none; 
            position: fixed; 
            z-index: 100; 
            left: 0;
            top: 0;
            width: 100%; 
            height: 100%; 
            overflow: auto; 
            background-color: rgba(0,0,0,0.4);
        }
        .modal-content-preview {
            background-color: #fefefe;
            margin: 15% auto; 
            padding: 20px;
            border: 1px solid #888;
            width: 80%; 
            max-width: 500px;
            border-radius: 8px;
            position: relative;
        }
        .close-preview {
            color: #aaa;
            position: absolute;
            top: 10px;
            right: 20px;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
        }
        .close-preview:hover,
        .close-preview:focus {
            color: black;
            text-decoration: none;
        }
      `}</style>
    </>
  );

  const AnimatedGradientBackground = () => (
    <>
      <div className="animated-gradient-bg-preview">
        <p>Fundo com Gradiente Animado</p>      </div>
      <style>{`
        .animated-gradient-bg-preview {
            width: 100%;
            height: 150px;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            border-radius: 8px;
            background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
            background-size: 400% 400%;
            animation: gradient-bg-preview 15s ease infinite;
        }

        @keyframes gradient-bg-preview {
            0% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
            100% {
                background-position: 0% 50%;
            }
        }
      `}</style>
    </>
  );

  const DraggableElement = ({id}: {id: string}) => (
    <>
      <div id={`draggable-element-preview-${id}`}>
        Arraste-me
      </div>
      <style>{`
        #draggable-element-preview-${id} {
          position: absolute;
          width: 120px;
          height: 120px;
          background-color: #f06;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          cursor: grab;
          user-select: none; /* Impede a seleção de texto ao arrastar */
          z-index: 10;
        }
      `}</style>
    </>
  );

  const CryptoTextEffect = () => (
    <>
        <h2 className="crypto-text-preview" data-value="TEXTO SECRETO">TEXTO SECRETO</h2>
        <style>{`
            .crypto-text-preview {
                font-size: 2rem;
                font-family: monospace;
                color: #23d5ab;
                cursor: pointer;
            }
        `}</style>
    </>
  );

  const CarouselComponent = () => (
    <>
        <div className="carousel-container-preview">
            <div className="carousel-track-preview">
                <div className="carousel-item-preview">1</div>
                <div className="carousel-item-preview">2</div>
                <div className="carousel-item-preview">3</div>
                <div className="carousel-item-preview">4</div>
            </div>
            <button className="carousel-prev-preview">❮</button>
            <button className="carousel-next-preview">❯</button>
        </div>
        <style>{`
            .carousel-container-preview {
                position: relative;
                width: 300px;
                height: 150px;
                overflow: hidden;
                border-radius: 8px;
            }
            .carousel-track-preview {
                display: flex;
                transition: transform 0.5s ease-in-out;
            }
            .carousel-item-preview {
                min-width: 100%;
                height: 150px;
                background-color: #3F51B5;
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
                border-left: 1px solid white;
            }
            .carousel-prev-preview, .carousel-next-preview {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                background-color: rgba(0, 0, 0, 0.5);
                color: white;
                border: none;
                padding: 10px;
                cursor: pointer;
                border-radius: 5px;
                z-index: 10;
            }
            .carousel-prev-preview { left: 10px; }
            .carousel-next-preview { right: 10px; }
        `}</style>
    </>
  );

const ParallaxScrollEffect = () => (
    <>
        <div className="parallax-container-preview">
            <div className="parallax-bg-preview"></div>
            <div className="parallax-content-preview">
                <h3>Parallax</h3>
                <p>Role para ver</p>
            </div>
        </div>
        <style>{`
            .parallax-container-preview {
                width: 100%;
                height: 200px;
                overflow-y: auto;
                overflow-x: hidden;
                perspective: 1px;
                position: relative;
                border: 1px solid #ccc;
                border-radius: 8px;
            }
            .parallax-bg-preview {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background-image: url('https://picsum.photos/seed/parallax/400/600');
                background-size: cover;
                z-index: -1;
            }
            .parallax-content-preview {
                text-align: center;
                position: relative;
                z-index: 1;
                color: white;
                background-color: rgba(0,0,0,0.4);
                padding: 20px;
                margin-top: 50px;
                border-radius: 8px;
            }
        `}</style>
    </>
);

const AutocompleteComponent = () => (
  <>
    <div className="autocomplete-container-preview">
      <input type="text" className="autocomplete-input-preview" placeholder="Digite uma tecnologia..." />
      <div className="autocomplete-list-preview"></div>
    </div>
    <style>{`
      .autocomplete-container-preview {
        position: relative;
        width: 250px;
      }
      .autocomplete-input-preview {
        width: 100%;
        padding: 8px;
        font-size: 16px;
        border: 1px solid #ccc;
        border-radius: 4px;
      }
      .autocomplete-list-preview {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ccc;
        border-top: none;
        max-height: 150px;
        overflow-y: auto;
        z-index: 1000;
        display: none;
      }
      .autocomplete-list-preview div {
        padding: 8px;
        cursor: pointer;
      }
      .autocomplete-list-preview div:hover {
        background-color: #f1f1f1;
      }
    `}</style>
  </>
);

const TextRevealOnScroll = () => (
  <>
    <div className="reveal-container-preview">
      <h3 className="reveal-text-preview">Role para Revelar</h3>
    </div>
    <style>{`
      .reveal-container-preview {
        height: 150px; /* Garante que haja espaço para rolar */
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        width: 100%;
        color: #333;
      }
      .reveal-text-preview {
        transform: translateY(100%);
        opacity: 0;
        transition: transform 1s ease, opacity 1s ease;
        font-size: 1.5rem;
      }
      .reveal-container-preview.visible .reveal-text-preview {
        transform: translateY(0);
        opacity: 1;
      }
    `}</style>
  </>
);

const ImageComparisonSlider = () => (
  <>
    <div className="comparison-slider-preview">
      <img src="https://picsum.photos/seed/comp1/400/250" alt="Antes" />
      <div className="image-wrapper-preview">
        <img src="https://picsum.photos/seed/comp2/400/250" alt="Depois" />
      </div>
      <div className="handle-preview"><div></div></div>
    </div>
    <style>{`
      .comparison-slider-preview {
        position: relative;
        width: 100%;
        max-width: 400px;
        height: 250px;
        overflow: hidden;
        border-radius: 8px;
        cursor: ew-resize;
      }
      .comparison-slider-preview img {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
      }
      .comparison-slider-preview .image-wrapper-preview {
        position: absolute;
        top: 0;
        left: 0;
        width: 50%;
        height: 100%;
        overflow: hidden;
      }
      .comparison-slider-preview .handle-preview {
        position: absolute;
        top: 0;
        left: 50%;
        width: 4px;
        height: 100%;
        background: white;
        cursor: ew-resize;
        transform: translateX(-2px);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .comparison-slider-preview .handle-preview > div {
        width: 40px;
        height: 40px;
        border: 2px solid white;
        border-radius: 50%;
        background: rgba(0,0,0,0.5);
      }
    `}</style>
  </>
);

const CursorTrailEffect = () => (
  <>
    <div className="cursor-trail-container-preview">
      <p>Mova o cursor</p>
    </div>
    <style>{`
      .cursor-trail-container-preview {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .trail-preview {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #673AB7;
        pointer-events: none;
        animation: fade-out-preview 1s forwards;
      }
      @keyframes fade-out-preview {
        to {
          opacity: 0;
          transform: scale(0);
        }
      }
    `}</style>
  </>
);

const TextSmokeEffect = () => (
  <>
    <div className="smoke-container-preview">
        <svg viewBox="0 0 300 150">
            <defs>
                <filter id="smoke-filter-preview">
                    <feTurbulence baseFrequency="0.01 0.04" numOctaves="3" seed="0" type="fractalNoise" result="turbulence"/>
                    <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="15" xChannelSelector="R" yChannelSelector="G"/>
                </filter>
            </defs>
            <text x="50%" y="50%" textAnchor="middle" dy=".3em" className="smoke-text-preview" filter="url(#smoke-filter-preview)">FUMAÇA</text>
        </svg>
    </div>
    <style>{`
        .smoke-container-preview {
            background-color: #000;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
        }
        .smoke-text-preview {
            font-size: 3.5rem;
            font-weight: bold;
            fill: #fff;
            animation: smoke-animation-preview 5s linear infinite;
        }
        @keyframes smoke-animation-preview {
            0% {
                filter: url(#smoke-filter-preview);
            }
            50% {
                 filter: url(#smoke-filter-preview) blur(1px);
            }
            100% {
                filter: url(#smoke-filter-preview);
            }
        }
    `}</style>
  </>
);

const SortableListComponent = () => (
  <>
    <ul className="sortable-list-preview">
      <li draggable="true">Item 1</li>
      <li draggable="true">Item 2</li>
      <li draggable="true">Item 3</li>
      <li draggable="true">Item 4</li>
    </ul>
    <style>{`
      .sortable-list-preview {
        list-style-type: none;
        padding: 0;
        width: 200px;
        border: 1px solid #ccc;
        border-radius: 4px;
      }
      .sortable-list-preview li {
        padding: 10px;
        background-color: #f9f9f9;
        border-bottom: 1px solid #ddd;
        cursor: move;
        transition: background-color 0.2s;
      }
      .sortable-list-preview li:last-child {
        border-bottom: none;
      }
      .sortable-list-preview li.dragging-preview {
        opacity: 0.5;
        background-color: #e0e0e0;
      }
    `}</style>
  </>
);

const TimelineComponent = () => (
    <>
        <div className="timeline-preview">
            <div className="timeline-item-preview">
                <div className="timeline-dot-preview"></div>
                <div className="timeline-content-preview">
                    <h3>2021</h3>
                    <p>Início do Projeto</p>
                </div>
            </div>
            <div className="timeline-item-preview">
                <div className="timeline-dot-preview"></div>
                <div className="timeline-content-preview">
                    <h3>2022</h3>
                    <p>Lançamento da Versão Beta</p>
                </div>
            </div>
            <div className="timeline-item-preview">
                <div className="timeline-dot-preview"></div>
                <div className="timeline-content-preview">
                    <h3>2023</h3>
                    <p>1 Milhão de Usuários</p>
                </div>
            </div>
        </div>
        <style>{`
            .timeline-preview {
                position: relative;
                max-width: 300px;
                margin: 0 auto;
                padding: 20px 0;
            }
            .timeline-preview::after {
                content: '';
                position: absolute;
                width: 3px;
                background-color: #673AB7;
                top: 0;
                bottom: 0;
                left: 10px;
            }
            .timeline-item-preview {
                padding: 10px 40px;
                position: relative;
                background-color: inherit;
                width: 100%;
            }
            .timeline-dot-preview {
                content: '';
                position: absolute;
                width: 15px;
                height: 15px;
                background-color: white;
                border: 4px solid #673AB7;
                top: 22px;
                left: 3px;
                border-radius: 50%;
                z-index: 1;
            }
            .timeline-content-preview {
                padding: 10px;
                background-color: #f1f1f1;
                position: relative;
                border-radius: 6px;
            }
            .timeline-content-preview h3 { margin-top: 0; }
        `}</style>
    </>
);

const GradientBorderButton = () => (
    <>
        <button className="gradient-border-btn-preview">Borda Gradiente</button>
        <style>{`
            .gradient-border-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: white;
                background: #111;
                border: none;
                cursor: pointer;
                border-radius: 50px;
                position: relative;
                z-index: 1;
                opacity: 1;
            }
            .gradient-border-btn-preview:before {
                content: "";
                border-radius: inherit;
                background: linear-gradient(to right, red, green);
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: -2;
                width: calc(100% + 4px);
                height: calc(100% + 4px);
                transition: 0.5s;
            }
            .gradient-border-btn-preview:after {
                content: "";
                border-radius: inherit;
                background: #000;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: -1;
                width: 100%;
                height: 100%;
                transition: 0.5s;
            }
        `}</style>
    </>
);

const AnimatedNeonBorderButton = () => (
    <>
        <button className="animated-neon-border-btn-preview">Borda Neon Animada</button>
        <style>{`
            .animated-neon-border-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: white;
                border: none;
                cursor: pointer;
                border-radius: 100px;
                position: relative;
                z-index: 1;
                opacity: 1;
                transition: 0.5s;
            }
            .animated-neon-border-btn-preview:before {
                content: "";
                border-radius: inherit;
                background: linear-gradient(20deg, #5CFFFC, transparent, #00FFAE, #5CFFFC, transparent, #00FFAE);
                background-size: 1800%;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: -2;
                width: calc(100% + 5px);
                height: calc(100% + 5px);
                transition: 0.5s;
                animation: AnimationName 5s linear infinite;
            }
            .animated-neon-border-btn-preview:after {
                content: "";
                border-radius: inherit;
                background: linear-gradient(to bottom, #2B2B2B, #141414);
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%,-50%);
                z-index: -1;
                width: 100%;
                height: 100%;
                transition: 0.5s;
            }
            @keyframes AnimationName {
                0% { background-position: 0%; }
                50% { background-position: 50%; }
                100% { background-position: 100%; }
            }
        `}</style>
    </>
);

const AnimatedGradientButton = () => (
    <>
        <button className="animated-gradient-btn-preview">Gradiente Animado</button>
        <style>{`
            .animated-gradient-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: white;
                border: none;
                cursor: pointer;
                border-radius: 8px;
                animation: 3.4s cubic-bezier(0.2, 0.5, 0.9, 0.6) 2s infinite normal none running botaoanimado;
                background-image: linear-gradient(45deg, #f22982, #71143E, #f22982, #71143E);
                background-size: 400% 200%;
                transition: all .8s;
            }
            @keyframes botaoanimado {
                0% { background-position: 0 0; }
                100% { background-position: 100% 0; }
            }
        `}</style>
    </>
);

const GalaxyAnimatedButton = () => (
    <>
        <button className="galaxy-animated-btn-preview">Galáxia Animada</button>
        <style>{`
            .galaxy-animated-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: white;
                border: none;
                cursor: pointer;
                border-radius: 8px;
                background: linear-gradient(270deg, #00f2ff, #004596, #00f2ff, #004596, #006d96, #00bfd4, #003350, #0081ff);
                background-size: 1600% 1600%;
                animation: AnimationName 5s ease infinite;
            }
            @keyframes AnimationName {
                0% { background-position: 0% 51%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 51%; }
            }
        `}</style>
    </>
);

const Retro3DButton = () => (
    <>
        <button className="retro-3d-btn-preview">3D Retrô</button>
        <style>{`
            .retro-3d-btn-preview {
                padding: 1.5em;
                font-size: 1rem;
                color: white;
                cursor: pointer;
                border: none;
                box-shadow: 0px 5px 0px 0px #781240, 0px 20px 20px -10px rgba(0, 0, 0, 0.7), inset 0px 0px 20px 0px #F870AC;
                background: linear-gradient(to bottom, #f22982, #B61D61);
                border-radius: 7% 7% 7% 10% / 100% 100% 100% 100%;
            }
        `}</style>
    </>
);

const NeumorphicButton = () => (
    <>
        <button className="neumorphic-btn-preview">Neumórfico</button>
        <style>{`
            .neumorphic-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: #7e97b8;
                background-color: #e0e8ef;
                border-style: solid;
                border-width: 2px;
                border-color: rgba(255, 255, 255, 0.333);
                border-radius: 40px;
                transform: translate(0px, 0px) rotate(0deg);
                transition: 0.2s;
                box-shadow: -4px -2px 16px 0px #ffffff, 4px 2px 16px 0px rgb(95 157 231 / 48%);
            }
            .neumorphic-btn-preview:hover {
                color: #516d91;
                background-color: #E5EDF5;
                box-shadow: -2px -1px 8px 0px #ffffff, 2px 1px 8px 0px rgb(95 157 231 / 48%);
            }
            .neumorphic-btn-preview:active {
                box-shadow: none;
            }
        `}</style>
    </>
);

const LightPulseButton = () => (
    <>
        <button className="light-pulse-btn-preview">Pulso de Luz</button>
        <style>{`
            .light-pulse-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: white;
                background: #61CE70;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                animation: luzes 2s linear infinite;
            }
            @keyframes luzes {
                0% { box-shadow: 0 0 10px -20px #61CE70; }
                90% { box-shadow: 0 0 0 20px transparent; }
                100% { box-shadow: 0 0 0 0 transparent; }
            }
        `}</style>
    </>
);

const OrangeGradientButton = () => (
    <>
        <button className="orange-gradient-btn-preview">Gradiente Laranja</button>
        <style>{`
            .orange-gradient-btn-preview {
                padding: 12px 24px;
                font-size: 1rem;
                color: white;
                border: none;
                cursor: pointer;
                border-radius: 100px;
                background: linear-gradient(270deg, #ff6700, #f99551, #ca4000);
                background-size: 600% 600%;
                animation: AnimationName 15s ease infinite;
            }
             @keyframes AnimationName {
                0%{background-position:0% 50%}
                50%{background-position:100% 50%}
                100%{background-position:0% 50%}
            }
        `}</style>
    </>
);

const ConicGradientBackground = () => (
    <>
        <div className="conic-gradient-bg-preview-wrapper">
             <div className="conic-gradient-bg-preview"></div>
             <p>Fundo Desfocado</p>
        </div>
       
        <style>{`
            .conic-gradient-bg-preview-wrapper {
                position: relative;
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 8px;
                overflow: hidden;
                background: #111;
                color: white;
            }
            .conic-gradient-bg-preview {
                width: 150%;
                height: 150%;
                background: conic-gradient(from 60deg,#05c601,#fd3d8f,#b823c3,#063ad8,#4901ac,#b823c3,#fd3d8f,#e8533c);
                filter: blur(35px);
                position: absolute;
            }
             .conic-gradient-bg-preview-wrapper p {
                position: relative;
                z-index: 1;
             }
        `}</style>
    </>
);

const PurpleShadowButton = () => (
    <>
        <button className="purple-shadow-btn-preview">Sombra Roxa</button>
        <style>{`
            .purple-shadow-btn-preview {
                padding: 1em 1.5em;
                font-size: 1rem;
                color: white;
                border-radius: 50px;
                background-image: linear-gradient(135deg, #5738C0 0%, #8458DA 100%);
                box-shadow: 0 20px 30px -6px #6148B3;
                outline: none;
                cursor: pointer;
                border: none;
                transition: 0.5s;
            }
            .purple-shadow-btn-preview:hover {
                transform: translateY(-8px);
                box-shadow: none;
            }
            .purple-shadow-btn-preview:active {
                opacity: 0.5;
            }
        `}</style>
    </>
);

const MaskedGradientButton = () => (
  <>
    <button className="masked-gradient-btn-preview">Passe o Mouse</button>
    <style>{`
      .masked-gradient-btn-preview {
        position: relative;
        padding: 12px 24px;
        font-size: 1rem;
        border: 1px solid #ccc;
        background: transparent;
        cursor: pointer;
        overflow: hidden;
      }
      .masked-gradient-btn-preview .text-content {
        position: relative;
        z-index: 2;
        background: linear-gradient(90deg, #09baba -20%, #0a9600 120%);
        -webkit-background-clip: text;
        color: white;
        transition: color 0.5s 0.5s;
      }
      .masked-gradient-btn-preview:hover .text-content {
        color: transparent;
        transition: color 0.5s 0s;
      }
      .masked-gradient-btn-preview::before {
        pointer-events: none;
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, #09baba -20%, #0a9600 120%);
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='23' height='1'%3E%3Crect width='1' height='1' fill='white'/%3E%3C/svg%3E");
        mask-size: 2300% 100%;
        border-radius: 4px;
        transition: 0.5s;
        z-index: 1;
        animation: mask-out-preview 0.7s steps(22) forwards;
      }
      .masked-gradient-btn-preview:hover::before {
        animation: mask-in-preview 0.7s steps(22) forwards;
      }
      .masked-gradient-btn-preview::after {
        pointer-events: none;
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #fff;
        border-radius: 6px;
        transition: 0.5s;
        z-index: 0;
      }

      @keyframes mask-in-preview {
        0% { mask-position: 100% 0; }
        100% { mask-position: 0 0; }
      }
      @keyframes mask-out-preview {
        0% { mask-position: 0 0; }
        100% { mask-position: 100% 0; }
      }
    `}</style>
  </>
);

const GlitchButton = () => (
  <>
    <button className="glitch-btn-preview">GLITCH</button>
    <style>{`
      .glitch-btn-preview {
        padding: 10px 50px;
        font-size: 20px;
        border: 1px solid transparent;
        border-radius: 5px;
        color: white;
        background-color: #1a1a1a;
        position: relative;
        cursor: pointer;
        transition: all 0.3s;
      }
      .glitch-btn-preview::after {
        --move1: inset(50% 50% 50% 50%);
        --move2: inset(31% 0 40% 0);
        --move3: inset(39% 0 15% 0);
        --move4: inset(45% 0 40% 0);
        --move5: inset(45% 0 6% 0);
        --move6: inset(14% 0 61% 0);
        clip-path: var(--move1);
        content: 'GLITCH';
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        display: block;
        padding: 10px 50px;
        border-radius: 5px;
      }
      .glitch-btn-preview:hover::after {
        animation: glitch-anim-preview 1s;
        text-shadow: -3px -3px 0px #1df2f0, 3px 3px 0px #E94BE8;
        animation-timing-function: steps(2, end);
        background-color: transparent;
      }
      .glitch-btn-preview:hover {
        text-shadow: -1px -1px 0px #1df2f0, 1px 1px 0px #E94BE8;
      }
      @keyframes glitch-anim-preview {
        0% { clip-path: var(--move1); transform: translate(0px,-10px); }
        10% { clip-path: var(--move2); transform: translate(-10px,10px); }
        20% { clip-path: var(--move3); transform: translate(10px,0px); }
        30% { clip-path: var(--move4); transform: translate(-10px,10px); }
        40% { clip-path: var(--move5); transform: translate(10px,-10px); }
        50% { clip-path: var(--move6); transform: translate(-10px,10px); }
        60% { clip-path: var(--move1); transform: translate(10px,-10px); }
        70% { clip-path: var(--move3); transform: translate(-10px,10px); }
        80% { clip-path: var(--move2); transform: translate(10px,-10px); }
        90% { clip-path: var(--move4); transform: translate(-10px,10px); }
        100% { clip-path: var(--move1); transform: translate(0); }
      }
    `}</style>
  </>
);

const GlowingShadowButton = () => (
    <>
        <button className="glowing-shadow-btn-preview">Brilho</button>
        <style>{`
            .glowing-shadow-btn-preview {
                padding: 12px 24px;
                color: #00ff88;
                background-color: #1a1a1a;
                border: 1px solid #00ff88;
                transition: all 0.4s ease-in-out;
                border-radius: 100px;
                font-size: 1rem;
                cursor: pointer;
            }
            .glowing-shadow-btn-preview:hover {
                box-shadow: 0px 0px 150px 0px #00ff88;
                transform: translateY(-10px);
            }
        `}</style>
    </>
);

const JelloButton = () => (
    <>
        <button className="jello-btn-preview">Jello</button>
        <style>{`
            .jello-btn-preview {
                position: relative;
                padding: 12px 30px;
                border-radius: 100px;
                border: none;
                background-color: #9a00ff;
                color: white;
                box-shadow: 0px 10px 10px #f2deff inset,
                0px 5px 10px #280042,
                0px -10px 10px #700db0 inset;
                cursor: pointer;
            }
            .jello-btn-preview::before {
                width: 70%; height: 2px; position: absolute;
                background-color: #d28cff; content: "";
                filter: blur(1px); top: 7px; border-radius: 50%;
            }
            .jello-btn-preview::after {
                width: 70%; height: 2px; position: absolute;
                background-color: #d28cff; content: "";
                filter: blur(1px); bottom: 7px; border-radius: 50%;
            }
            .jello-btn-preview:hover {
                animation: jello-horizontal-preview 0.9s both;
            }
            @keyframes jello-horizontal-preview {
                0% { transform: scale3d(1, 1, 1); }
                30% { transform: scale3d(1.25, 0.75, 1); }
                40% { transform: scale3d(0.75, 1.25, 1); }
                50% { transform: scale3d(1.15, 0.85, 1); }
                65% { transform: scale3d(0.95, 1.05, 1); }
                75% { transform: scale3d(1.05, 0.95, 1); }
                100% { transform: scale3d(1, 1, 1); }
            }
        `}</style>
    </>
);

const GoldenBorderButton = () => (
  <>
    <button className="golden-border-btn-preview">Dourado</button>
    <style>{`
        .golden-border-btn-preview {
            padding: 12px 24px;
            color: white;
            font-size: 1rem;
            border: none;
            border-radius: 10px;
            background: linear-gradient(to right,#77530a,#ffd277,#77530a,#77530a,#ffd277,#77530a);
            background-size: 250%;
            background-position: left;
            position: relative;
            transition: 1s;
            overflow: hidden;
            cursor: pointer;
        }
        .golden-border-btn-preview .text-content {
          position: relative;
          z-index: 2;
        }
        .golden-border-btn-preview::before {
            position: absolute;
            content: "";
            width: 97%;
            height: 90%;
            border-radius: 8px;
            transition: 1s;
            background: radial-gradient(#363000 20%,#171400);
            background-size: 200%;
            pointer-events: none;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        .golden-border-btn-preview:hover {
            background-position: right;
        }
        .golden-border-btn-preview:hover::before {
            background-position: right;
        }
    `}</style>
  </>
);

const MagneticButton = () => (
  <>
    <div id="magnetic-btn-container" style={{height: '150px', width: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div className="magnetic-btn-preview">
        <button className="magnetic-inner-btn-preview">
          <span className="magnetic-text-preview">Contato</span>
        </button>
      </div>
    </div>
    <style>{`
      .magnetic-btn-preview {
        border-radius: 50%;
        width: 150px;
        height: 150px;
        transition: transform 0.4s;
        position: relative;
      }
      .magnetic-inner-btn-preview {
        padding: 20px;
        outline: 3px #000 solid;
        border-radius: 50%;
        width: 150px !important;
        height: 150px !important;
        transition: 0.4s;
        background: #2DFFD2 !important;
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }
      .magnetic-btn-preview::before {
        position: absolute;
        width: 100%;
        height: 100%;
        content: "";
        background: #000;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        border-radius: 50% !important;
        z-index: 50;
        transition: 0.4s;
        pointer-events: none;
      }
      .magnetic-btn-preview:hover::before {
        transform: translate(-50%, -50%) scale(1.05);
      }
      .magnetic-text-preview {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        transition: color 1s;
        z-index: 60;
        color: #000;
        font-weight: bold;
      }
      .magnetic-btn-preview:hover .magnetic-text-preview {
        color: #2DFFD2 !important;
      }
    `}</style>
  </>
);

const TextShineAnimation = () => (
    <>
        <p className="text-shine-preview">Efeito de Brilho</p>
        <style>{`
            .text-shine-preview {
                font-size: 2rem;
                font-weight: bold;
                background: linear-gradient(90deg, #0C0E0F, #fff, #0C0E0F);
                background-repeat: no-repeat;
                background-size: 80%;
                animation: shine-anim-preview 2s linear infinite;
                -webkit-background-clip: text;
                background-clip: text;
                color: rgba(255, 255, 255, 0.5);
            }
            @keyframes shine-anim-preview {
                0% { background-position: -500%; }
                100% { background-position: 500%; }
            }
        `}</style>
    </>
);

const FlickeringText = () => (
  <>
    <div id="flicker-text-container-preview">
        Flicker
    </div>
    <style>{`
        #flicker-text-container-preview span {
            display: inline-block;
            transition: opacity 1s ease;
        }
    `}</style>
  </>
);

const GlowingBorderEffect = () => (
    <>
        <div className="glowing-border-preview">
          Conteúdo
        </div>
        <style>{`
            .glowing-border-preview {
                position: relative;
                width: 200px;
                height: 100px;
                background: #292929;
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 20px;
                overflow: hidden;
            }
            .glowing-border-preview::before {
                content: "";
                width: 600px;
                height: 600px;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                filter: blur(10px);
                position: absolute;
                background: conic-gradient(from 5deg at 50% 50%, transparent 280deg, #00ffd1 1turn, transparent 361deg);
                animation: rotate-glow-preview 5s linear infinite;
            }
            @keyframes rotate-glow-preview {
                to { transform: translate(-50%, -50%) rotate(1turn); }
            }
        `}</style>
    </>
);

const InfiniteCarouselPreview = () => (
  <>
    <div className="infinite-carousel-preview">
      <div className="carousel-track-infinite-preview">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="carousel-slide-infinite-preview">
            <img src={`https://picsum.photos/seed/logo${i+1}/200/100`} alt={`Logo ${i+1}`} />
          </div>
        ))}
      </div>
    </div>
    <style>{`
      .infinite-carousel-preview {
        width: 100%;
        overflow: hidden;
        position: relative;
      }
      .infinite-carousel-preview:before,
      .infinite-carousel-preview:after {
        content: "";
        position: absolute;
        width: 100px;
        height: 100%;
        z-index: 2;
        background: linear-gradient(to right, hsl(var(--card)) 0%, transparent 100%);
        pointer-events: none;
      }
      .infinite-carousel-preview:before {
        left: 0;
        top: 0;
      }
      .infinite-carousel-preview:after {
        right: 0;
        top: 0;
        transform: rotateZ(180deg);
      }
      .carousel-track-infinite-preview {
        display: flex;
        width: calc(200px * 14); /* slide_width * slide_count */
        animation: scroll-infinite-preview 40s linear infinite;
      }
      .carousel-slide-infinite-preview {
        width: 200px;
        padding: 10px;
        flex-shrink: 0;
      }
       .carousel-slide-infinite-preview img {
        width: 100%;
        border-radius: 8px;
        object-fit: contain;
      }
      @keyframes scroll-infinite-preview {
        0% { transform: translateX(0); }
        100% { transform: translateX(calc(-200px * 7)); } /* -slide_width * (slide_count / 2) */
      }
    `}</style>
  </>
);

const CoverFlowCarouselPreview = () => (
  <>
    <div className="coverflow-carousel-preview">
       {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="coverflow-slide-preview">
          <img src={`https://picsum.photos/seed/cover${i+1}/300/400`} alt={`Capa ${i+1}`} />
        </div>
      ))}
    </div>
    <style>{`
      .coverflow-carousel-preview {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 300px;
        perspective: 1200px;
      }
      .coverflow-slide-preview {
        width: 180px;
        height: 240px;
        transition: transform 0.5s ease, opacity 0.5s ease, filter 0.5s ease;
        position: absolute;
      }
       .coverflow-slide-preview img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
      }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(1) { transform: translateX(-150%) rotateY(-45deg) scale(0.8); opacity: 0.5; filter: blur(3px); }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(2) { transform: translateX(-100%) rotateY(-45deg) scale(0.9); opacity: 0.7; filter: blur(2px); }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(3) { transform: translateX(-50%) rotateY(-45deg); opacity: 0.9; filter: blur(1px); }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(4) { transform: translateX(0) scale(1.1); z-index: 10; }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(5) { transform: translateX(50%) rotateY(45deg); opacity: 0.9; filter: blur(1px); }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(6) { transform: translateX(100%) rotateY(45deg) scale(0.9); opacity: 0.7; filter: blur(2px); }
      .coverflow-carousel-preview .coverflow-slide-preview:nth-child(7) { transform: translateX(150%) rotateY(45deg) scale(0.8); opacity: 0.5; filter: blur(3px); }
      
      .coverflow-carousel-preview:hover .coverflow-slide-preview:not(:nth-child(4)) {
         transform: translateX(0) rotateY(0) scale(1);
         opacity: 0.5;
         filter: blur(2px);
      }
       .coverflow-carousel-preview:hover .coverflow-slide-preview:hover {
        transform: scale(1.2);
        opacity: 1;
        filter: blur(0);
        z-index: 11;
      }
    `}</style>
  </>
);

const TextMarqueeEffect = () => (
  <>
    <div className="marquee-preview-container">
      <div className="marquee-preview-text">
        <span>EFEITO DE TEXTO EM LETREIRO • EFEITO DE TEXTO EM LETREIRO • </span>
        <span>EFEITO DE TEXTO EM LETREIRO • EFEITO DE TEXTO EM LETREIRO • </span>
      </div>
    </div>
    <style>{`
      .marquee-preview-container {
        width: 100%;
        overflow: hidden;
        white-space: nowrap;
        background: #111;
        color: white;
        padding: 10px 0;
        border-radius: 8px;
      }
      .marquee-preview-text {
        display: inline-block;
        animation: marquee-preview-animation 20s linear infinite;
        font-size: 1.2rem;
        font-weight: bold;
      }
      @keyframes marquee-preview-animation {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `}</style>
  </>
);

const StylizedScrollbar = () => (
  <>
    <div className="stylized-scrollbar-preview">
        <p>Este contêiner tem uma barra de rolagem estilizada. Adicione mais conteúdo para vê-la.</p>
        <p style={{height: '200px'}}>Mais conteúdo aqui...</p>
    </div>
    <style>{`
      .stylized-scrollbar-preview {
        height: 150px;
        width: 100%;
        overflow-y: auto;
        background: #f0f0f0;
        border: 1px solid #ccc;
        padding: 10px;
        border-radius: 8px;
      }
      .stylized-scrollbar-preview::-webkit-scrollbar {
        width: 8px;
        height: 8px;
        background-color: #202020;
        border-radius: 50px;
      }
      .stylized-scrollbar-preview::-webkit-scrollbar-thumb {
        background: linear-gradient(to right, transparent 40%, #00FFF7);
        border-radius: 50px;
      }
    `}</style>
  </>
);

const DebouncePreview = () => {
    return (
        <>
            <div className="space-y-2">
                <input
                    id="debounce-input-preview"
                    type="text"
                    placeholder="Digite para ver o debounce..."
                    className="border p-2 rounded-md w-full"
                />
                <p className="text-sm text-muted-foreground">
                    Mensagem no console aparecerá 300ms após você parar de digitar.
                </p>
            </div>
        </>
    );
};

const ThrottlePreview = () => {
    return (
        <>
            <div className="space-y-2">
                <div id="throttle-box-preview" className="w-full h-24 border rounded-md p-2 overflow-auto bg-muted/30">
                    Role aqui dentro...
                    <div style={{ height: '200px' }}></div>
                </div>
                <p className="text-sm text-muted-foreground">
                    Mensagem no console aparecerá no máximo a cada 500ms durante a rolagem.
                </p>
            </div>
        </>
    );
};

const SlugifyPreview = () => (
  <div className="space-y-2">
    <p className="text-sm text-muted-foreground">A string "Olá Mundo & Cia!" vira:</p>
    <div className="font-mono text-primary bg-muted rounded p-2 text-sm">
      ola-mundo-e-cia
    </div>
     <p className="text-sm text-muted-foreground mt-2">"Isso é um teste?" vira:</p>
    <div className="font-mono text-primary bg-muted rounded p-2 text-sm">
      isso-e-um-teste
    </div>
  </div>
);

const PaginatePreview = () => (
    <div className="text-sm text-muted-foreground space-y-2">
        <p>Exemplo com 25 itens, 5 por página, mostrando página 2:</p>
        <div className="font-mono text-primary bg-muted rounded p-2 text-xs overflow-x-auto">
            <pre>{`{\n  "currentPage": 2,\n  "perPage": 5,\n  "total": 25,\n  "totalPages": 5,\n  "data": [\n    // Item 6 a 10\n  ]\n}`}</pre>
        </div>
    </div>
);

const ReadTimePreview = () => (
    <div className="text-sm text-muted-foreground space-y-2">
        <p>Texto com 300 palavras:</p>
        <div className="font-mono text-primary bg-muted rounded p-2 text-sm">
            2 min de leitura
        </div>
         <p className="text-sm text-muted-foreground mt-2">Texto com 80 palavras:</p>
        <div className="font-mono text-primary bg-muted rounded p-2 text-sm">
            Menos de 1 min de leitura
        </div>
    </div>
);

const CsvToJsonPreview = () => (
    <div className="space-y-2 text-sm">
        <p className="text-muted-foreground">Entrada CSV:</p>
        <pre className="font-mono bg-muted p-2 rounded text-xs">{'nome,idade\\nFulano,30\\nCiclana,25'}</pre>
        <p className="text-muted-foreground">Saída JSON:</p>
        <pre className="font-mono text-primary bg-muted p-2 rounded text-xs overflow-x-auto">
            {`[\n  { "nome": "Fulano", "idade": "30" },\n  { "nome": "Ciclana", "idade": "25" }\n]`}
        </pre>
    </div>
);

const CopyToClipboardPreview = () => {
    return (
        <div>
            <button
                id="copy-preview-btn"
                className="w-full bg-primary text-primary-foreground p-2 rounded-md hover:bg-primary/90"
            >
                Clique para copiar "Copiado com sucesso!"
            </button>
        </div>
    );
};

const CarouselWithProgressPaginationPreview = () => (
    <>
        <div className="carrosselprogresso-preview">
            <div className="swiper-container">
                <div className="swiper-wrapper">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className={`swiper-slide`} data-swiper-slide-index={i}>
                            <img src={`https://picsum.photos/seed/progress${i+1}/400/250`} alt={`Slide ${i+1}`} />
                        </div>
                    ))}
                </div>
                <div className="swiper-pagination"></div>
            </div>
        </div>
        <style>{`
            .carrosselprogresso-preview {
                position: relative;
                width: 100%;
                overflow: hidden;
            }
             .carrosselprogresso-preview::before {
                content:"";
                position: absolute;
                width: 100%;
                height: 100%;
                z-index: 2;
                background: linear-gradient(to right, hsl(var(--card)) 5%, transparent 15%, transparent 85%, hsl(var(--card)) 95%);
                pointer-events: none;
            }
            .carrosselprogresso-preview .swiper-container {
                width: 100%;
                height: 100%;
            }
            .carrosselprogresso-preview .swiper-slide {
                text-align: center;
                font-size: 18px;
                background: hsl(var(--card));
                display: flex;
                justify-content: center;
                align-items: center;
                opacity: 0.6;
                filter: blur(5px);
                transform: scale(0.8);
                transition: opacity 0.5s, filter 0.5s, transform 0.5s;
            }
            .carrosselprogresso-preview .swiper-slide-next {
                opacity: 1;
                filter: blur(0px);
                transform: scale(1);
                z-index: 10;
            }
            .carrosselprogresso-preview .swiper-slide img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 8px;
            }
            .carrosselprogresso-preview .swiper-pagination {
                position: relative;
                padding-top: 20px;
                text-align: center;
            }
            .carrosselprogresso-preview .swiper-pagination-bullet {
                position: relative;
                display: inline-block;
                height: 3px;
                width: 40px;
                opacity: 1 !important;
                border-radius: 2px;
                background: hsl(var(--muted)) !important;
                transition: width 0.3s ease;
                overflow: hidden;
                margin: 0 4px !important;
            }
            .carrosselprogresso-preview .swiper-pagination-bullet-active {
                width: 150px !important;
            }
            .carrosselprogresso-preview .swiper-pagination-bullet::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                height: 100%;
                width: 0;
                border-radius: 2px;
                background: linear-gradient(to right, #00feff, #00ff73);
                transition: width 3s linear;
            }
            .carrosselprogresso-preview .swiper-pagination-bullet-active::after {
                width: 100%;
            }
        `}</style>
    </>
);

const CarouselWithOpacityAnimationPreview = () => (
    <>
      <div className="opacity-carousel-preview">
        <div className="swiper-wrapper">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="swiper-slide" data-swiper-slide-index={i}>
              <img src={`https://picsum.photos/seed/opacity${i + 1}/200/100`} alt={`Slide ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .opacity-carousel-preview {
            width: 100%;
            overflow: hidden;
        }
        .opacity-carousel-preview .swiper-wrapper {
            transition-timing-function: linear !important;
            display: flex;
        }
        .opacity-carousel-preview .swiper-slide {
            opacity: 0.2;
            filter: blur(5px);
            animation: opacidade-preview 5s infinite;
            transition: 0.5s;
            width: 200px;
            flex-shrink: 0;
        }
        .opacity-carousel-preview .swiper-slide img {
            width: 100%;
            border-radius: 8px;
        }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="0"] { animation-delay: 0.5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="1"] { animation-delay: 1s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="2"] { animation-delay: 1.5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="3"] { animation-delay: 2s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="4"] { animation-delay: 2.5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="5"] { animation-delay: 3s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="6"] { animation-delay: 3.5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="7"] { animation-delay: 4s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="8"] { animation-delay: 4.5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="9"] { animation-delay: 5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="10"] { animation-delay: 5.5s; }
        .opacity-carousel-preview .swiper-slide[data-swiper-slide-index="11"] { animation-delay: 6s; }
        
        @keyframes opacidade-preview {
            0%, 100% { opacity: 0.2; filter: blur(5px); }
            50% { opacity: 1; filter: blur(0px); }
        }
      `}</style>
    </>
);

const CarouselWithActiveFocusPreview = () => (
    <>
      <div className="focus-carousel-preview">
        <div className="swiper-wrapper">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`swiper-slide ${i === 2 ? 'swiper-slide-active' : ''}`}>
              <img src={`https://picsum.photos/seed/focus${i + 1}/200/150`} alt={`Slide ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .focus-carousel-preview {
            width: 100%;
            overflow: hidden;
        }
        .focus-carousel-preview .swiper-wrapper {
            display: flex;
            align-items: center;
        }
        .focus-carousel-preview .swiper-slide {
            opacity: 0.3;
            transition: 0.5s;
            width: 200px;
            flex-shrink: 0;
            padding: 0 10px;
        }
         .focus-carousel-preview .swiper-slide img {
            width: 100%;
            border-radius: 8px;
         }
        .focus-carousel-preview .swiper-slide-active {
            opacity: 1;
            transform: scale(1.1);
            transition: 0.5s;
        }
      `}</style>
    </>
);

const Vertical3DCarouselPreview = () => (
    <>
      <div className="carrosselverticalpai-preview">
        <div className="carrosselvertical-preview">
          <div className="swiper-wrapper">
             {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={`swiper-slide ${
                    i === 2 ? 'swiper-slide-active' :
                    i === 1 ? 'swiper-slide-prev' :
                    i === 3 ? 'swiper-slide-next' : ''
                }`}>
                    <img src={`https://picsum.photos/seed/v3d${i+1}/200/150`} alt={`Slide ${i+1}`} />
                </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .carrosselverticalpai-preview {
            overflow: hidden !important;
            width: 100%;
            height: 300px;
            position: relative;
        }
        .carrosselverticalpai-preview::before{
            content:"";
            position: absolute;
            width: 100%;
            height: 100%;
            z-index: 2;
            background: linear-gradient(to top, hsl(var(--card)) 5%, transparent 25%, transparent 75%, hsl(var(--card)) 95%);
            pointer-events: none;
        }
        .carrosselvertical-preview {
            transform: rotate(90deg) translatex(-120px) !important;
            height: 100%;
        }
        .carrosselvertical-preview .swiper-wrapper {
            display: flex;
            align-items: center;
            height: 100%;
             margin: 250px !important;
        }
        .carrosselvertical-preview .swiper-slide{
            transform: rotate(-90deg);
            filter: blur(2px);
            opacity: 0.8;
            transform: perspective(900px) rotateY(55deg) rotate(-90deg) scale(0.7);
            transition: 0.5s;
            width: 200px !important;
            flex-shrink: 0;
        }
        .carrosselvertical-preview .swiper-slide-next{
            transform: perspective(900px) rotateY(55deg) rotate(-90deg) scale(0.7);
        }
        .carrosselvertical-preview .swiper-slide-prev{
            transform: perspective(900px) rotateY(-55deg) rotate(-90deg) scale(0.7);
        }
        .carrosselvertical-preview .swiper-slide-active{
            filter: blur(0px);
            opacity: 1;
            transform: rotate(-90deg) scale(1.1);
            transition: 0.5s;
            z-index: 10;
        }
         .carrosselvertical-preview .swiper-slide img {
            width: 100%;
            border-radius: 8px;
         }
      `}</style>
    </>
);

const AnimatedContentCarouselPreview = () => (
    <>
      <div className="animated-content-carousel-preview">
        <div className="swiper-wrapper">
          <div className="swiper-slide swiper-slide-active">
            <div className="slide-content">
              <h3 className="inf1">Título 1</h3>
              <p className="inf2">Descrição do slide 1.</p>
              <button className="inf3">Saiba mais</button>
            </div>
          </div>
          <div className="swiper-slide">
             <div className="slide-content">
              <h3>Título 2</h3>
              <p>Descrição do slide 2.</p>
               <button>Saiba mais</button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .animated-content-carousel-preview {
            width: 100%;
            height: 200px;
            overflow: hidden;
            background: #222;
            color: white;
            border-radius: 8px;
        }
        .animated-content-carousel-preview .swiper-wrapper { display: flex; }
        .animated-content-carousel-preview .swiper-slide { 
            width: 100% !important; 
            flex-shrink: 0;
            padding: 20px;
        }
        .animated-content-carousel-preview .slide-content > * {
             transition: 1s;
        }
        .animated-content-carousel-preview .swiper-slide:not(.swiper-slide-active) .slide-content > * {
            opacity: 0;
            transform: translateY(50px);
        }
        .animated-content-carousel-preview .swiper-slide-active .inf1 { opacity: 1; transform: translateY(0); transition-delay: 0.3s; }
        .animated-content-carousel-preview .swiper-slide-active .inf2 { opacity: 1; transform: translateY(0); transition-delay: 0.5s; }
        .animated-content-carousel-preview .swiper-slide-active .inf3 { opacity: 1; transform: translateY(0); transition-delay: 0.7s; }
        .animated-content-carousel-preview .slide-content button {
            margin-top: 10px;
            padding: 8px 16px;
            background: #673AB7;
            border: none;
            color: white;
            border-radius: 4px;
        }
      `}</style>
    </>
);


export const effects: LibraryItem[] = [
  {
    id: 'glassmorphism-card',
    name: 'Cartão de Vidro',
    description: 'Um componente de cartão com efeito de vidro fosco (glassmorphism). O fundo é desfocado e semitransparente, criando uma sensação de profundidade.',
    category: 'effect',
    technologies: ['HTML', 'CSS'],
    tags: ['cartão', 'ui', 'design'],
    icon: Wand2,
    preview: (
        <div style={{ background: 'linear-gradient(to right, #8e2de2, #4a00e0)', padding: '2rem', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={cardStyle}>
            <div style={cardContentStyle}>
              <h3>Glassmorphism</h3>
              <p>Este é um cartão com efeito de vidro fosco.</p>
            </div>
          </div>
        </div>
      ),
    code: `
<div class="card">
  <div class="card-content">
    <h3>Glassmorphism</h3>
    <p>Este é um cartão com efeito de vidro fosco.</p>
  </div>
</div>

<style>
  .card {
    width: 300px;
    height: 200px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 20px;
    color: white; /* Garanta que o texto seja visível no fundo */
  }
  /* Para fins de demonstração, adicione um fundo ao body */
  body {
    background: linear-gradient(to right, #8e2de2, #4a00e0);
  }
</style>
    `,
    implementationNotes: 'Este efeito depende muito da propriedade `backdrop-filter` do CSS. Garanta que o contêiner pai tenha uma imagem de fundo ou gradiente para que o desfoque seja visível. Podem ser necessários fallbacks para navegadores mais antigos.',
    variations: 'A quantidade de desfoque, a opacidade da cor de fundo e a borda podem ser ajustadas para criar diferentes níveis do efeito de vidro. Adicionar uma animação sutil de hover pode melhorar a interatividade.',
  },
  {
    id: '3d-tilt',
    name: 'Efeito de Inclinação 3D',
    description: 'Um efeito de hover que inclina um elemento no espaço 3D com base na posição do cursor, criando uma experiência interativa e envolvente.',
    category: 'effect',
    technologies: ['JavaScript', 'CSS'],
    tags: ['hover', 'animação', '3d'],
    icon: Wand2,
    preview: <TiltPreview />,
    code: `
<div class="tilt-element">Inclinação 3D</div>

<script>
  const tiltElement = document.querySelector('.tilt-element');

  tiltElement.addEventListener('mousemove', (e) => {
    const rect = tiltElement.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const yRotation = (x / rect.width) * 40;
    const xRotation = (y / rect.height) * -40;

    tiltElement.style.transform = \`perspective(500px) scale(1.05) rotateX(\${xRotation}deg) rotateY(\${yRotation}deg)\`;
  });

  tiltElement.addEventListener('mouseout', () => {
    tiltElement.style.transform = 'perspective(500px) scale(1) rotateX(0) rotateY(0)';
  });
</script>

<style>
  .tilt-element {
    width: 200px;
    height: 200px;
    background: #673AB7;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    transition: transform 0.1s;
    will-change: transform;
  }
</style>
    `,
    implementationNotes: 'O JavaScript calcula a rotação com base na posição do cursor em relação ao centro do elemento. A propriedade `perspective` na transformação é crucial para o efeito 3D.',
    variations: 'Ajuste o fator de multiplicação (por exemplo, `* 40`) para controlar a intensidade da inclinação. Isso pode ser aplicado a cartões, imagens ou qualquer outro elemento de nível de bloco.',
  },
   {
    id: 'flip-card',
    name: 'Cartão que Vira',
    description: 'Um cartão que vira horizontalmente ao passar o mouse, revelando o conteúdo no verso. Ótimo para mostrar informações adicionais.',
    category: 'effect',
    technologies: ['HTML', 'CSS'],
    tags: ['cartão', 'hover', 'animação', '3d'],
    icon: Wand2,
    preview: <FlipCard />,
    code: `
<div class="flip-card">
  <div class="flip-card-inner">
    <div class="flip-card-front">
      <p>Passe o mouse aqui</p>
    </div>
    <div class="flip-card-back">
      <p>Efeito Revelado!</p>
    </div>
  </div>
</div>

<style>
  .flip-card {
    background-color: transparent;
    width: 190px;
    height: 254px;
    perspective: 1000px;
  }
  .flip-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.8s;
    transform-style: preserve-3d;
  }
  .flip-card:hover .flip-card-inner {
    transform: rotateY(180deg);
  }
  .flip-card-front, .flip-card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 1rem;
    font-size: 1.2rem;
  }
  .flip-card-front {
    background-color: #673AB7;
    color: white;
  }
  .flip-card-back {
    background-color: dodgerblue;
    color: white;
    transform: rotateY(180deg);
  }
style>
    `,
    implementationNotes: 'A mágica acontece com `transform-style: preserve-3d` no contêiner interno e `backface-visibility: hidden` nas faces. A rotação é acionada no estado `:hover`.',
    variations: 'Você pode mudar a direção da virada para `rotateX` para um efeito vertical. A duração da transição e as funções de tempo podem ser ajustadas para diferentes sensações.',
  },
  {
    id: 'spotlight-hover',
    name: 'Efeito Spotlight no Hover',
    description: 'Um efeito de hover que cria uma luz de "spotlight" que segue o cursor do mouse sobre um elemento, destacando-o de forma elegante.',
    category: 'effect',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['hover', 'animação', 'luz'],
    icon: Wand2,
    preview: <SpotlightHoverEffect />,
    code: `
<div class="spotlight-card-preview">
  <div class="spotlight-content-preview">
    <h3>Efeito Spotlight</h3>
    <p>Passe o mouse para ver o efeito.</p>
  </div>
</div>

<style>
  .spotlight-card-preview {
    position: relative;
    width: 300px;
    height: 200px;
    background-color: #1a1a1a;
    border-radius: 16px;
    overflow: hidden;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .spotlight-card-preview::before {
    content: '';
    position: absolute;
    left: var(--mouse-x);
    top: var(--mouse-y);
    width: 150px;
    height: 150px;
    background: radial-gradient(circle at center, rgba(103, 58, 183, 0.5) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    pointer-events: none; /* Garante que o pseudo-elemento não interfira com o mouse */
  }
  .spotlight-content-preview {
    text-align: center;
    z-index: 1;
  }
</style>

<script>
  const card = document.querySelector('.spotlight-card-preview');
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', \`\${x}px\`);
    card.style.setProperty('--mouse-y', \`\${y}px\`);
  });
</script>
    `,
    implementationNotes: 'O JavaScript atualiza as variáveis CSS (`--mouse-x`, `--mouse-y`) com a posição do cursor. O CSS usa essas variáveis para posicionar o gradiente radial no pseudo-elemento `::before`.',
    variations: 'Altere o tamanho, a cor e a forma do gradiente radial para diferentes estilos de spotlight. O efeito pode ser aplicado a qualquer contêiner.',
  },
  {
    id: 'text-gradient-animation',
    name: 'Animação de Gradiente em Texto',
    description: 'Aplica um gradiente animado a um texto, fazendo com que as cores mudem continuamente, criando um efeito visual atraente.',
    category: 'effect',
    technologies: ['CSS'],
    tags: ['texto', 'animação', 'gradiente'],
    icon: Wand2,
    preview: <AnimatedGradientText />,
    code: `
<h2 class="animated-gradient-text-preview">Texto com Gradiente Animado</h2>

<style>
  .animated-gradient-text-preview {
    font-size: 2.5rem;
    font-weight: bold;
    background: linear-gradient(90deg, #ff8a00, #e52e71, #8a2be2, #4169e1);
    background-size: 400% 400%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: gradient-animation-preview 8s ease infinite;
  }

  @keyframes gradient-animation-preview {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
</style>
    `,
    implementationNotes: 'O efeito é criado animando a posição de um gradiente de fundo grande. `background-clip: text` e `text-fill-color: transparent` são cruciais para que o fundo seja visível apenas através do texto.',
    variations: 'As cores, a direção do gradiente (por exemplo, 180deg) e a duração da animação podem ser facilmente personalizadas no CSS para se adequar ao seu design.',
  },
  {
    id: 'animated-gradient-background',
    name: 'Fundo com Gradiente Animado',
    description: 'Um fundo com um gradiente que se move suavemente, criando um efeito visual dinâmico e moderno para seções ou para a página inteira.',
    category: 'effect',
    technologies: ['CSS'],
    tags: ['fundo', 'animação', 'gradiente'],
    icon: Wand2,
    preview: <AnimatedGradientBackground />,
    code: `
<div class="animated-gradient-bg-preview">
  Fundo com Gradiente Animado
</div>

<style>
.animated-gradient-bg-preview {
    width: 100%;
    height: 200px;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
    background-size: 400% 400%;
    animation: gradient-bg-preview 15s ease infinite;
}

@keyframes gradient-bg-preview {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}
</style>
    `,
    implementationNotes: 'Similar ao texto com gradiente animado, este efeito anima a `background-position` de um gradiente de fundo grande para criar um movimento contínuo. Pode ser aplicado a qualquer elemento de bloco.',
    variations: 'Mude as cores do gradiente, a velocidade da animação e o ângulo do gradiente para criar visuais completamente diferentes. Pode ser usado como fundo de página inteira ou para seções específicas.',
  },
  {
    id: 'crypto-text-effect',
    name: 'Efeito de Texto Criptografado',
    description: 'Um efeito de texto que embaralha os caracteres antes de revelar o texto final ao passar o mouse, ótimo para temas de tecnologia e hackers.',
    category: 'effect',
    technologies: ['JavaScript', 'HTML'],
    tags: ['texto', 'animação', 'hover'],
    icon: Wand2,
    preview: <CryptoTextEffect />,
    code: `
<h2 class="crypto-text-preview" data-value="TEXTO SECRETO">TEXTO SECRETO</h2>

<script>
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
document.querySelector(".crypto-text-preview").onmouseover = event => {  
  let iterations = 0;
  const target = event.target;
  
  const interval = setInterval(() => {
    target.innerText = target.innerText.split("")
      .map((letter, index) => {
        if(index < iterations) {
          return target.dataset.value[index];
        }
        return letters[Math.floor(Math.random() * 26)]
      })
      .join("");
    
    if(iterations >= target.dataset.value.length){
      clearInterval(interval);
    }
    
    iterations += 1 / 3;
  }, 30);
}
</script>

<style>
.crypto-text-preview {
    font-size: 2rem;
    font-family: monospace;
    color: #23d5ab;
    cursor: pointer;
}
</style>
    `,
    implementationNotes: 'O JavaScript itera sobre o texto, substituindo cada letra por um caractere aleatório em um intervalo de tempo. O texto original é armazenado em um atributo `data-value`.',
    variations: 'A velocidade da animação (30ms no `setInterval`), os caracteres usados para embaralhar e o evento de gatilho (pode ser `onclick` em vez de `onmouseover`) são facilmente personalizáveis.',
  },
  {
    id: 'parallax-scroll',
    name: 'Parallax na Rolagem',
    description: 'Cria um efeito de profundidade 3D movendo camadas de fundo e de primeiro plano em velocidades diferentes durante a rolagem.',
    category: 'effect',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['scroll', 'animação', '3d'],
    icon: Wand2,
    preview: <ParallaxScrollEffect />,
    code: `
<div class="parallax-container-preview">
    <div class="parallax-bg-preview"></div>
    <div class="parallax-content-preview">
        <h3>Parallax</h3>
        <p>Role para ver</p>
    </div>
</div>

<style>
    .parallax-container-preview {
        width: 100%;
        height: 200px;
        overflow-y: auto;
        overflow-x: hidden;
        perspective: 1px;
        position: relative;
        border: 1px solid #ccc;
        border-radius: 8px;
    }
    .parallax-bg-preview {
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        background-image: url('https://picsum.photos/seed/parallax/400/600');
        background-size: cover;
        z-index: -1;
    }
    .parallax-content-preview {
        text-align: center;
        position: relative;
        z-index: 1;
        color: white;
        background-color: rgba(0,0,0,0.4);
        padding: 20px;
        margin-top: 50px;
    }
</style>

<script>
    const parallaxContainer = document.querySelector('.parallax-container-preview');
    parallaxContainer.addEventListener('scroll', () => {
        const scrollTop = parallaxContainer.scrollTop;
        const bg = parallaxContainer.querySelector('.parallax-bg-preview');
        const content = parallaxContainer.querySelector('.parallax-content-preview');
        // Move o fundo mais devagar que a rolagem
        bg.style.transform = \`translateY(\${scrollTop * 0.5}px)\`;
        // Move o conteúdo um pouco mais devagar
        content.style.transform = \`translateY(\${scrollTop * 0.25}px)\`;
    });
</script>
    `,
    implementationNotes: 'Este exemplo aplica o efeito parallax a um contêiner rolável. O JS ouve o evento de rolagem e aplica uma transformação `translateY` com diferentes multiplicadores para o fundo e o conteúdo, criando a ilusão de profundidade.',
    variations: 'Pode ser aplicado à rolagem da página principal. Adicionar mais camadas com diferentes velocidades de rolagem pode intensificar o efeito 3D.',
  },
  {
    id: 'text-reveal-on-scroll',
    name: 'Revelar Texto na Rolagem',
    description: 'Um efeito que anima a entrada de um texto quando ele se torna visível na tela durante a rolagem.',
    category: 'effect',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['scroll', 'animação', 'texto'],
    icon: Wand2,
    preview: <TextRevealOnScroll />,
    code: `
<!-- O contêiner de rolagem é necessário para a demonstração isolada -->
<div style="height: 200px; overflow-y: scroll; border: 1px solid #ccc;">
  <div style="height: 300px;"></div> <!-- Espaço para rolar -->
  <div class="reveal-container-preview">
    <h3 class="reveal-text-preview">Texto que se Revela</h3>
  </div>
  <div style="height: 300px;"></div> <!-- Espaço para rolar -->
</div>

<style>
  .reveal-container-preview {
    overflow: hidden;
  }
  .reveal-text-preview {
    transform: translateY(100%);
    opacity: 0;
    transition: transform 1s ease, opacity 1s ease;
  }
  .reveal-container-preview.visible .reveal-text-preview {
    transform: translateY(0);
    opacity: 1;
  }
</style>

<script>
  const revealContainer = document.querySelector('.reveal-container-preview');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.5 // Aciona quando 50% do elemento está visível
  });
  
  observer.observe(revealContainer);
</script>
    `,
    implementationNotes: 'Este efeito usa a `IntersectionObserver` API, que é a abordagem moderna e performática para detectar quando um elemento entra na viewport. Quando o elemento se torna visível, uma classe `.visible` é adicionada para acionar a transição CSS.',
    variations: 'A animação pode ser alterada de `translateY` para `translateX`, `scale`, ou uma combinação. O `threshold` no observer pode ser ajustado para acionar a animação mais cedo ou mais tarde.',
  },
  {
    id: 'cursor-trail-effect',
    name: 'Efeito de Trilha do Cursor',
    description: 'Cria um efeito de trilha visual que segue o movimento do cursor do mouse, adicionando um toque interativo e divertido à página.',
    category: 'effect',
    technologies: ['JavaScript', 'CSS'],
    tags: ['cursor', 'animação', 'interação'],
    icon: Wand2,
    preview: <CursorTrailEffect />,
    code: `
<!-- Este contêiner é apenas para o escopo da pré-visualização. -->
<!-- Na implementação real, o script pode ser anexado ao body. -->
<div class="cursor-trail-container-preview">
  <p>Mova o cursor aqui</p>
</div>

<style>
  /* Para a demonstração, o contêiner precisa de um tamanho. */
  .cursor-trail-container-preview {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .trail-preview {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #673AB7;
    pointer-events: none;
    animation: fade-out-preview 1s forwards;
  }
  @keyframes fade-out-preview {
    to {
      opacity: 0;
      transform: scale(0);
    }
  }
</style>

<script>
  // Anexa o evento à janela para um efeito em toda a página
  window.addEventListener('pointermove', (e) => {
    const trail = document.createElement('div');
    trail.className = 'trail-preview';
    document.body.appendChild(trail); // Anexa ao body
    trail.style.left = \`\${e.pageX}px\`;
    trail.style.top = \`\${e.pageY}px\`;
    setTimeout(() => {
      document.body.removeChild(trail);
    }, 1000); // Remove o elemento após a animação
  });
</script>
    `,
    implementationNotes: 'O JavaScript cria dinamicamente elementos `div` na posição do cursor a cada evento `pointermove`. O CSS cuida da aparência e da animação de desaparecimento. Anexar o listener ao `window` ou `document.body` aplica o efeito à página inteira.',
    variations: 'A forma, cor, tamanho e animação dos elementos da trilha podem ser alterados no CSS. Diferentes animações ou a criação de múltiplos elementos a cada movimento podem criar efeitos de trilha mais complexos, como partículas ou brilhos.',
  },
  {
    id: 'text-smoke-effect',
    name: 'Efeito de Fumaça em Texto',
    description: 'Um efeito visual que aplica uma distorção de fumaça animada a um texto usando filtros SVG.',
    category: 'effect',
    technologies: ['SVG', 'CSS'],
    tags: ['texto', 'animação', 'svg', 'filtro'],
    icon: Wand2,
    preview: <TextSmokeEffect />,
    code: `
<div class="smoke-container-preview">
    <svg viewBox="0 0 300 150">
        <defs>
            <filter id="smoke-filter-preview">
                <feTurbulence baseFrequency="0.01 0.04" numOctaves="3" seed="0" type="fractalNoise" result="turbulence">
                    <animate attributeName="baseFrequency" dur="10s" values="0.01 0.04;0.02 0.08;0.01 0.04" repeatCount="indefinite"></animate>
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="15" xChannelSelector="R" yChannelSelector="G"/>
            </filter>
        </defs>
        <text x="50%" y="50%" textAnchor="middle" dy=".3em" class="smoke-text-preview">FUMAÇA</text>
    </svg>
</div>
<style>
    .smoke-container-preview {
        background-color: #000;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
    }
    .smoke-text-preview {
        font-size: 3.5rem;
        font-weight: bold;
        fill: #fff;
        filter: url(#smoke-filter-preview);
    }
</style>
    `,
    implementationNotes: 'Este efeito utiliza um filtro SVG, especificamente `feTurbulence` para gerar ruído e `feDisplacementMap` para usar esse ruído para distorcer o texto. A animação muda a `baseFrequency` da turbulência para criar o movimento.',
    variations: 'Ajustar os valores de `baseFrequency`, `numOctaves`, `seed` e `scale` no filtro SVG pode alterar drasticamente a aparência da "fumaça", de sutil a muito intensa. A cor e a fonte do texto também podem ser alteradas.',
  },
  {
    id: 'flickering-text-effect',
    name: 'Texto com Opacidade Piscante',
    description: 'Um efeito sutil que anima a opacidade de cada letra individualmente para criar uma aparência de "piscar" ou instabilidade.',
    category: 'effect',
    technologies: ['JavaScript', 'CSS'],
    tags: ['texto', 'animação', 'sutil'],
    icon: Wand2,
    preview: <FlickeringText />,
    code: `
<h2 id="flicker-text-container-preview">FLICKER</h2>

<style>
    #flicker-text-container-preview span {
        display: inline-block;
        transition: opacity 1s ease;
    }
</style>

<script>
    const container = document.getElementById("flicker-text-container-preview");
    const text = container.textContent;
    container.innerHTML = "";
    [...text].forEach(letter => {
        const span = document.createElement("span");
        span.textContent = letter;
        container.appendChild(span);
    });
    setInterval(() => {
        container.querySelectorAll("span").forEach(span => {
            const randomValue = Math.random();
            span.style.opacity = (randomValue < 0.9 ? randomValue * 0.5 + 0.5 : 1).toFixed(2);
        });
    }, 300);
</script>
    `,
    implementationNotes: 'O JavaScript primeiro divide o texto em spans individuais. Em seguida, um `setInterval` atualiza a opacidade de cada letra em um intervalo regular para um valor aleatório, criando o efeito de piscar.',
    variations: 'A frequência da animação (300ms) e a lógica de aleatoriedade da opacidade podem ser ajustadas para criar efeitos mais rápidos, lentos ou mais dramáticos.',
  },
  {
    id: 'text-shine-animation',
    name: 'Animação de Brilho no Texto',
    description: 'Um efeito que simula uma luz brilhante passando sobre o texto.',
    category: 'effect',
    technologies: ['CSS'],
    tags: ['texto', 'brilho', 'animação', 'gradiente'],
    icon: Wand2,
    preview: <TextShineAnimation />,
    code: `
<p class="text-shine-preview">Efeito de Brilho</p>
<style>
    .text-shine-preview {
        font-size: 2rem;
        font-weight: bold;
        background: linear-gradient(90deg, #0C0E0F, #fff, #0C0E0F);
        background-repeat: no-repeat;
        background-size: 80%;
        animation: shine-anim-preview 2s linear infinite;
        -webkit-background-clip: text;
        background-clip: text;
        color: rgba(255, 255, 255, 0.5); /* Cor de fallback do texto */
    }
    @keyframes shine-anim-preview {
        0% { background-position: -500%; }
        100% { background-position: 500%; }
    }
</style>
    `,
    implementationNotes: 'Este efeito funciona de forma semelhante ao texto gradiente animado, mas o gradiente é projetado para parecer um reflexo de luz que se move através do texto. `background-clip: text` é a propriedade chave.',
    variations: 'A cor, a largura e a velocidade do "brilho" podem ser ajustadas alterando o `linear-gradient` e a duração da animação.',
  },
  {
    id: 'text-marquee-effect',
    name: 'Efeito de Letreiro (Marquee)',
    description: 'Um efeito de texto que rola horizontalmente de forma contínua, ideal para anúncios ou informações em destaque.',
    category: 'effect',
    technologies: ['CSS'],
    tags: ['texto', 'animação', 'letreiro'],
    icon: Wand2,
    preview: <TextMarqueeEffect />,
    code: `
<div class="marquee-preview-container">
  <div class="marquee-preview-text">
    <span>EFEITO DE TEXTO EM LETREIRO • EFEITO DE TEXTO EM LETREIRO • </span>
    <span>EFEITO DE TEXTO EM LETREIRO • EFEITO DE TEXTO EM LETREIRO • </span>
  </div>
</div>
<style>
  .marquee-preview-container {
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
  }
  .marquee-preview-text {
    display: inline-block;
    animation: marquee-preview-animation 20s linear infinite;
  }
  @keyframes marquee-preview-animation {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
</style>
    `,
    implementationNotes: 'O conteúdo de texto é duplicado para garantir uma rolagem contínua e sem falhas. A animação move o contêiner do texto em 50% de sua largura, que corresponde exatamente à largura de uma das cópias do texto.',
    variations: 'A velocidade da animação e a direção (`translateX` positivo ou negativo) podem ser alteradas. O efeito pode ser aplicado verticalmente alterando a propriedade `transform`.'
  },
    {
    id: 'conic-gradient-background',
    name: 'Fundo Desfocado Colorido',
    description: 'Um efeito de fundo que usa um gradiente cônico rotativo e desfocado para criar um visual vibrante e moderno.',
    category: 'effect',
    technologies: ['CSS'],
    tags: ['fundo', 'animação', 'gradiente', 'blur'],
    icon: Wand2,
    preview: <ConicGradientBackground />,
    code: `
<div class="conic-gradient-bg-preview-wrapper">
    <div class="conic-gradient-bg-preview"></div>
    <p>Fundo Desfocado Colorido</p>
</div>
<style>
    .conic-gradient-bg-preview-wrapper {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        overflow: hidden;
        background: #111;
        color: white;
    }
    .conic-gradient-bg-preview {
        width: 150%;
        height: 150%;
        background: conic-gradient(from 60deg,#05c601,#fd3d8f,#b823c3,#063ad8,#4901ac,#b823c3,#fd3d8f,#e8533c);
        filter: blur(35px);
        position: absolute;
        animation: rotate-gradient 10s linear infinite;
    }
    .conic-gradient-bg-preview-wrapper p {
        position: relative;
        z-index: 1;
    }
    @keyframes rotate-gradient {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
</style>
    `,
    implementationNotes: 'Este efeito usa um elemento posicionado absolutamente com um `conic-gradient` e um grande `blur`. O elemento é então animado para girar infinitamente, criando o movimento de cores.',
    variations: 'As cores, o ângulo inicial do gradiente cônico, a velocidade de rotação e a intensidade do desfoque (`blur`) podem ser alterados para criar diferentes atmosferas.',
  },
  {
    id: 'glowing-border-effect',
    name: 'Borda com Brilho Rotativo',
    description: 'Um efeito que cria uma borda com brilho que gira em torno de um contêiner, usando um gradiente cônico animado.',
    category: 'effect',
    technologies: ['CSS'],
    tags: ['borda', 'brilho', 'animação', 'gradiente'],
    icon: Wand2,
    preview: <GlowingBorderEffect />,
    code: `
<div class="glowing-border-preview">
  Conteúdo
</div>
<style>
    .glowing-border-preview {
        position: relative;
        width: 200px;
        height: 100px;
        background: #292929;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 20px;
        overflow: hidden;
    }
    .glowing-border-preview::before {
        content: "";
        width: 600px;
        height: 600px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        filter: blur(10px);
        position: absolute;
        background: conic-gradient(from 5deg at 50% 50%, transparent 280deg, #00ffd1 1turn, transparent 361deg);
        animation: rotate-glow-preview 5s linear infinite;
    }
    @keyframes rotate-glow-preview {
        to { transform: translate(-50%, -50%) rotate(1turn); }
    }
</style>
    `,
    implementationNotes: 'Um pseudo-elemento `::before` é usado para criar o brilho. Ele é muito maior que o contêiner e tem um gradiente cônico aplicado. Animar a rotação do pseudo-elemento cria o efeito de borda em movimento.',
    variations: 'As cores do gradiente, a velocidade da animação e a intensidade do desfoque (`blur`) podem ser alteradas para diferentes estilos visuais.',
  },
];

export const components: LibraryItem[] = [
  {
    id: 'pulsing-button',
    name: 'Botão Pulsante',
    description: 'Um botão com uma animação de pulsação sutil em sua sombra, chamando a atenção para uma chamada à ação principal.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'animação', 'cta'],
    icon: Puzzle,
    preview: <PulsingButton />,
    code: `
<button class="pulsing-btn-preview">Clique Aqui</button>

<style>
  .pulsing-btn-preview {
    padding: 12px 24px;
    border: none;
    background-color: #3F51B5;
    color: white;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    box-shadow: 0 0 0 0 rgba(63, 81, 181, 1);
    animation: pulse-preview 2s infinite;
  }

  @keyframes pulse-preview {
    0% {
      box-shadow: 0 0 0 0 rgba(63, 81, 181, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(63, 81, 181, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(63, 81, 181, 0);
    }
  }
</style>
    `,
    implementationNotes: 'O efeito é obtido usando uma animação CSS que manipula a propriedade `box-shadow`. A cor `rgba` com alfa variável é a chave para o efeito de fade-out.',
    variations: 'Altere a duração da animação, a propagação do `box-shadow` e a cor para combinar com diferentes sistemas de design.',
  },
  {
    id: 'neon-button',
    name: 'Botão Neon',
    description: 'Um botão com um efeito de brilho neon no hover, ideal para temas futuristas ou de tecnologia.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'hover', 'animação'],
    icon: Puzzle,
    preview: <NeonButton />,
    code: `
<button class="neon-btn-preview">Neon</button>

<style>
.neon-btn-preview {
    position: relative;
    padding: 15px 30px;
    font-size: 1.5rem;
    color: #03e9f4;
    background-color: transparent;
    border: 2px solid #03e9f4;
    border-radius: 5px;
    text-transform: uppercase;
    letter-spacing: 4px;
    cursor: pointer;
    transition: 0.5s;
    overflow: hidden;
}
.neon-btn-preview:hover {
    background: #03e9f4;
    color: #050801;
    box-shadow: 0 0 5px #03e9f4,
                0 0 25px #03e9f4,
                0 0 50px #03e9f4,
                0 0 200px #03e9f4;
}
</style>
    `,
    implementationNotes: 'O efeito de brilho é criado com múltiplas `box-shadow`. A transição suave no hover proporciona uma experiência de usuário agradável.',
    variations: 'A cor do brilho neon pode ser facilmente alterada modificando os valores de cor em CSS. A velocidade da transição também pode ser ajustada.'
  },
  {
    id: 'accordion',
    name: 'Acordeão',
    description: 'Um componente de interface que permite mostrar e esconder seções de conteúdo. Ideal para FAQs e menus compactos.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['layout', 'toggle', 'faq'],
    icon: Puzzle,
    preview: <AccordionComponent />,
    code: `
<!-- Estrutura HTML -->
<button class="accordion-preview">Seção 1</button>
<div class="panel-preview">
  <p>Conteúdo da seção 1.</p>
</div>

<button class="accordion-preview">Seção 2</button>
<div class="panel-preview">
  <p>Conteúdo da seção 2.</p>
</div>

<!-- Estilos CSS -->
<style>
  .accordion-preview {
    background-color: #eee;
    color: #444;
    cursor: pointer;
    padding: 18px;
    width: 100%;
    border: none;
    text-align: left;
    outline: none;
    font-size: 15px;
    transition: 0.4s;
  }
  .accordion-preview.active, .accordion-preview:hover {
    background-color: #ccc;
  }
  .panel-preview {
    padding: 0 18px;
    background-color: white;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.2s ease-out;
  }
  .accordion-preview:after {
    content: '\\002B'; /* Símbolo de mais */
    font-size: 13px;
    color: #777;
    float: right;
    margin-left: 5px;
  }
  .accordion-preview.active:after {
    content: "\\2212"; /* Símbolo de menos */
  }
</style>

<!-- Lógica JavaScript -->
<script>
  const accordions = document.getElementsByClassName("accordion-preview");
  for (let i = 0; i < accordions.length; i++) {
    accordions[i].addEventListener("click", function() {
      this.classList.toggle("active");
      const panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  }
</script>
    `,
    implementationNotes: 'O JavaScript alterna a classe `active` e ajusta o `max-height` do painel para criar a animação de deslizamento. O conteúdo do painel deve seguir imediatamente o botão do acordeão no HTML.',
    variations: 'Pode ser estendido para fechar outros acordeões abertos quando um novo for aberto, criando um comportamento de "acordeão exclusivo". Os ícones de mais/menos podem ser substituídos por outros, como setas.',
  },
  {
    id: 'tabs-component',
    name: 'Abas (Tabs)',
    description: 'Um componente de abas para organizar conteúdo em diferentes seções que podem ser alternadas pelo usuário.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['layout', 'navegação'],
    icon: Puzzle,
    preview: <TabsComponent />,
    code: `
<!-- Estrutura HTML -->
<div class="tabs-component-preview w-full max-w-sm">
    <div class="tabs-container-preview">
        <button class="tab-button-preview" data-tab="tab1-preview">Aba 1</button>
        <button class="tab-button-preview" data-tab="tab2-preview">Aba 2</button>
    </div>
    <div>
        <div data-tab-content="tab1-preview" class="tab-content-preview">
            <h3>Conteúdo da Aba 1</h3>
        </div>
        <div data-tab-content="tab2-preview" class="tab-content-preview" style="display:none;">
            <h3>Conteúdo da Aba 2</h3>
        </div>
    </div>
</div>

<!-- Estilos CSS -->
<style>
    .tabs-container-preview { display: flex; border-bottom: 1px solid #ccc; }
    .tab-button-preview { padding: 10px; cursor: pointer; border: 1px solid #ccc; background-color: #f1f1f1; }
    .tab-button-preview.active { background-color: #fff; border-bottom: 1px solid #fff; }
    .tab-content-preview { padding: 10px; border: 1px solid #ccc; border-top: none; }
</style>

<!-- Lógica JavaScript -->
<script>
    document.querySelectorAll('.tab-button-preview').forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.dataset.tab;
            const container = button.closest('.tabs-component-preview');
            
            container.querySelectorAll('.tab-content-preview').forEach(content => {
                content.style.display = content.dataset.tabContent === tabId ? 'block' : 'none';
            });
            container.querySelectorAll('.tab-button-preview').forEach(btn => {
                btn.classList.toggle('active', btn === button);
            });
        });
    });
    // Ativa a primeira aba de cada grupo por padrão
    document.querySelectorAll('.tabs-component-preview').forEach(container => {
        container.querySelector('.tab-button-preview').click();
    });
</script>
    `,
    implementationNotes: 'O JavaScript controla a visibilidade do conteúdo de cada aba. Os botões usam atributos `data-tab` para se conectar ao `data-tab-content` correspondente. É importante garantir que os seletores sejam específicos para o contêiner de abas para evitar conflitos.',
    variations: 'Os estilos podem ser amplamente personalizados. Animações de transição (fade in/out) podem ser adicionadas para uma troca mais suave entre as abas.',
  },
  {
    id: 'modal-dialog',
    name: 'Janela de Diálogo (Modal)',
    description: 'Uma janela de diálogo que sobrepõe o conteúdo principal para exibir informações importantes ou ações.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['popup', 'dialogo', 'overlay'],
    icon: Puzzle,
    preview: <ModalComponent id="modal-1" />,
    code: `
<!-- Botão para abrir o modal -->
<button id="myBtn-preview-modal-1">Abrir Modal</button>

<!-- O Modal -->
<div id="myModal-preview-modal-1" class="modal-preview">
  <div class="modal-content-preview">
    <span class="close-preview">&times;</span>
    <p>Este é um modal simples!</p>
  </div>
</div>

<style>
  .modal-preview {
    display: none; /* Oculto por padrão */
    position: fixed; 
    z-index: 100; 
    left: 0;
    top: 0;
    width: 100%; 
    height: 100%; 
    overflow: auto; 
    background-color: rgba(0,0,0,0.4); 
  }
  .modal-content-preview {
    background-color: #fefefe;
    margin: 15% auto;
    padding: 20px;
    border: 1px solid #888;
    width: 80%;
    max-width: 500px;
  }
  .close-preview {
    color: #aaa;
    float: right;
    font-size: 28px;
    font-weight: bold;
    cursor: pointer;
  }
</style>

<script>
  // Script para um único modal
  const modal = document.getElementById("myModal-preview-modal-1");
  const btn = document.getElementById("myBtn-preview-modal-1");
  const span = modal.querySelector(".close-preview");

  btn.onclick = () => { modal.style.display = "block"; }
  span.onclick = () => { modal.style.display = "none"; }
  window.onclick = (event) => {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }
</script>
    `,
    implementationNotes: 'O JavaScript controla a propriedade `display` do modal. IDs únicos são necessários para cada modal se houver múltiplos na mesma página. Clicar no "X", no botão de abrir ou fora da área do modal fecha a janela.',
    variations: 'Animações de entrada e saída (fade-in, slide-down) podem ser adicionadas com CSS para uma experiência mais fluida. O conteúdo do modal é totalmente personalizável.',
  },
  {
    id: 'draggable-element',
    name: 'Elemento Arrastável',
    description: 'Um componente que pode ser arrastado e movido pela tela com o mouse, útil para interfaces interativas como painéis e widgets.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['interação', 'arrastar-soltar', 'ui'],
    icon: Puzzle,
    preview: <DraggableElement id="drag-1" />,
    code: `
<div id="draggable-element-preview-drag-1">
  Arraste-me
</div>

<style>
  #draggable-element-preview-drag-1 {
    position: absolute;
    width: 120px;
    height: 120px;
    background-color: #f06;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    cursor: grab;
    user-select: none; /* Impede a seleção de texto ao arrastar */
    z-index: 10;
  }
</style>

<script>
  const draggable = document.getElementById('draggable-element-preview-drag-1');
  let isDragging = false;
  let offsetX, offsetY;

  draggable.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - draggable.offsetLeft;
    offsetY = e.clientY - draggable.offsetTop;
    draggable.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    draggable.style.left = (e.clientX - offsetX) + 'px';
    draggable.style.top = (e.clientY - offsetY) + 'px';
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    draggable.style.cursor = 'grab';
  });
</script>
    `,
    implementationNotes: 'O elemento deve ter `position: absolute` (ou `fixed/relative`). A lógica de arrastar acompanha o estado do mouse (mousedown, mousemove, mouseup). Adicionar listeners de eventos ao `document` para `mousemove` e `mouseup` é crucial para um arrasto suave fora do elemento.',
    variations: 'Pode ser aprimorado para adicionar limites de arrasto (para que não saia da tela), alinhamento a uma grade (snap-to-grid) ou para funcionar em dispositivos de toque (usando eventos `touchstart`, `touchmove`, `touchend`).',
  },
  {
    id: 'carousel',
    name: 'Carrossel',
    description: 'Um componente de slideshow para exibir uma série de itens, como imagens ou cartões, com controles de navegação.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['slider', 'galeria', 'navegação'],
    icon: Puzzle,
    preview: <CarouselComponent />,
    code: `
<div class="carousel-container-preview">
    <div class="carousel-track-preview">
        <div class="carousel-item-preview">Item 1</div>
        <div class="carousel-item-preview">Item 2</div>
        <div class="carousel-item-preview">Item 3</div>
    </div>
    <button class="carousel-prev-preview">❮</button>
    <button class="carousel-next-preview">❯</button>
</div>

<style>
    .carousel-container-preview { position: relative; width: 100%; max-width: 600px; overflow: hidden; }
    .carousel-track-preview { display: flex; transition: transform 0.5s ease-in-out; }
    .carousel-item-preview { min-width: 100%; /* ... estilize seus itens aqui ... */ }
    .carousel-prev-preview, .carousel-next-preview { position: absolute; top: 50%; z-index: 10; /* ... */ }
</style>

<script>
    const container = document.querySelector('.carousel-container-preview');
    const track = container.querySelector('.carousel-track-preview');
    const items = Array.from(track.children);
    const nextButton = container.querySelector('.carousel-next-preview');
    const prevButton = container.querySelector('.carousel-prev-preview');
    const itemWidth = items[0].getBoundingClientRect().width;
    let currentIndex = 0;

    const moveToSlide = (targetIndex) => {
        track.style.transform = 'translateX(-' + itemWidth * targetIndex + 'px)';
        currentIndex = targetIndex;
    }

    nextButton.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % items.length;
        moveToSlide(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        moveToSlide(prevIndex);
    });
</script>
    `,
    implementationNotes: 'Este é um carrossel básico. O JavaScript manipula a propriedade `transform` do contêiner dos itens para movê-los. A largura de cada item é calculada dinamicamente.',
    variations: 'Pode ser aprimorado com indicadores de pontos, autoplay, rolagem infinita, suporte a gestos de toque (swipe) e número variável de slides visíveis.',
  },
  {
    id: 'image-comparison-slider',
    name: 'Slider de Comparação de Imagens',
    description: 'Um controle deslizante para comparar duas imagens lado a lado, ideal para mostrar o antes e o depois.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['imagem', 'ui', 'comparação'],
    icon: Puzzle,
    preview: <ImageComparisonSlider />,
    code: `
<div class="comparison-slider-preview">
  <!-- Imagem de fundo (Antes) -->
  <img src="https://picsum.photos/seed/comp1/400/250" alt="Antes">
  
  <!-- Wrapper da imagem de sobreposição (Depois) -->
  <div class="image-wrapper-preview">
    <img src="https://picsum.photos/seed/comp2/400/250" alt="Depois">
  </div>
  
  <!-- Alça de arraste -->
  <div class="handle-preview"><div></div></div>
</div>

<style>
  .comparison-slider-preview {
    position: relative;
    width: 100%;
    max-width: 400px;
    height: 250px;
    overflow: hidden;
    cursor: ew-resize; /* Cursor de redimensionamento horizontal */
  }
  .comparison-slider-preview img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .comparison-slider-preview .image-wrapper-preview {
    position: absolute;
    width: 50%; /* Posição inicial */
    height: 100%;
    overflow: hidden;
  }
  .comparison-slider-preview .handle-preview {
    position: absolute;
    top: 0;
    left: 50%; /* Posição inicial */
    width: 4px;
    height: 100%;
    background: white;
    cursor: ew-resize;
    transform: translateX(-2px); /* Centraliza a alça */
  }
</style>

<script>
  const slider = document.querySelector('.comparison-slider-preview');
  const handle = slider.querySelector('.handle-preview');
  const imageWrapper = slider.querySelector('.image-wrapper-preview');
  let isDragging = false;

  slider.addEventListener('mousedown', () => { isDragging = true; });
  slider.addEventListener('touchstart', () => { isDragging = true; });

  document.addEventListener('mouseup', () => { isDragging = false; });
  document.addEventListener('touchend', () => { isDragging = false; });

  slider.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    moveSlider(e.clientX);
  });
  slider.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    moveSlider(e.touches[0].clientX);
  });

  function moveSlider(clientX) {
    const rect = slider.getBoundingClientRect();
    let x = clientX - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    handle.style.left = x + 'px';
    imageWrapper.style.width = x + 'px';
  }
</script>
    `,
    implementationNotes: 'O componente consiste em duas imagens sobrepostas. O JavaScript rastreia a posição do mouse (ou toque) para ajustar a largura do contêiner da imagem superior e a posição da alça, revelando a imagem de baixo.',
    variations: 'O slider pode ser configurado para funcionar verticalmente. Os estilos da alça e da linha podem ser personalizados para combinar com o design do seu site.',
  },
  {
    id: 'autocomplete-search',
    name: 'Busca com Autocomplete',
    description: 'Um campo de entrada que sugere resultados em tempo real conforme o usuário digita, melhorando a experiência de busca.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['busca', 'input', 'form', 'ui'],
    icon: Puzzle,
    preview: <AutocompleteComponent />,
    code: `
<div class="autocomplete-container-preview">
  <input type="text" class="autocomplete-input-preview" placeholder="Digite uma tecnologia..." />
  <div class="autocomplete-list-preview"></div>
</div>

<style>
  .autocomplete-container-preview {
    position: relative;
    width: 250px;
  }
  .autocomplete-input-preview {
    width: 100%;
    padding: 8px;
    border: 1px solid #ccc;
  }
  .autocomplete-list-preview {
    position: absolute;
    top: 100%; left: 0; right: 0;
    background: white; border: 1px solid #ccc;
    display: none;
  }
  .autocomplete-list-preview div {
    padding: 8px; cursor: pointer;
  }
  .autocomplete-list-preview div:hover {
    background-color: #f1f1f1;
  }
</style>

<script>
  const container = document.querySelector('.autocomplete-container-preview');
  const input = container.querySelector('.autocomplete-input-preview');
  const list = container.querySelector('.autocomplete-list-preview');
  const items = ['React', 'Angular', 'Vue', 'Svelte', 'JavaScript', 'TypeScript'];

  input.addEventListener('input', () => {
    const filter = input.value.toLowerCase();
    list.innerHTML = '';
    if (!filter) { list.style.display = 'none'; return; }
    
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
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      list.style.display = 'none';
    }
  });
</script>
    `,
    implementationNotes: 'A lista de `items` é pré-definida no script, mas em uma aplicação real, ela provavelmente viria de uma API. O script filtra essa lista com base na entrada do usuário e popula dinamicamente a lista de sugestões.',
    variations: 'Pode ser aprimorado com cache de resultados, debounce na entrada do usuário para evitar chamadas de API excessivas e suporte à navegação por teclado na lista de sugestões.',
  },
  {
    id: 'sortable-list',
    name: 'Lista Ordenável (Drag and Drop)',
    description: 'Uma lista de itens que permite ao usuário reordená-los arrastando e soltando. Utiliza a API nativa de Drag and Drop do HTML5.',
    category: 'component',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    tags: ['lista', 'interação', 'arrastar-soltar', 'ui'],
    icon: Puzzle,
    preview: <SortableListComponent />,
    code: `
<ul class="sortable-list-preview">
  <li draggable="true">Item 1</li>
  <li draggable="true">Item 2</li>
  <li draggable="true">Item 3</li>
  <li draggable="true">Item 4</li>
</ul>

<style>
  .sortable-list-preview {
    list-style-type: none; padding: 0;
    width: 200px; border: 1px solid #ccc;
  }
  .sortable-list-preview li {
    padding: 10px; background-color: #f9f9f9;
    border-bottom: 1px solid #ddd; cursor: move;
  }
  .sortable-list-preview li:last-child { border-bottom: none; }
  .sortable-list-preview li.dragging-preview { opacity: 0.5; }
</style>

<script>
  const list = document.querySelector('.sortable-list-preview');
  let draggingElement = null;

  list.querySelectorAll('li').forEach(item => {
    item.addEventListener('dragstart', (e) => {
      draggingElement = item;
      setTimeout(() => item.classList.add('dragging-preview'), 0);
    });
    item.addEventListener('dragend', () => {
      item.classList.remove('dragging-preview');
    });
  });

  list.addEventListener('dragover', (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(list, e.clientY);
    if (afterElement == null) {
      list.appendChild(draggingElement);
    } else {
      list.insertBefore(draggingElement, afterElement);
    }
  });

  function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('li:not(.dragging-preview)')];
    
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }
</script>
    `,
    implementationNotes: 'Cada item da lista precisa do atributo `draggable="true"`. A lógica principal envolve os eventos `dragstart`, `dragover` e `dragend`. A função `getDragAfterElement` calcula a posição correta para inserir o item que está sendo arrastado.',
    variations: 'A aparência do item "fantasma" (`.dragging-preview`) pode ser personalizada. Pode ser adaptado para funcionar com `touch events` para suporte a dispositivos móveis. A lógica pode ser estendida para suportar o arrasto entre múltiplas listas.',
  },
  {
    id: 'gradient-border-button',
    name: 'Botão com Borda Gradiente',
    description: 'Um botão que revela uma borda com gradiente, usando pseudo-elementos para um efeito moderno.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'gradiente', 'hover', 'animação'],
    icon: Puzzle,
    preview: <GradientBorderButton />,
    code: `
<button class="gradient-border-btn-preview">Borda Gradiente</button>
<style>
    .gradient-border-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: white;
        background: #111;
        border: none;
        cursor: pointer;
        border-radius: 50px;
        position: relative;
        z-index: 1;
        opacity: 1;
    }
    .gradient-border-btn-preview:before {
        content: "";
        border-radius: inherit;
        background: linear-gradient(to right, red, green);
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: -2;
        width: calc(100% + 4px);
        height: calc(100% + 4px);
        transition: 0.5s;
    }
    .gradient-border-btn-preview:after {
        content: "";
        border-radius: inherit;
        background: #000;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: -1;
        width: 100%;
        height: 100%;
        transition: 0.5s;
    }
</style>
    `,
    implementationNotes: 'Este efeito usa dois pseudo-elementos: um `:before` para a borda gradiente e um `:after` para o fundo do botão, que fica acima da borda mas abaixo do texto.',
    variations: 'As cores do gradiente, a espessura da borda (ajustando a largura/altura do `:before`) e o arredondamento podem ser facilmente personalizados.',
  },
  {
    id: 'animated-neon-border-button',
    name: 'Botão Borda Neon Animada',
    description: 'Um botão com uma borda neon animada que se move continuamente, criando um efeito futurista.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'gradiente', 'animação', 'neon'],
    icon: Puzzle,
    preview: <AnimatedNeonBorderButton />,
    code: `
<button class="animated-neon-border-btn-preview">Borda Neon Animada</button>
<style>
    .animated-neon-border-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 100px;
        position: relative;
        z-index: 1;
        opacity: 1;
        transition: 0.5s;
    }
    .animated-neon-border-btn-preview:before {
        content: "";
        border-radius: inherit;
        background: linear-gradient(20deg, #5CFFFC, transparent, #00FFAE, #5CFFFC, transparent, #00FFAE);
        background-size: 1800%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: -2;
        width: calc(100% + 5px);
        height: calc(100% + 5px);
        transition: 0.5s;
        animation: AnimationName 5s linear infinite;
    }
    .animated-neon-border-btn-preview:after {
        content: "";
        border-radius: inherit;
        background: linear-gradient(to bottom, #2B2B2B, #141414);
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%,-50%);
        z-index: -1;
        width: 100%;
        height: 100%;
        transition: 0.5s;
    }
    @keyframes AnimationName {
        0% { background-position: 0%; }
        50% { background-position: 50%; }
        100% { background-position: 100%; }
    }
</style>
    `,
    implementationNotes: 'A animação da borda é criada animando a `background-position` de um gradiente muito grande no pseudo-elemento `:before`.',
    variations: 'As cores, a velocidade da animação e o tamanho do gradiente de fundo podem ser ajustados para criar diferentes padrões e velocidades.',
  },
  {
    id: 'animated-gradient-button',
    name: 'Botão Gradiente Animado',
    description: 'Um botão cujo fundo gradiente se move horizontalmente, criando um efeito visual sutil e elegante.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'gradiente', 'animação'],
    icon: Puzzle,
    preview: <AnimatedGradientButton />,
    code: `
<button class="animated-gradient-btn-preview">Gradiente Animado</button>
<style>
    .animated-gradient-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 8px;
        animation: 3.4s cubic-bezier(0.2, 0.5, 0.9, 0.6) 2s infinite normal none running botaoanimado;
        background-image: linear-gradient(45deg, #f22982, #71143E, #f22982, #71143E);
        background-size: 400% 200%;
        transition: all .8s;
    }
    @keyframes botaoanimado {
        0% { background-position: 0 0; }
        100% { background-position: 100% 0; }
    }
</style>
    `,
    implementationNotes: 'Similar a outros botões com gradiente animado, este anima a `background-position` para mover as cores do gradiente.',
    variations: 'A `animation-timing-function` (cubic-bezier) pode ser alterada para diferentes comportamentos de aceleração. As cores do gradiente e a duração da animação são personalizáveis.',
  },
  {
    id: 'galaxy-animated-button',
    name: 'Botão Galáxia Animado',
    description: 'Um botão com um fundo de gradiente complexo e animado, lembrando uma nebulosa ou galáxia.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'gradiente', 'animação', 'espaço'],
    icon: Puzzle,
    preview: <GalaxyAnimatedButton />,
    code: `
<button class="galaxy-animated-btn-preview">Galáxia Animada</button>
<style>
    .galaxy-animated-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 8px;
        background: linear-gradient(270deg, #00f2ff, #004596, #00f2ff, #004596, #006d96, #00bfd4, #003350, #0081ff);
        background-size: 1600% 1600%;
        animation: AnimationName 5s ease infinite;
    }
    @keyframes AnimationName {
        0% { background-position: 0% 51%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 51%; }
    }
</style>
    `,
    implementationNotes: 'O efeito é alcançado usando um `linear-gradient` muito grande e animando sua `background-position`. A grande quantidade de cores e o tamanho do fundo criam o efeito complexo.',
    variations: 'A paleta de cores pode ser alterada para simular diferentes fenômenos cósmicos. A velocidade e a função de temporização (`ease`) da animação podem ser ajustadas.',
  },
  {
    id: 'retro-3d-button',
    name: 'Botão 3D Retrô',
    description: 'Um botão com um efeito de sombra 3D e brilho interno, dando uma aparência de botão físico e retrô.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', '3d', 'sombra', 'retrô'],
    icon: Puzzle,
    preview: <Retro3DButton />,
    code: `
<button class="retro-3d-btn-preview">3D Retrô</button>
<style>
    .retro-3d-btn-preview {
        padding: 1.5em;
        font-size: 1rem;
        color: white;
        cursor: pointer;
        border: none;
        box-shadow: 0px 5px 0px 0px #781240, 0px 20px 20px -10px rgba(0, 0, 0, 0.7), inset 0px 0px 20px 0px #F870AC;
        background: linear-gradient(to bottom, #f22982, #B61D61);
        border-radius: 7% 7% 7% 10% / 100% 100% 100% 100%;
    }
</style>
    `,
    implementationNotes: 'Este efeito é puramente CSS e usa múltiplas `box-shadow` para criar a ilusão de profundidade e brilho. A propriedade `border-radius` é usada de forma criativa para uma forma irregular.',
    variations: 'As cores do gradiente, das sombras e o `border-radius` podem ser alterados para criar diferentes estilos de botões 3D.',
  },
  {
    id: 'neumorphic-button',
    name: 'Botão Neumórfico Suave',
    description: 'Um botão com um design sutil de Neumorfismo, usando sombras claras e escuras para criar uma aparência de "plástico extrudado".',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'sombra', 'neumorfismo', 'ui'],
    icon: Puzzle,
    preview: <NeumorphicButton />,
    code: `
<button class="neumorphic-btn-preview">Neumórfico</button>
<style>
    .neumorphic-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: #7e97b8;
        background-color: #e0e8ef;
        border-style: solid;
        border-width: 2px;
        border-color: rgba(255, 255, 255, 0.333);
        border-radius: 40px;
        transform: translate(0px, 0px) rotate(0deg);
        transition: 0.2s;
        box-shadow: -4px -2px 16px 0px #ffffff, 4px 2px 16px 0px rgb(95 157 231 / 48%);
    }
    .neumorphic-btn-preview:hover {
        color: #516d91;
        background-color: #E5EDF5;
        box-shadow: -2px -1px 8px 0px #ffffff, 2px 1px 8px 0px rgb(95 157 231 / 48%);
    }
    .neumorphic-btn-preview:active {
        box-shadow: none;
    }
</style>
    `,
    implementationNotes: 'A chave para o Neumorfismo são as duas `box-shadow`: uma clara vindo de uma direção (ex: topo-esquerda) e uma escura vindo da direção oposta (ex: baixo-direita).',
    variations: 'O estado `:active` remove a sombra para simular o botão sendo pressionado. As cores e a intensidade das sombras podem ser ajustadas para diferentes superfícies.',
  },
  {
    id: 'light-pulse-button',
    name: 'Botão Pulso de Luz',
    description: 'Um botão que emite um pulso de luz animado a partir do seu centro, criando um efeito de notificação sutil.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'animação', 'luz', 'pulso'],
    icon: Puzzle,
    preview: <LightPulseButton />,
    code: `
<button class="light-pulse-btn-preview">Pulso de Luz</button>
<style>
    .light-pulse-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: white;
        background: #61CE70;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        animation: luzes 2s linear infinite;
    }
    @keyframes luzes {
        0% { box-shadow: 0 0 10px -20px #61CE70; }
        90% { box-shadow: 0 0 0 20px transparent; }
        100% { box-shadow: 0 0 0 0 transparent; }
    }
</style>
    `,
    implementationNotes: 'Este efeito usa uma animação de `box-shadow` que expande a sombra e a torna transparente, similar ao botão pulsante, mas com um timing diferente para parecer um pulso de luz.',
    variations: 'A cor, duração e timing da animação podem ser ajustados. Este efeito é ótimo para indicar uma ação nova ou importante.',
  },
  {
    id: 'orange-gradient-button',
    name: 'Botão Gradiente Laranja',
    description: 'Um botão com um gradiente suave e animado em tons de laranja, perfeito para chamadas de ação vibrantes.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'gradiente', 'animação', 'cta'],
    icon: Puzzle,
    preview: <OrangeGradientButton />,
    code: `
<button class="orange-gradient-btn-preview">Gradiente Laranja</button>
<style>
    .orange-gradient-btn-preview {
        padding: 12px 24px;
        font-size: 1rem;
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 100px;
        background: linear-gradient(270deg, #ff6700, #f99551, #ca4000);
        background-size: 600% 600%;
        animation: AnimationName 15s ease infinite;
    }
     @keyframes AnimationName {
        0%{background-position:0% 50%}
        50%{background-position:100% 50%}
        100%{background-position:0% 50%}
    }
</style>
    `,
    implementationNotes: 'Este é outro exemplo de animação de `background-position` em um gradiente grande, criando um movimento de cores lento e sutil.',
    variations: 'A longa duração da animação (15s) torna o efeito bem suave. Isso pode ser acelerado ou desacelerado. A paleta de cores pode ser trocada para qualquer gradiente desejado.',
  },
  {
    id: 'purple-shadow-button',
    name: 'Botão Roxo com Sombra',
    description: 'Um botão roxo elegante com uma sombra profunda que se retrai no hover para criar um efeito de elevação.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'sombra', 'hover', 'ui'],
    icon: Puzzle,
    preview: <PurpleShadowButton />,
    code: `
<button class="purple-shadow-btn-preview">Sombra Roxa</button>
<style>
    .purple-shadow-btn-preview {
        padding: 1em 1.5em;
        font-size: 1rem;
        color: white;
        border-radius: 50px;
        background-image: linear-gradient(135deg, #5738C0 0%, #8458DA 100%);
        box-shadow: 0 20px 30px -6px #6148B3;
        outline: none;
        cursor: pointer;
        border: none;
        transition: 0.5s;
    }
    .purple-shadow-btn-preview:hover {
        transform: translateY(-8px);
        box-shadow: none;
    }
    .purple-shadow-btn-preview:active {
        opacity: 0.5;
    }
</style>
    `,
    implementationNotes: 'O efeito principal é a transição da `box-shadow` e da `transform` no hover. A sombra é removida e o botão se move para cima, criando uma sensação de flutuação.',
    variations: 'As cores, a distância da sombra, a quantidade de translação no hover e a duração da transição podem ser personalizadas.',
  },
  {
    id: 'masked-gradient-button',
    name: 'Botão com Gradiente Mascarado',
    description: 'Um botão que revela um preenchimento gradiente no hover usando uma animação de máscara CSS.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'hover', 'animação', 'máscara'],
    icon: Puzzle,
    preview: <MaskedGradientButton />,
    code: `
<button class="masked-gradient-btn-preview">
  <span class="text-content">Passe o Mouse</span>
</button>
<style>
  .masked-gradient-btn-preview {
    position: relative;
    padding: 12px 24px;
    font-size: 1rem;
    border: 1px solid #ccc;
    background: transparent;
    cursor: pointer;
    overflow: hidden;
  }
  .masked-gradient-btn-preview .text-content {
    position: relative;
    z-index: 2;
    background: linear-gradient(90deg, #09baba -20%, #0a9600 120%);
    -webkit-background-clip: text;
    background-clip: text;
    color: white;
    transition: color 0.5s 0.5s;
  }
  .masked-gradient-btn-preview:hover .text-content {
    color: transparent;
    transition: color 0.5s 0s;
  }
  .masked-gradient-btn-preview::before {
    pointer-events: none; content: ""; position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(90deg, #09baba -20%, #0a9600 120%);
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='23' height='1'%3E%3Crect width='1' height='1' fill='white'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='23' height='1'%3E%3Crect width='1' height='1' fill='white'/%3E%3C/svg%3E");
    -webkit-mask-size: 2300% 100%;
    mask-size: 2300% 100%;
    border-radius: 4px; z-index: 1;
    animation: mask-out-preview 0.7s steps(22) forwards;
  }
  .masked-gradient-btn-preview:hover::before {
    animation: mask-in-preview 0.7s steps(22) forwards;
  }
  .masked-gradient-btn-preview::after {
    pointer-events: none; content: ""; position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: #fff; border-radius: 6px; z-index: 0;
  }
  @keyframes mask-in-preview { from { mask-position: 100% 0; } to { mask-position: 0 0; } }
  @keyframes mask-out-preview { from { mask-position: 0 0; } to { mask-position: 100% 0; } }
</style>
`,
    implementationNotes: 'Usa a propriedade `mask` do CSS com uma `steps()` animation para criar o efeito de preenchimento. O texto alterna entre ter o gradiente como cor e ser transparente para revelar o gradiente do pseudo-elemento.',
    variations: 'As cores do gradiente, a velocidade da animação e o número de `steps` podem ser ajustados para diferentes visuais.',
  },
  {
    id: 'glitch-button',
    name: 'Botão com Efeito Glitch',
    description: 'Um botão que exibe um efeito de "glitch" no hover, distorcendo o texto e as bordas.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'hover', 'animação', 'glitch'],
    icon: Puzzle,
    preview: <GlitchButton />,
    code: `
<button class="glitch-btn-preview">GLITCH</button>
<style>
  .glitch-btn-preview {
    padding: 10px 50px; font-size: 20px;
    border: 1px solid transparent; border-radius: 5px;
    color: white; background-color: #1a1a1a;
    position: relative; cursor: pointer;
  }
  .glitch-btn-preview::after {
    --move1: inset(50% 50% 50% 50%); --move2: inset(31% 0 40% 0);
    --move3: inset(39% 0 15% 0); --move4: inset(45% 0 40% 0);
    --move5: inset(45% 0 6% 0); --move6: inset(14% 0 61% 0);
    clip-path: var(--move1); content: 'GLITCH';
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    display: block; padding: 10px 50px; border-radius: 5px;
  }
  .glitch-btn-preview:hover::after {
    animation: glitch-anim-preview 1s;
    text-shadow: -3px -3px 0px #1df2f0, 3px 3px 0px #E94BE8;
    animation-timing-function: steps(2, end);
  }
  .glitch-btn-preview:hover {
    text-shadow: -1px -1px 0px #1df2f0, 1px 1px 0px #E94BE8;
  }
  @keyframes glitch-anim-preview {
    0% { clip-path: var(--move1); transform: translate(0px,-10px); }
    10% { clip-path: var(--move2); transform: translate(-10px,10px); }
    20% { clip-path: var(--move3); transform: translate(10px,0px); }
    30% { clip-path: var(--move4); transform: translate(-10px,10px); }
    40% { clip-path: var(--move5); transform: translate(10px,-10px); }
    50% { clip-path: var(--move6); transform: translate(-10px,10px); }
    60% { clip-path: var(--move1); transform: translate(10px,-10px); }
    70% { clip-path: var(--move3); transform: translate(-10px,10px); }
    80% { clip-path: var(--move2); transform: translate(10px,-10px); }
    90% { clip-path: var(--move4); transform: translate(-10px,10px); }
    100% { clip-path: var(--move1); transform: translate(0); }
  }
</style>
`,
    implementationNotes: 'O efeito é criado no pseudo-elemento `::after`, que tem o mesmo conteúdo do botão. A animação `glitch-anim-preview` altera rapidamente o `clip-path` e a `transform`, criando a ilusão de um glitch.',
    variations: 'As cores do `text-shadow` e os valores de `clip-path` podem ser alterados para customizar o efeito de glitch.',
  },
  {
    id: 'glowing-shadow-button',
    name: 'Botão com Sombra Brilhante',
    description: 'Um botão que, ao passar o mouse, ganha uma sombra grande e brilhante, criando um efeito de elevação e destaque.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'hover', 'sombra', 'brilho'],
    icon: Puzzle,
    preview: <GlowingShadowButton />,
    code: `
<button class="glowing-shadow-btn-preview">Brilho</button>
<style>
    .glowing-shadow-btn-preview {
        padding: 12px 24px; color: #00ff88;
        background-color: #1a1a1a; border: 1px solid #00ff88;
        transition: all 0.4s ease-in-out; border-radius: 100px;
        font-size: 1rem; cursor: pointer;
    }
    .glowing-shadow-btn-preview:hover {
        box-shadow: 0px 0px 150px 0px #00ff88;
        transform: translateY(-10px);
    }
</style>
    `,
    implementationNotes: 'Uma transição suave na propriedade `box-shadow` e `transform` no estado `:hover` cria o efeito de brilho e elevação.',
    variations: 'A cor e o tamanho do brilho (`box-shadow`), bem como a distância da elevação (`translateY`), são facilmente customizáveis.',
  },
  {
    id: 'jello-button',
    name: 'Botão com Animação Jello',
    description: 'Um botão que executa uma animação elástica, parecida com gelatina ("jello"), ao passar o mouse.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'hover', 'animação', 'interativo'],
    icon: Puzzle,
    preview: <JelloButton />,
    code: `
<button class="jello-btn-preview">Jello</button>
<style>
    .jello-btn-preview {
        position: relative; padding: 12px 30px;
        border-radius: 100px; border: none;
        background-color: #9a00ff; color: white;
        box-shadow: 0px 10px 10px #f2deff inset, 0px 5px 10px #280042, 0px -10px 10px #700db0 inset;
        cursor: pointer;
    }
    .jello-btn-preview::before {
        width: 70%; height: 2px; position: absolute;
        background-color: #d28cff; content: "";
        filter: blur(1px); top: 7px; border-radius: 50%;
    }
    .jello-btn-preview::after {
        width: 70%; height: 2px; position: absolute;
        background-color: #d28cff; content: "";
        filter: blur(1px); bottom: 7px; border-radius: 50%;
    }
    .jello-btn-preview:hover {
        animation: jello-horizontal-preview 0.9s both;
    }
    @keyframes jello-horizontal-preview {
        0% { transform: scale3d(1, 1, 1); }
        30% { transform: scale3d(1.25, 0.75, 1); }
        40% { transform: scale3d(0.75, 1.25, 1); }
        50% { transform: scale3d(1.15, 0.85, 1); }
        65% { transform: scale3d(0.95, 1.05, 1); }
        75% { transform: scale3d(1.05, 0.95, 1); }
        100% { transform: scale3d(1, 1, 1); }
    }
</style>
    `,
    implementationNotes: 'A animação `jello-horizontal-preview` utiliza `scale3d` para criar o efeito elástico. As sombras e pseudo-elementos contribuem para a aparência 3D do botão.',
    variations: 'A duração e os passos da animação `keyframes` podem ser ajustados para um efeito mais rápido ou mais lento.',
  },
  {
    id: 'golden-border-button',
    name: 'Botão com Borda Dourada',
    description: 'Um botão com uma borda de gradiente dourado animado e um fundo escuro.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['botão', 'hover', 'animação', 'gradiente'],
    icon: Puzzle,
    preview: <GoldenBorderButton />,
    code: `
<button class="golden-border-btn-preview">
  <span class="text-content">Dourado</span>
</button>
<style>
    .golden-border-btn-preview {
        padding: 12px 24px; color: white; font-size: 1rem;
        border: none; border-radius: 10px;
        background: linear-gradient(to right,#77530a,#ffd277,#77530a,#77530a,#ffd277,#77530a);
        background-size: 250%; background-position: left;
        position: relative; transition: 1s;
        overflow: hidden; cursor: pointer;
    }
    .golden-border-btn-preview .text-content {
      position: relative; z-index: 2;
    }
    .golden-border-btn-preview::before {
        position: absolute; content: "";
        width: 97%; height: 90%;
        border-radius: 8px; transition: 1s;
        background: radial-gradient(#363000 20%,#171400);
        background-size: 200%; pointer-events: none;
        top: 50%; left: 50%;
        transform: translate(-50%, -50%);
    }
    .golden-border-btn-preview:hover {
        background-position: right;
    }
    .golden-border-btn-preview:hover::before {
        background-position: right;
    }
</style>
    `,
    implementationNotes: 'Este efeito usa um pseudo-elemento `::before` para o fundo e o próprio botão para a borda gradiente. No hover, a `background-position` de ambos é animada para criar movimento.',
    variations: 'As cores do gradiente podem ser alteradas para simular outros metais, como prata ou bronze.',
  },
  {
    id: 'magnetic-button',
    name: 'Botão Magnético',
    description: 'Um botão que "puxa" o cursor para o seu centro e se move em resposta ao movimento do mouse sobre ele, criando um efeito magnético.',
    category: 'component',
    technologies: ['JavaScript', 'CSS'],
    tags: ['botão', 'hover', 'animação', 'interativo', 'cursor'],
    icon: Puzzle,
    preview: <MagneticButton />,
    code: `
<div class="magnetic-btn-preview">
  <button class="magnetic-inner-btn-preview">
    <span class="magnetic-text-preview">Contato</span>
  </button>
</div>

<style>
  .magnetic-btn-preview {
    border-radius: 50%; width: 150px; height: 150px;
    transition: transform 0.4s; position: relative;
  }
  .magnetic-inner-btn-preview {
    padding: 20px; outline: 3px #000 solid; border-radius: 50%;
    width: 150px; height: 150px; transition: 0.4s;
    background: #2DFFD2 !important; cursor: pointer;
    position: relative; overflow: hidden;
  }
  .magnetic-btn-preview::before {
    position: absolute; width: 100%; height: 100%;
    content: ""; background: #000; top:50%; left: 50%;
    transform: translate(-50%,-50%) scale(0);
    border-radius: 50% !important; z-index: 50;
    transition: 0.4s; pointer-events: none;
  }
  .magnetic-btn-preview:hover::before {
    transform: translate(-50%,-50%) scale(1.05);
  }
  .magnetic-text-preview {
    position: absolute; top:50%; left: 50%;
    transform: translate(-50%,-50%);
    transition: color 1s; z-index: 60;
    color: #000; font-weight: bold;
  }
  .magnetic-btn-preview:hover .magnetic-text-preview {
    color: #2DFFD2 !important;
  }
</style>

<script>
  document.querySelectorAll('.magnetic-btn-preview').forEach(function (magnetico) {
    magnetico.addEventListener('mousemove', function (e) {
        const rect = magnetico.getBoundingClientRect();
        const offsetX = (e.clientX - rect.left) - rect.width / 2;
        const offsetY = (e.clientY - rect.top) - rect.height / 2;
        magnetico.style.transform = \`translate(\${offsetX * 0.6}px, \${offsetY * 1}px)\`;
    });
    magnetico.addEventListener('mouseleave', function () {
        this.style.transform = 'translate(0, 0)';
    });
  });
</script>
`,
    implementationNotes: 'O JavaScript rastreia a posição do mouse em relação ao centro do botão e aplica uma `transform` para mover o botão na direção do cursor. No mouseleave, ele retorna à posição original.',
    variations: 'Os multiplicadores na função `translate` (0.6 e 1) podem ser ajustados para controlar a "força" do magnetismo em cada eixo.',
  },
  {
    id: 'infinite-carousel',
    name: 'Carrossel de Rolagem Infinita',
    description: 'Um carrossel de logos ou imagens que rola continuamente em um loop infinito, ideal para exibir parceiros ou tecnologias.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['carrossel', 'animação', 'logos', 'scroll'],
    icon: Puzzle,
    preview: <InfiniteCarouselPreview />,
    code: `
<div class="infinite-carousel-preview">
  <div class="carousel-track-infinite-preview">
    <!-- Duplicar os slides para o efeito de loop -->
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo1/200/100" alt="Logo 1" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo2/200/100" alt="Logo 2" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo3/200/100" alt="Logo 3" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo4/200/100" alt="Logo 4" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo5/200/100" alt="Logo 5" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo6/200/100" alt="Logo 6" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo7/200/100" alt="Logo 7" /></div>
    <!-- Repetir os slides -->
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo1/200/100" alt="Logo 1" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo2/200/100" alt="Logo 2" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo3/200/100" alt="Logo 3" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo4/200/100" alt="Logo 4" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo5/200/100" alt="Logo 5" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo6/200/100" alt="Logo 6" /></div>
    <div class="carousel-slide-infinite-preview"><img src="https://picsum.photos/seed/logo7/200/100" alt="Logo 7" /></div>
  </div>
</div>
<style>
  .infinite-carousel-preview {
    overflow: hidden;
    position: relative;
    width: 100%;
  }
  .infinite-carousel-preview:before,
  .infinite-carousel-preview:after {
    content: "";
    position: absolute;
    width: 100px;
    height: 100%;
    z-index: 2;
    background: linear-gradient(to right, hsl(var(--card)), transparent);
    pointer-events: none;
  }
  .infinite-carousel-preview:before { left: 0; top: 0; }
  .infinite-carousel-preview:after { right: 0; top: 0; transform: rotateZ(180deg); }
  .carousel-track-infinite-preview {
    display: flex;
    width: calc(200px * 14); /* slide_width * slide_count * 2 */
    animation: scroll-infinite-preview 40s linear infinite;
  }
  .carousel-slide-infinite-preview { width: 200px; flex-shrink: 0; padding: 10px; }
  .carousel-slide-infinite-preview img { width: 100%; border-radius: 8px; object-fit: contain; }
  @keyframes scroll-infinite-preview {
    0% { transform: translateX(0); }
    100% { transform: translateX(calc(-200px * 7)); } /* -slide_width * (slide_count) */
  }
</style>
`,
    implementationNotes: 'O truque aqui é duplicar o conjunto de slides. A animação CSS move o contêiner de slides para a esquerda pela largura exata do conjunto original de slides e, em seguida, volta ao início, criando um loop perfeito.',
    variations: 'A velocidade da animação (`40s`) e a direção podem ser ajustadas. Um efeito de pausa no hover pode ser adicionado com `animation-play-state: paused`.',
  },
  {
    id: 'coverflow-carousel',
    name: 'Carrossel Cover Flow',
    description: 'Um carrossel com efeito 3D que imita o estilo "Cover Flow", com um item central destacado e itens laterais em perspectiva.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['carrossel', 'animação', '3d', 'galeria'],
    icon: Puzzle,
    preview: <CoverFlowCarouselPreview />,
    code: `
<div class="coverflow-carousel-preview">
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover1/300/400" alt="Capa 1" /></div>
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover2/300/400" alt="Capa 2" /></div>
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover3/300/400" alt="Capa 3" /></div>
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover4/300/400" alt="Capa 4" /></div>
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover5/300/400" alt="Capa 5" /></div>
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover6/300/400" alt="Capa 6" /></div>
  <div class="coverflow-slide-preview"><img src="https://picsum.photos/seed/cover7/300/400" alt="Capa 7" /></div>
</div>
<style>
  .coverflow-carousel-preview {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 300px;
    perspective: 1200px; /* Ativa o espaço 3D */
  }
  .coverflow-slide-preview {
    width: 180px;
    height: 240px;
    transition: all 0.5s ease;
    position: absolute;
  }
  .coverflow-slide-preview img {
    width: 100%; height: 100%; object-fit: cover; border-radius: 8px;
  }
  /* Estilos para o estado inicial (sem hover) */
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(1) { transform: translateX(-150%) rotateY(-45deg) scale(0.8); opacity: 0.5; filter: blur(3px); }
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(2) { transform: translateX(-100%) rotateY(-45deg) scale(0.9); opacity: 0.7; filter: blur(2px); }
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(3) { transform: translateX(-50%) rotateY(-45deg); opacity: 0.9; filter: blur(1px); }
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(4) { transform: translateX(0) scale(1.1); z-index: 10; }
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(5) { transform: translateX(50%) rotateY(45deg); opacity: 0.9; filter: blur(1px); }
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(6) { transform: translateX(100%) rotateY(45deg) scale(0.9); opacity: 0.7; filter: blur(2px); }
  .coverflow-carousel-preview .coverflow-slide-preview:nth-child(7) { transform: translateX(150%) rotateY(45deg) scale(0.8); opacity: 0.5; filter: blur(3px); }
  
  /* Animação no hover do contêiner */
   .coverflow-carousel-preview:hover .coverflow-slide-preview:not(:hover) {
    transform: scale(0.9);
    opacity: 0.3;
    filter: blur(3px);
  }
  .coverflow-carousel-preview:hover .coverflow-slide-preview:hover {
    transform: scale(1.2);
    opacity: 1;
    filter: blur(0);
    z-index: 11;
  }
</style>
`,
    implementationNotes: 'Este efeito é puramente CSS e usa `perspective` no contêiner para criar o ambiente 3D. Cada slide é posicionado e transformado individualmente com `transform: translateX() rotateY() scale()`. O hover no contêiner principal simplifica o efeito, mas uma implementação completa exigiria JavaScript para navegar pelos slides.',
    variations: 'Para um carrossel funcional, seria necessário JavaScript para adicionar classes aos slides (ex: .prev, .active, .next) e navegar entre eles com botões ou arrasto.',
  },
  {
    id: 'stylized-scrollbar',
    name: 'Barra de Rolagem Estilizada',
    description: 'Um snippet CSS para personalizar a aparência da barra de rolagem em navegadores baseados em WebKit (Chrome, Safari, Edge).',
    category: 'component',
    technologies: ['CSS'],
    tags: ['scroll', 'ui', 'estilo', 'navegador'],
    icon: Puzzle,
    preview: <StylizedScrollbar />,
    code: `
<div class="stylized-scrollbar-preview">
  ... conteúdo rolável ...
</div>
<style>
  .stylized-scrollbar-preview {
    height: 150px;
    overflow-y: auto;
  }
  /* Para navegadores baseados em WebKit */
  .stylized-scrollbar-preview::-webkit-scrollbar {
    width: 8px; /* Largura da barra */
    height: 8px; /* Altura da barra (para rolagem horizontal) */
    background-color: #202020;
    border-radius: 50px;
  }
  .stylized-scrollbar-preview::-webkit-scrollbar-thumb {
    background: linear-gradient(to right, transparent 40%, #00FFF7);
    border-radius: 50px;
  }
</style>
    `,
    implementationNotes: 'Os pseudo-elementos `::-webkit-scrollbar` e `::-webkit-scrollbar-thumb` são específicos para navegadores WebKit. Para compatibilidade com Firefox, você pode precisar usar `scrollbar-width` e `scrollbar-color`, embora as opções de estilização sejam mais limitadas.',
    variations: 'As cores, largura, e `border-radius` podem ser totalmente personalizados para se alinharem ao design do seu site.',
  },
  {
    id: 'horizontal-drag-scroll',
    name: 'Rolagem Horizontal com Arraste',
    description: 'Permite que o usuário role um contêiner horizontalmente arrastando com o mouse.',
    category: 'component',
    technologies: ['JavaScript', 'CSS'],
    tags: ['scroll', 'interação', 'arrastar-soltar', 'galeria'],
    icon: Puzzle,
    preview: <HorizontalDragScrollPreview />,
    code: `
<div class="horizontal-drag-scroll-preview">
    <div class="horizontal-item-preview">Item 1</div>
    <div class="horizontal-item-preview">Item 2</div>
    <div class="horizontal-item-preview">Item 3</div>
    ...
</div>
<style>
    .horizontal-drag-scroll-preview {
        display: flex;
        overflow-x: auto;
        cursor: grab;
        user-select: none;
    }
    .horizontal-item-preview {
        flex-shrink: 0;
        width: 200px;
        height: 150px;
        /* Estilo do item */
    }
    /* Opcional: esconder a barra de rolagem padrão */
    .horizontal-drag-scroll-preview::-webkit-scrollbar {
        display: none;
    }
</style>
<script>
    const container = document.querySelector('.horizontal-drag-scroll-preview');
    let isDragging = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
        container.style.cursor = 'grabbing';
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });
    container.addEventListener('mouseleave', () => { isDragging = false; container.style.cursor = 'grab'; });
    container.addEventListener('mouseup', () => { isDragging = false; container.style.cursor = 'grab'; });
    container.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2; // Multiplicador para acelerar
        container.scrollLeft = scrollLeft - walk;
    });
</script>
    `,
    implementationNotes: 'O JavaScript monitora os eventos do mouse para calcular a distância do arraste e atualizar a propriedade `scrollLeft` do contêiner. O cursor muda para indicar que a área é arrastável.',
    variations: 'A velocidade da rolagem (`walk`) pode ser ajustada. Pode ser adaptado para eventos de toque (`touchstart`, `touchmove`) para funcionar em dispositivos móveis.',
  },
  {
    id: 'carousel-progress-pagination',
    name: 'Carrossel com Paginação de Progresso',
    description: 'Um carrossel de slides onde a paginação não são apenas pontos, mas barras que indicam o progresso da animação.',
    category: 'component',
    technologies: ['CSS', 'JavaScript'],
    tags: ['carrossel', 'slider', 'animação', 'ui'],
    icon: Puzzle,
    preview: <CarouselWithProgressPaginationPreview />,
    code: `
<div class="carrosselprogresso-preview">
    <!-- Estrutura do Swiper.js necessária -->
    <div class="swiper-container">
        <div class="swiper-wrapper">
            <div class="swiper-slide">Slide 1</div>
            <div class="swiper-slide">Slide 2</div>
        </div>
        <div class="swiper-pagination"></div>
    </div>
</div>
<style>
    .carrosselprogresso-preview .swiper-slide-next {
        opacity: 1;
        filter: blur(0px);
        transform: scale(1);
    }
    .carrosselprogresso-preview .swiper-pagination-bullet {
        position: relative;
        overflow: hidden;
        background: #202020 !important;
    }
    .carrosselprogresso-preview .swiper-pagination-bullet-active {
        width: 200px !important;
    }
    .carrosselprogresso-preview .swiper-pagination-bullet::after {
        content: '';
        position: absolute;
        top: 0; left: 0; height: 100%;
        width: 0;
        background: linear-gradient(to right, #00feff, #00ff73);
        transition: width 3s linear;
    }
    .carrosselprogresso-preview .swiper-pagination-bullet-active::after {
        width: 100%;
    }
</style>
<script>
    // Este script assume que o Swiper.js está inicializado.
    // O CSS sozinho pode não criar a animação de progresso na barra ativa.
    // O ideal é usar a API do Swiper para resetar a animação a cada troca de slide.
</script>
    `,
    implementationNotes: 'Este componente é melhor implementado com uma biblioteca como Swiper.js. O CSS estiliza os bullets da paginação como barras. A barra ativa tem uma animação em seu pseudo-elemento `::after` para simular o progresso. A lógica JS seria necessária para reiniciar a animação a cada transição de slide.',
    variations: 'As cores, a duração da animação da barra e o layout da paginação podem ser personalizados.',
  },
  {
    id: 'carousel-opacity-animation',
    name: 'Carrossel com Animação de Opacidade',
    description: 'Um carrossel onde os slides ganham e perdem opacidade de forma escalonada, criando um efeito de pulsação.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['carrossel', 'animação', 'opacidade'],
    icon: Puzzle,
    preview: <CarouselWithOpacityAnimationPreview />,
    code: `
<div class="opacity-carousel-preview">
  <div class="swiper-wrapper">
    <div class="swiper-slide" data-swiper-slide-index="0"></div>
    <div class="swiper-slide" data-swiper-slide-index="1"></div>
    ...
  </div>
</div>
<style>
.opacity-carousel-preview .swiper-wrapper{
    transition-timing-function: linear !important;
}
.opacity-carousel-preview .swiper-slide{
      opacity: 0.2;
    filter: blur(5px);
    animation: opacidade-preview 5s infinite;
    transition: 0.5s;
}
.opacity-carousel-preview .swiper-slide[data-swiper-slide-index="0"] { animation-delay: 0.5s; }
.opacity-carousel-preview .swiper-slide[data-swiper-slide-index="1"] { animation-delay: 1s; }
/* ...e assim por diante para cada slide */

@keyframes opacidade-preview {
    0%, 100% { opacity: 0.2; filter: blur(5px); }
    50% { opacity: 1; filter: blur(0px); }
}
</style>
    `,
    implementationNotes: 'Este efeito é puramente CSS. Cada slide tem a mesma animação de opacidade, mas com um `animation-delay` diferente para criar o efeito escalonado. Funciona bem com um carrossel de rolagem infinita.',
    variations: 'A duração e o atraso da animação podem ser ajustados para criar diferentes ritmos de pulsação.',
  },
  {
    id: 'carousel-active-focus',
    name: 'Carrossel com Foco no Ativo',
    description: 'Um carrossel onde apenas o slide central (ativo) é destacado, enquanto os outros ficam menores e com menos opacidade.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['carrossel', 'ui', 'foco', 'galeria'],
    icon: Puzzle,
    preview: <CarouselWithActiveFocusPreview />,
    code: `
<div class="focus-carousel-preview">
    <div class="swiper-wrapper">
        <div class="swiper-slide"></div>
        <div class="swiper-slide swiper-slide-active"></div>
        <div class="swiper-slide"></div>
    </div>
</div>
<style>
.focus-carousel-preview .swiper-wrapper{
    transition-timing-function: linear!important;
}
.focus-carousel-preview .swiper-slide{
    opacity: 30%;
    transition: 0.5s;
}
.focus-carousel-preview .swiper-slide-active{
    opacity: 100%;
    transform: scale(1.1);
    transition: 0.5s;
}
</style>
`,
    implementationNotes: 'Este efeito depende de uma biblioteca de carrossel (como Swiper.js) que adiciona uma classe `.swiper-slide-active` ao slide central. O CSS usa essa classe para aplicar a transformação e a opacidade.',
    variations: 'Os valores de `scale` e `opacity` podem ser ajustados para controlar a intensidade do destaque.',
  },
  {
    id: 'vertical-3d-carousel',
    name: 'Carrossel Vertical 3D',
    description: 'Um carrossel vertical onde os slides são rotacionados em um espaço 3D, criando um efeito de profundidade.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['carrossel', '3d', 'animação', 'vertical'],
    icon: Puzzle,
    preview: <Vertical3DCarouselPreview />,
    code: `
<div class="carrosselverticalpai-preview">
    <div class="carrosselvertical-preview">
        <div class="swiper-wrapper">
            <div class="swiper-slide swiper-slide-prev"></div>
            <div class="swiper-slide swiper-slide-active"></div>
            <div class="swiper-slide swiper-slide-next"></div>
        </div>
    </div>
</div>
<style>
    .carrosselverticalpai-preview { overflow: hidden !important; width: 100%; height: 300px; position: relative; }
    .carrosselverticalpai-preview::before{ /* Fade overlay */ }
    .carrosselvertical-preview { transform: rotate(90deg) translatex(-120px) !important; }
    .carrosselvertical-preview .swiper-slide{ transform: rotate(-90deg); transition: 0.5s; }
    .carrosselvertical-preview .swiper-slide-next{ transform: perspective(900px) rotateY(55deg) rotate(-90deg) scale(0.7); }
    .carrosselvertical-preview .swiper-slide-prev{ transform: perspective(900px) rotateY(-55deg) rotate(-90deg) scale(0.7); }
    .carrosselvertical-preview .swiper-slide-active{ transform: rotate(-90deg) scale(1.1); z-index: 10; }
</style>
`,
    implementationNotes: 'Este é um efeito complexo que depende fortemente de uma biblioteca como Swiper.js e de suas classes CSS (`.swiper-slide-prev`, `.swiper-slide-active`, `.swiper-slide-next`). O carrossel inteiro é rotacionado em 90 graus, e cada slide é rotacionado de volta, com transformações 3D adicionais.',
    variations: 'Os ângulos de `rotateY`, a `perspective` e o `scale` podem ser ajustados para diferentes efeitos de profundidade e inclinação.',
  },
  {
    id: 'animated-content-carousel',
    name: 'Carrossel com Conteúdo Animado',
    description: 'Um carrossel onde o texto e os elementos dentro de cada slide aparecem com uma animação de entrada quando o slide se torna ativo.',
    category: 'component',
    technologies: ['CSS'],
    tags: ['carrossel', 'animação', 'conteúdo', 'texto'],
    icon: Puzzle,
    preview: <AnimatedContentCarouselPreview />,
    code: `
<div class="animated-content-carousel-preview">
  <div class="swiper-slide swiper-slide-active">
    <div class="slide-content">
      <h3 class="inf1">Título 1</h3>
      <p class="inf2">Descrição</p>
    </div>
  </div>
</div>
<style>
.animated-content-carousel-preview .slide-content > * {
  transition: 1s;
}
.animated-content-carousel-preview .swiper-slide:not(.swiper-slide-active) .slide-content > * {
  opacity: 0;
  transform: translateY(50px);
}
.animated-content-carousel-preview .swiper-slide-active .inf1 { opacity: 1; transform: translateY(0); transition-delay: 0.3s; }
.animated-content-carousel-preview .swiper-slide-active .inf2 { opacity: 1; transform: translateY(0); transition-delay: 0.5s; }
</style>
`,
    implementationNotes: 'Este efeito também depende de uma classe `.swiper-slide-active`. Quando um slide não está ativo, seus elementos filhos são movidos para baixo e ficam com opacidade 0. Quando o slide se torna ativo, os elementos animam para a sua posição final com um `transition-delay` escalonado.',
    variations: 'A direção da animação (`translateY`), a opacidade e os atrasos da transição podem ser personalizados para cada elemento.',
  },
  {
    id: 'timeline-component',
    name: 'Linha do Tempo',
    description: 'Um componente visual para exibir eventos em ordem cronológica. Ótimo para páginas "Sobre" ou histórico de produtos.',
    category: 'component',
    technologies: ['HTML', 'CSS'],
    tags: ['layout', 'lista', 'ui'],
    icon: Puzzle,
    preview: <TimelineComponent />,
    code: `
<div class="timeline-preview">
    <div class="timeline-item-preview">
        <div class="timeline-dot-preview"></div>
        <div class="timeline-content-preview">
            <h3>2021</h3>
            <p>Início do Projeto</p>
        </div>
    </div>
    <div class="timeline-item-preview">
        <div class="timeline-dot-preview"></div>
        <div class="timeline-content-preview">
            <h3>2022</h3>
            <p>Lançamento da Versão Beta</p>
        </div>
    </div>
    <div class="timeline-item-preview">
        <div class="timeline-dot-preview"></div>
        <div class="timeline-content-preview">
            <h3>2023</h3>
            <p>1 Milhão de Usuários</p>
        </div>
    </div>
</div>
<style>
    .timeline-preview {
        position: relative;
        max-width: 300px;
        margin: 0 auto;
        padding: 20px 0;
    }
    .timeline-preview::after {
        content: '';
        position: absolute;
        width: 3px;
        background-color: #673AB7;
        top: 0;
        bottom: 0;
        left: 10px;
    }
    .timeline-item-preview {
        padding: 10px 40px;
        position: relative;
        background-color: inherit;
        width: 100%;
    }
    .timeline-dot-preview {
        content: '';
        position: absolute;
        width: 15px;
        height: 15px;
        background-color: white;
        border: 4px solid #673AB7;
        top: 22px;
        left: 3px;
        border-radius: 50%;
        z-index: 1;
    }
    .timeline-content-preview {
        padding: 10px;
        background-color: #f1f1f1;
        position: relative;
        border-radius: 6px;
    }
</style>
    `,
    implementationNotes: 'Este componente é puramente CSS. A linha vertical é criada usando um pseudo-elemento `::after` no contêiner principal. Cada item é posicionado em relação a essa linha.',
    variations: 'A linha do tempo pode ser horizontal. Ícones podem substituir os pontos. Animações de entrada na rolagem podem ser adicionadas para tornar a experiência mais dinâmica.',
  },
];

export const snippets: LibraryItem[] = [
  {
    id: 'debounce-function',
    name: 'Função Debounce',
    description: 'Uma função utilitária que atrasa a invocação de uma função até que um certo tempo tenha passado desde a última vez que foi invocada.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['performance', 'eventos', 'utilitário'],
    icon: FileCode,
    preview: <DebouncePreview />,
    code: `
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Exemplo de uso:
// const searchInput = document.getElementById('search');
// const debouncedSearch = debounce(() => {
//   console.log('Pesquisando por:', searchInput.value);
// }, 300);
// searchInput.addEventListener('keyup', debouncedSearch);
    `,
    implementationNotes: 'Útil para tarefas intensivas em desempenho que não devem ser executadas em cada evento, como lidar com entrada de pesquisa, redimensionamento de janela ou eventos de rolagem.',
    variations: 'Uma opção `immediate` pode ser adicionada para permitir que a função seja acionada na borda de ataque em vez da borda de fuga do intervalo de espera.',
  },
    {
    id: 'smooth-scroll',
    name: 'Rolagem Suave para o Topo',
    description: 'Um snippet de código para criar um botão que rola suavemente a página de volta ao topo.',
    category: 'snippet',
    technologies: ['HTML', 'JavaScript', 'CSS'],
    tags: ['scroll', 'botão', 'navegação'],
    icon: FileCode,
    preview: (<div>O botão "Topo" no canto inferior direito desta página é a pré-visualização.</div>),
    code: `
<!-- Botão HTML -->
<button id="scrollToTopBtn" title="Voltar ao topo">Topo</button>

<!-- Estilo CSS -->
<style>
  #scrollToTopBtn {
    display: none; /* Oculto por padrão */
    position: fixed;
    bottom: 20px;
    right: 30px;
    z-index: 99;
    border: none;
    outline: none;
    background-color: #555;
    color: white;
    cursor: pointer;
    padding: 15px;
    border-radius: 10px;
  }
  #scrollToTopBtn:hover {
    background-color: #333;
  }
</style>

<!-- Lógica JavaScript -->
<script>
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");

  // Mostra o botão quando o usuário rola 20px para baixo
  window.onscroll = function() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
      scrollToTopBtn.style.display = "block";
    } else {
      scrollToTopBtn.style.display = "none";
    }
  };

  // Rola para o topo quando o botão é clicado
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
</script>
    `,
    implementationNotes: 'O botão aparece apenas quando o usuário rola a página para baixo. O comportamento de rolagem suave é nativo dos navegadores modernos com `behavior: "smooth"`.',
    variations: 'A posição e o estilo do botão podem ser facilmente personalizados no CSS. A distância de rolagem para acionar o botão pode ser alterada no JavaScript.',
  },
  {
    id: 'get-cookie',
    name: 'Obter Cookie por Nome',
    description: 'Uma função JavaScript para ler o valor de um cookie específico a partir do nome.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['cookie', 'navegador', 'utilitário'],
    icon: FileCode,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md">
      Isso é uma função utilitária sem pré-visualização visual. <br/>
      Uso: `getCookie("nomeDoCookie")`
    </div>,
    code: `
function getCookie(name) {
  const nameEQ = name + "=";
  const ca = document.cookie.split(';');
  for(let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') {
      c = c.substring(1, c.length);
    }
    if (c.indexOf(nameEQ) === 0) {
      return c.substring(nameEQ.length, c.length);
    }
  }
  return null;
}

// Exemplo de uso:
// const username = getCookie("username");
// if (username) {
//   console.log("Bem-vindo de volta, " + username);
// }
    `,
    implementationNotes: 'A função divide la string `document.cookie` e itera sobre os pares de chave/valor para encontrar o cookie desejado. Retorna `null` se o cookie não for encontrado.',
    variations: 'Esta função pode ser estendida para incluir a decodificação de URI para cookies que contêm caracteres especiais, usando `decodeURIComponent`.',
  },
   {
    id: 'detect-element-in-viewport',
    name: 'Detectar Elemento na Viewport',
    description: 'Uma função utilitária que verifica se um elemento está atualmente visível na janela de visualização do navegador.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['scroll', 'viewport', 'animação', 'utilitário'],
    icon: FileCode,
    preview: <div className="text-sm text-muted-foreground p-4 bg-muted rounded-md">Use `IntersectionObserver` para uma implementação moderna. Veja o código para um exemplo.</div>,
    code: `
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Exemplo de uso com Intersection Observer (forma moderna e performática):
const myElement = document.getElementById('my-element');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log('Elemento está visível!');
      // Adicione uma classe para animação
      myElement.classList.add('animate-on-scroll');
      // Opcional: pare de observar após a primeira vez
      observer.unobserve(myElement);
    }
  });
});

observer.observe(myElement);
    `,
    implementationNotes: 'A abordagem moderna e recomendada é usar `IntersectionObserver` (mostrado no exemplo de uso). Ele é muito mais performático do que anexar um listener ao evento `scroll` e usar `getBoundingClientRect()` repetidamente. O código principal mostra a função `isElementInViewport` por motivos de simplicidade e legado, mas o `IntersectionObserver` é preferível.',
    variations: 'Com `IntersectionObserver`, você pode configurar o `threshold` para disparar o evento em diferentes percentuais de visibilidade (por exemplo, `threshold: 0.5` para 50% visível).',
  },
  {
    id: 'throttle-function',
    name: 'Função Throttle',
    description: 'Garante que uma função seja executada no máximo uma vez a cada período de tempo especificado. Essencial para controlar eventos que disparam rapidamente, como rolagem ou redimensionamento.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['performance', 'eventos', 'utilitário'],
    icon: FileCode,
    preview: <ThrottlePreview />,
    code: `
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Exemplo de uso:
// const handleScroll = () => {
//   console.log('Rolagem processada!');
// };
// const throttledScroll = throttle(handleScroll, 1000);
// window.addEventListener('scroll', throttledScroll);
    `,
    implementationNotes: 'Use "throttle" quando você quiser garantir que uma função seja executada em intervalos regulares, e não em cada disparo do evento. É diferente de "debounce", que espera o fim da "rajada" de eventos.',
    variations: 'A lógica pode ser estendida para incluir uma chamada final opcional após o término do período de "throttle", para garantir que a última interação seja registrada.',
  },
  {
    id: 'slugify-string',
    name: 'Gerador de Slug',
    description: 'Converte uma string em uma versão "amigável para URL" (slug), removendo acentos, caracteres especiais e substituindo espaços por hifens.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['string', 'url', 'utilitário', 'formatação'],
    icon: FileCode,
    preview: <SlugifyPreview />,
    code: `
function slugify(text) {
  const a = 'àáâäæãåāăąçćčđďèéêëēėęěğǵḧîïíīįìłḿñńǹňôöòóœøōōõőṕŕřßśšşșťțûüùúūǘůűųẃẍÿýžźż·/_,:;'
  const b = 'aaaaaaaaaacccddeeeeeeeegghiiiiiilmnnnnoooooooooprrsssssttuuuuuuuuuwxyyzzz------'
  const p = new RegExp(a.split('').join('|'), 'g')

  return text.toString().toLowerCase()
    .replace(/\\s+/g, '-') // Substitui espaços por -
    .replace(p, c => b.charAt(a.indexOf(c))) // Substitui caracteres especiais
    .replace(/&/g, '-e-') // Substitui & por 'e'
    .replace(/[^\\w\\-]+/g, '') // Remove caracteres inválidos
    .replace(/\\-\\-+/g, '-') // Substitui múltiplos - por um único -
    .replace(/^-+/, '') // Remove hífens do início
    .replace(/-+$/, '') // Remove hífens do final
}

// Exemplo de uso:
// const title = "Tudo sobre o Novo Padrão & Funções!";
// const slug = slugify(title);
// console.log(slug); // "tudo-sobre-o-novo-padrao-e-funcoes"
    `,
    implementationNotes: 'Esta função é extremamente útil para criar URLs limpas e legíveis para posts de blog, produtos, ou qualquer conteúdo que precise de um link permanente amigável para SEO.',
    variations: 'A tabela de substituição de caracteres pode ser expandida para incluir mais símbolos ou alfabetos específicos de outras línguas.',
  },
  {
    id: 'pagination-logic',
    name: 'Lógica de Paginação',
    description: 'Uma função que calcula a paginação para um grande conjunto de dados, retornando a fatia de itens para a página atual.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['dados', 'lista', 'utilitário'],
    icon: FileCode,
    preview: <PaginatePreview />,
    code: `
function paginate(items, currentPage = 1, perPage = 10) {
  const offset = (currentPage - 1) * perPage;
  const paginatedItems = items.slice(offset, offset + perPage);

  return {
    currentPage: currentPage,
    perPage: perPage,
    total: items.length,
    totalPages: Math.ceil(items.length / perPage),
    data: paginatedItems
  };
}

// Exemplo de uso:
// const allItems = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, name: \`Item \${i + 1}\` }));
// const page2 = paginate(allItems, 2, 10);
// console.log(page2);
// Resultado: { currentPage: 2, ..., total: 100, totalPages: 10, data: [...] }
    `,
    implementationNotes: 'Esta função pura é útil para implementar a paginação no lado do cliente. Ela recebe um array e retorna um objeto com os dados da página atual e metadados de paginação.',
    variations: 'Pode ser adaptada para funcionar com paginação no lado do servidor, onde, em vez de fatiar um array, você faria uma chamada de API com os parâmetros de página e por página.',
  },
  {
    id: 'read-time-calculator',
    name: 'Calculadora de Tempo de Leitura',
    description: 'Estima o tempo de leitura de um texto com base em uma velocidade média de leitura.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['texto', 'blog', 'utilitário'],
    icon: FileCode,
    preview: <ReadTimePreview />,
    code: `
function calculateReadTime(text, wordsPerMinute = 200) {
  // Remove tags HTML para uma contagem de palavras mais precisa
  const textWithoutHtml = text.replace(/<[^>]*>/g, " ");
  const words = textWithoutHtml.trim().split(/\\s+/).length;
  const time = Math.ceil(words / wordsPerMinute);
  
  if (time < 1) {
    return "Menos de 1 min de leitura";
  }
  return \`\${time} min de leitura\`;
}

// Exemplo de uso:
// const articleText = "<h1>Título</h1><p>Aqui vai todo o conteúdo do seu artigo...</p>";
// const readTime = calculateReadTime(articleText);
// console.log(readTime); // Ex: "1 min de leitura"
    `,
    implementationNotes: 'A função conta o número de palavras (após remover tags HTML básicas) e divide pela velocidade de leitura (padrão de 200 palavras por minuto). O resultado é arredondado para cima.',
    variations: 'A velocidade de leitura (`wordsPerMinute`) pode ser ajustada. A função pode ser melhorada para lidar com imagens, estimando um tempo adicional para cada uma.',
  },
  {
    id: 'csv-to-json',
    name: 'Conversor de CSV para JSON',
    description: 'Uma função utilitária para converter uma string no formato CSV (Valores Separados por Vírgula) em um array de objetos JSON.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['dados', 'conversor', 'utilitário', 'json', 'csv'],
    icon: FileCode,
    preview: <CsvToJsonPreview />,
    code: `
function csvToJson(csv, delimiter = ',') {
  const lines = csv.trim().split('\\n');
  const result = [];
  const headers = lines[0].split(delimiter).map(header => header.trim());

  for (let i = 1; i < lines.length; i++) {
    const obj = {};
    const currentline = lines[i].split(delimiter);

    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = currentline[j] ? currentline[j].trim() : '';
    }
    result.push(obj);
  }
  return result;
}

// Exemplo de uso:
// const csvData = \`name,age,city
// John Doe,29,New York
// Jane Smith,34,London\`;
// const jsonData = csvToJson(csvData);
// console.log(jsonData);
// Resultado: [{ name: 'John Doe', age: '29', city: 'New York' }, { name: 'Jane Smith', age: '34', city: 'London' }]
    `,
    implementationNotes: 'A primeira linha do CSV é usada como cabeçalho para as chaves do objeto JSON. A função lida com valores vazios, mas pode precisar de melhorias para lidar com vírgulas dentro de valores entre aspas.',
    variations: 'O delimitador pode ser alterado para outros caracteres, como ponto e vírgula (`;`) ou tab (`\\t`). A função pode ser aprimorada para analisar valores entre aspas que contêm o delimitador.',
  },
  {
    id: 'copy-to-clipboard',
    name: 'Copiar para Área de Transferência',
    description: 'Uma função assíncrona que utiliza a API Clipboard do navegador para copiar um texto para a área de transferência do usuário.',
    category: 'snippet',
    technologies: ['JavaScript'],
    tags: ['clipboard', 'copiar', 'utilitário', 'navegador'],
    icon: FileCode,
    preview: <CopyToClipboardPreview />,
    code: `
async function copyToClipboard(text) {
  if (!navigator.clipboard) {
    console.error('A API da Área de Transferência não é suportada neste navegador.');
    // Fallback para navegadores mais antigos
    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";  // Impede a rolagem da página
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      console.log('Texto copiado (fallback)!');
      return true;
    } catch (err) {
      console.error('Falha ao copiar com o método de fallback: ', err);
      return false;
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    console.log('Texto copiado com sucesso!');
    return true;
  } catch (err) {
    console.error('Falha ao copiar texto: ', err);
    return false;
  }
}

// Exemplo de uso:
// document.getElementById('copyButton').addEventListener('click', async () => {
//   const success = await copyToClipboard('Olá, Mundo!');
//   if (success) {
//     // Mostra um feedback visual para o usuário
//   }
// });
    `,
    implementationNotes: 'A função usa a moderna API `navigator.clipboard`, que é assíncrona e funciona em contextos seguros (HTTPS). Inclui um método de fallback com `document.execCommand("copy")` para maior compatibilidade, embora seja considerado obsoleto.',
    variations: 'A função pode ser integrada em um hook React (como o `useCopyToClipboard` já existente no projeto) para gerenciar o estado de "copiado" e fornecer feedback ao usuário de forma mais fácil.',
  },
];
