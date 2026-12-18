import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Check, ChevronDown, CircleHelp, LayoutGrid, Megaphone, MessageCircle, PackageSearch, Sparkles } from "lucide-react";
import GestorDemo from "@/components/sections/GestorDemo";
import { siteConfig } from "@/config/site";
import "./home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const roles = [
  { name: "SAC", icon: MessageCircle, className: "sac", headline: "Resposta pronta para uma dúvida de entrega", detail: "Um comprador perguntou sobre o prazo. O SAC deixou um rascunho orientando a conferir a data estimada no pedido.", next: "Confira o rascunho antes de aprovar o envio." },
  { name: "Gestor", icon: LayoutGrid, className: "gestor", headline: "O SAC vem primeiro hoje", detail: "Há uma resposta pronta para revisão. A campanha também pede atenção, mas ainda não há dados suficientes para sugerir um ajuste.", next: "Revise a resposta e deixe o ADS em acompanhamento." },
  { name: "Analista", icon: BarChart3, className: "analista", headline: "620 visitas, só 9 pedidos pagos", detail: "O anúncio converteu 1,5% no período simulado. Isso ajuda a escolher onde investigar; não aponta sozinho a causa.", next: "Abra o anúncio e confira foto, título e descrição." },
  { name: "Anúncios", icon: PackageSearch, className: "anuncios", headline: "O tamanho não aparece no título", detail: "Na ficha, a garrafa está cadastrada com 500 ml. O agente destaca que essa informação não está clara no título.", next: "Revise o título sugerido antes de aprovar." },
  { name: "ADS", icon: Megaphone, className: "ads", headline: "ROAS de 3,2× para uma meta de 5,0×", detail: "A campanha ficou abaixo da meta, mas teve só uma unidade atribuída. Ainda é cedo para propor uma mudança de orçamento.", next: "Acompanhe a próxima análise antes de decidir." },
  { name: "Criativo", icon: Sparkles, className: "criativo", headline: "A garrafa some no fundo da foto", detail: "Compare a imagem original com uma proposta de fundo claro e produto em destaque.", next: "Escolha se quer manter a original ou aprovar a proposta." },
];

const faqs = [
  ["A RiseMind muda algo sozinha na minha conta?", "Não. Os agentes analisam e recomendam. Alterações e envios só acontecem após sua aprovação."],
  ["Preciso enviar minha senha do Mercado Livre?", "Não. Você autoriza a conexão no próprio Mercado Livre. A RiseMind não pede a senha da sua conta do marketplace."],
  ["A RiseMind já funciona com a Shopee?", "Hoje o produto disponível é para Mercado Livre."],
  ["Como funcionam os 7 dias grátis?", "O teste começa quando sua conta está conectada e você já consegue usar o painel. São 7 dias sem compromisso, sem contratação automática."],
];

const cta = siteConfig.whatsapp.link;

function Brand() {
  return (
    <a className="rm-brand" href="/" aria-label="RiseMind, início">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="rm-brandmark" src="/icon.png" width="44" height="44" alt="" />
      <span>RiseMind</span>
    </a>
  );
}

function CreativeExample() {
  return <div className="rm-example-visual" aria-label="Comparação ilustrativa da imagem do produto">
    {[false, true].map((after) => <figure key={String(after)}>
      <svg viewBox="0 0 144 86" role="img" aria-label={after ? "Garrafa centralizada em fundo claro" : "Garrafa pequena em fundo com objetos"}>
        <rect width="144" height="86" fill={after ? "#f0e7dc" : "#645048"}/>
        {!after && <><path fill="#8a6353" d="M0 48h144v38H0z"/><rect x="95" y="17" width="24" height="40" rx="3" fill="#b27a60"/><circle cx="28" cy="57" r="16" fill="#4f3e32"/></>}
        <g transform={after ? "translate(72 8)" : "translate(72 26) scale(.68)"}>
          <ellipse cx="0" cy="66" rx="22" ry="4" fill="#291a15" opacity=".18"/>
          <rect x="-10" y="1" width="20" height="7" rx="2" fill="#343735"/>
          <path d="M-8 8h16v6l6 7v39q0 4-4 4h-20q-4 0-4-4V21l6-7z" fill="#48665b"/>
          <path d="M-9 27v26" stroke="#a5b7a4" strokeWidth="2" opacity=".5"/>
        </g>
      </svg>
      <figcaption>{after ? "Proposta ilustrativa" : "Antes · ilustrativo"}</figcaption>
    </figure>)}
  </div>;
}

