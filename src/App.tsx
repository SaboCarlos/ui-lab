import { useState } from 'react';
import { motion } from 'framer-motion';

import { Specimen } from './components/Specimen';
import { MagneticButton } from './components/MagneticButton';
import { TiltCard } from './components/TiltCard';
import { ToggleSwitch } from './components/ToggleSwitch';
import { AnimatedCounter } from './components/AnimatedCounter';
import { TextScramble } from './components/TextScramble';
import { Accordion } from './components/Accordion';
import { SpringModal } from './components/SpringModal';
import { OrbitLoader } from './components/OrbitLoader';
import { SpotlightCard } from './components/SpotlightCard';

import { snippets } from './lib/codeSnippets';

function App() {
  const [toggleOn, setToggleOn] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [scrambleKey, setScrambleKey] = useState(false);

  return (
    <div className="page">

      {/* ============================================== HERO */}
      <header className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__inner">
          <span className="hero__eyebrow mono">UI LAB · ESPÉCIMES 01–09</span>
          <h1 className="hero__title">
            Interacções que se<br />sentem, não só se vêem.
          </h1>
          <p className="hero__sub">
            Uma bancada pessoal de componentes React + TypeScript — cada peça
            é tocável, e cada peça mostra o código por trás.
          </p>
          <div className="hero__meta">
            <span className="mono">React 18</span>
            <span className="hero__sep">·</span>
            <span className="mono">TypeScript</span>
            <span className="hero__sep">·</span>
            <span className="mono">Framer Motion</span>
          </div>
        </div>
      </header>

      {/* ============================================== GRID */}
      <main className="grid">

        <Specimen
          index="01"
          name="Magnetic Button"
          description="O botão segue o cursor dentro dos seus limites, com física de mola no regresso."
          tags={['pointer events', 'spring physics', 'hover']}
          code={snippets.magneticButton}
        >
          <div className="stage-center">
            <MagneticButton className="demo-btn">
              Aproxime o cursor
            </MagneticButton>
          </div>
        </Specimen>

        <Specimen
          index="02"
          name="Tilt Card"
          description="Inclinação 3D que segue a posição do cursor, com brilho radial sincronizado."
          tags={['3D transform', 'useMotionValue', 'glow']}
          code={snippets.tiltCard}
        >
          <div className="stage-center">
            <TiltCard>
              <span className="mono" style={{ fontSize: 13, color: 'var(--text-dim)' }}>CARTÃO</span>
              <strong style={{ fontSize: 22, fontFamily: 'var(--font-display)' }}>Perspectiva 3D</strong>
            </TiltCard>
          </div>
        </Specimen>

        <Specimen
          index="03"
          name="Toggle Switch"
          description="Interruptor com animação de layout automática — a posição do thumb anima-se sem cálculo manual."
          tags={['layout animation', 'aria-checked', 'spring']}
          code={snippets.toggleSwitch}
        >
          <div className="stage-center">
            <ToggleSwitch checked={toggleOn} onChange={setToggleOn} label="Exemplo" />
            <span className="mono" style={{ marginLeft: 12, color: 'var(--text-dim)', fontSize: 13 }}>
              {toggleOn ? 'ligado' : 'desligado'}
            </span>
          </div>
        </Specimen>

        <Specimen
          index="04"
          name="Animated Counter"
          description="Conta a partir de zero ao entrar no viewport, com desaceleração natural via spring."
          tags={['useInView', 'useSpring', 'scroll-trigger']}
          code={snippets.animatedCounter}
        >
          <div className="stage-center">
            <AnimatedCounter to={5247} suffix="+" />
          </div>
        </Specimen>

        <Specimen
          index="05"
          name="Text Scramble"
          description="Efeito de 'decodificação' — cada caractere resolve-se num frame aleatório."
          tags={['setInterval', 'character cycling', 'effect']}
          code={snippets.textScramble}
        >
          <div className="stage-center">
            <button
              className="demo-btn demo-btn--ghost"
              onClick={() => setScrambleKey((k) => !k)}
              style={{ marginBottom: 16 }}
            >
              Reexecutar
            </button>
            <div>
              <TextScramble text="SABO_ALBERTO.DEV" trigger={scrambleKey} />
            </div>
          </div>
        </Specimen>

        <Specimen
          index="06"
          name="Accordion"
          description="Painel único expansível com altura automática animada via AnimatePresence."
          tags={['AnimatePresence', 'auto-height', 'a11y']}
          code={snippets.accordion}
        >
          <Accordion
            defaultOpenId="a1"
            items={[
              { id: 'a1', title: 'O que é isto?', content: 'Uma galeria pessoal de componentes de interface, construída para mostrar profundidade técnica em interacção e animação.' },
              { id: 'a2', title: 'Qual a stack?', content: 'React 18, TypeScript estrito, e Framer Motion para toda a física de animação — sem bibliotecas de UI prontas.' },
              { id: 'a3', title: 'Posso usar o código?', content: 'Sim — cada espécime tem um botão "Copiar" na vista de código.' },
            ]}
          />
        </Specimen>

        <Specimen
          index="07"
          name="Spring Modal"
          description="Modal com entrada de escala + translação via portal, fechado por clique fora ou Escape."
          tags={['createPortal', 'spring', 'dialog']}
          code={snippets.springModal}
        >
          <div className="stage-center">
            <button className="demo-btn" onClick={() => setModalOpen(true)}>
              Abrir modal
            </button>
            <SpringModal open={modalOpen} onClose={() => setModalOpen(false)} title="Espécime 07">
              <p style={{ color: 'var(--text-dim)', fontSize: 14, lineHeight: 1.6 }}>
                Este modal é renderizado via <code className="mono">createPortal</code> directamente
                no <code className="mono">document.body</code>, com uma curva de mola para a entrada
                e saída — não é um simples <code className="mono">ease-in-out</code> de CSS.
              </p>
            </SpringModal>
          </div>
        </Specimen>

        <Specimen
          index="08"
          name="Orbit Loader"
          description="Três pontos em órbita com desfasamento de fase — lê-se como um único sistema a rodar."
          tags={['infinite loop', 'stagger', 'loading state']}
          code={snippets.orbitLoader}
        >
          <div className="stage-center">
            <OrbitLoader />
          </div>
        </Specimen>

        <Specimen
          index="09"
          name="Spotlight Card"
          description="Destaque radial que segue o cursor pela superfície — sem Framer Motion, só CSS custom properties."
          tags={['CSS variables', 'pointer tracking', 'zero-dependency']}
          code={snippets.spotlightCard}
        >
          <div className="stage-center" style={{ width: '100%' }}>
            <SpotlightCard>
              <span className="mono" style={{ fontSize: 13, color: 'var(--text-dim)' }}>HOVER AQUI</span>
              <strong style={{ display: 'block', marginTop: 8, fontFamily: 'var(--font-display)', fontSize: 20 }}>
                Sem dependências
              </strong>
            </SpotlightCard>
          </div>
        </Specimen>

      </main>

      {/* ============================================== FOOTER */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="footer__inner">
          <div>
            <p className="footer__name">Sabo Carlos Alberto</p>
            <p className="footer__role mono">Full Stack Developer · INVICTUS</p>
          </div>
          <div className="footer__links">
            <a href="https://github.com/sabocarlos" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/sabo-alberto-b92b96268" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.sabo-alberto.vercel.app" target="_blank" rel="noopener noreferrer">Portfólio</a>
          </div>
        </div>
      </motion.footer>

    </div>
  );
}

export default App;
