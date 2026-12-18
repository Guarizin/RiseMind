"use client";

import { useState } from "react";
import { ArrowRight, LockKeyhole, Sparkles } from "lucide-react";

const cases = [
  {
    question: "O que eu resolvo primeiro hoje?",
    label: "01 · Prioridades",
    title: "Revise primeiro a resposta do SAC",
    facts: [["Atendimento", "1 resposta pronta"], ["Publicidade", "1 campanha para acompanhar"]],
    next: "Confira a resposta sobre o prazo de entrega. A campanha pode esperar: ainda há poucos dados para justificar um ajuste.",
  },
  {
    question: "Por que meu Ads pede atenção?",
    label: "02 · Publicidade",
    title: "A campanha está abaixo da meta",
    facts: [["ROAS atual", "3,2×"], ["Meta de ROAS", "5,0×"], ["Unidades atribuídas", "1"]],
    next: "Com só uma unidade atribuída, ainda é cedo para mexer no orçamento. Acompanhe a próxima análise antes de decidir.",
  },
  {
    question: "O que dá pra melhorar neste anúncio?",
    label: "03 · Anúncios",
    title: "O anúncio recebe visitas, mas converte pouco",
    facts: [["Visitas", "620"], ["Pedidos pagos", "9"], ["Conversão", "1,5%"]],
    next: "Comece pela foto principal e confira se o título deixa claro o tamanho do produto. A conversão aponta onde olhar; não prova a causa.",
  },
] as const;

export default function GestorDemo() {
  const [active, setActive] = useState(0);
  const item = cases[active];
  return (
    <section className="rm-console rm-gestor-demo" aria-labelledby="demo-title" id="demo-gestor">
      <div className="rm-console-bar"><span aria-hidden="true"><i/><i/><i/></span><strong>DEMO INTERATIVA</strong><span className="rm-demo">Dados fictícios</span></div>
      <div className="rm-console-content">
        <h2 id="demo-title" className="rm-demo-title"><Sparkles size={19} aria-hidden="true"/> Pergunte ao Gestor</h2>
        <p className="rm-demo-instruction">Escolha uma pergunta pra ver como a RiseMind ajuda.</p>
        <div className="rm-demo-choices" role="group" aria-label="Perguntas da demonstração">
          {cases.map((entry, index) => <button key={entry.label} type="button" aria-pressed={active === index} aria-controls="gestor-demo-answer" onClick={() => setActive(index)}>{entry.question}<ArrowRight size={15} aria-hidden="true"/></button>)}
        </div>
        <div className="rm-demo-answer" id="gestor-demo-answer" aria-live="polite" aria-atomic="true">
          <p className="rm-demo-category">{item.label}</p>
          <h3>{item.title}</h3>
          <dl className="rm-demo-facts">{item.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="rm-demo-next"><strong>Próximo passo:</strong> {item.next}</p>
        </div>
        <div className="rm-console-foot"><LockKeyhole size={13} aria-hidden="true"/> Simulação. Nenhuma loja conectada.</div>
      </div>
    </section>
  );
}