export default function Home() {
  return (
    <div className="rm-home">
      <a className="rm-skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="rm-top">
        <div className="rm-shell rm-nav">
          <Brand />
          <nav aria-label="Navegação principal"><a href="#agentes">Os agentes</a><a href="#como-funciona">Como funciona</a><a href="#faq">Dúvidas</a></nav>
          <a className="rm-login" href={siteConfig.systemUrl}>Acessar painel <ArrowUpRight size={15} aria-hidden="true"/></a>
        </div>
      </header>
      <main id="conteudo">
        <section className="rm-hero" id="produto">
          <div className="rm-shell rm-hero-grid">
            <div className="rm-hero-copy">
              <div className="rm-kicker"><span className="rm-indicator"/> PARA QUEM VENDE NO MERCADO LIVRE</div>
              <h1>Sua loja em ordem.<br/><em>Você no controle.</em></h1>
              <p>Veja o que precisa de atenção nos seus anúncios, campanhas e no atendimento sem pular de tela em tela. Seis agentes analisam a operação. Você decide o que fazer.</p>
              <div className="rm-actions">
                <a className="rm-button rm-primary" href={cta}>Agendar demonstração <ArrowUpRight size={17} aria-hidden="true"/></a>
                <a className="rm-button rm-secondary" href="#demo-gestor">Ver demo rápida <ArrowRight size={17} aria-hidden="true"/></a>
              </div>
              <p className="rm-assurance"><Check size={15} aria-hidden="true"/> 7 dias grátis <span aria-hidden="true">·</span> Sem compromisso</p>
            </div>

            <GestorDemo />
          </div>
        </section>
        <section className="rm-shell rm-office-section" id="agentes" aria-labelledby="office-title">
          <span id="squad" aria-hidden="true"/>
          <div className="rm-section-head">
            <div><p className="rm-kicker">01 / ESCRITÓRIO RISEMIND</p><h2 id="office-title">Seis agentes.<br/>Uma operação.</h2></div>
            <p>Do SAC aos anúncios patrocinados, cada agente tem uma função. Escolha um para ver como ele te ajuda na prática.</p>
          </div>
          <fieldset className="rm-office">
            <legend className="rm-visually-hidden">Selecione um dos seis agentes</legend>
            {roles.map((role) => <input className="rm-role-input rm-visually-hidden" key={role.className} id={role.className} type="radio" name="role" defaultChecked={role.className === "gestor"} aria-controls={role.className + "-example"}/>)}
            <div className="rm-office-scene">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/landing/escritorio.webp" width="1152" height="768" loading="lazy" alt="Escritório em pixel art com um agente da RiseMind em cada uma das seis salas"/>
              <div className="rm-hotspots" aria-hidden="true">{roles.map((role) => <label key={role.className} className={"rm-hotspot rm-hotspot-"+role.className} htmlFor={role.className}>{role.name}</label>)}</div>
            </div>
            <div className="rm-office-info">
              <p className="rm-kicker">ESCOLHA UM AGENTE</p>
              <div className="rm-role-labels">{roles.map(({className,name,icon:Icon}) => <label key={className} htmlFor={className}><Icon size={16} aria-hidden="true"/> {name}</label>)}</div>
              {roles.map((role) => <div key={role.className} id={role.className + "-example"} className={"rm-role-example rm-example-"+role.className}><p>SIMULAÇÃO · {role.name.toUpperCase()}</p><h3>{role.headline}</h3><div>{role.detail}</div>{role.className === "criativo" && <CreativeExample />}<aside className="rm-office-next"><strong>Próximo passo:</strong> {role.next}</aside></div>)}
            </div>
          </fieldset>
        </section>
        <section className="rm-steps-section" id="como-funciona" aria-labelledby="steps-title">
          <div className="rm-shell">
            <div className="rm-section-head"><div><p className="rm-kicker">02 / COMO FUNCIONA</p><h2 id="steps-title">Da análise à ação.</h2></div><p>Os agentes preparam o próximo passo. A palavra final é sempre sua.</p></div>
            <ol className="rm-steps" id="controle">
              <li><span>01</span><h3>Conecte sua loja</h3><p>Autorize o acesso pelo próprio Mercado Livre, sem compartilhar sua senha com a RiseMind.</p></li>
              <li><span>02</span><h3>Veja as prioridades</h3><p>Reúna indicadores e recomendações de anúncios, campanhas e SAC em um só painel.</p></li>
              <li><span>03</span><h3>Revise e aprove</h3><p>Confira a recomendação antes de agir. Nada é alterado ou enviado sem sua aprovação.</p></li>
            </ol>
            <div className="rm-flow-cta">
              <a className="rm-button rm-primary" href={cta}>Agendar demonstração pelo WhatsApp <ArrowUpRight size={17} aria-hidden="true"/></a>
              <small>7 dias grátis quando sua conta estiver conectada e o painel pronto pra usar.</small>
            </div>
          </div>
        </section>
        <section className="rm-shell rm-faq" id="faq" aria-labelledby="faq-title">
          <div><p className="rm-kicker"><CircleHelp size={15} aria-hidden="true"/> 03 / DÚVIDAS</p><h2 id="faq-title">Antes de começar.</h2></div>
          <div className="rm-questions">{faqs.map(([q,a]) => <details key={q}><summary>{q}<ChevronDown size={17} aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        </section>
        <section className="rm-shell rm-contact" id="contato" aria-label="Contato e demonstração">
          <div><p className="rm-kicker">7 DIAS GRÁTIS</p><h2>Veja na prática com a sua loja.</h2><p>Agende uma demonstração. Se fizer sentido, teste a RiseMind na sua operação por 7 dias, sem compromisso.</p></div>
          <a className="rm-button rm-primary" href={cta}>Agendar pelo WhatsApp <ArrowUpRight size={17} aria-hidden="true"/></a>
        </section>
      </main>
      <footer className="rm-shell rm-footer">
        <Brand />
        <a href={"mailto:" + siteConfig.email}>Contato por e-mail</a>
        <a href={siteConfig.social.instagram}>Instagram</a>
        <a className="rm-back" href="#conteudo"><ArrowLeft size={15} aria-hidden="true"/> Voltar ao início</a>
      </footer>
    </div>
  );
}
