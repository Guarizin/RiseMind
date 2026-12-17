import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Check, ChevronDown, CircleHelp, Eye, LayoutGrid, LockKeyhole, Megaphone, MessageCircle, PackageSearch, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import "./home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const roles = [
  { name: "SAC", icon: MessageCircle, className: "sac", headline: "Uma reclamação precisa de atenção", detail: "O SAC organiza perguntas e reclamações e prepara sugestões de resposta para você revisar." },
  { name: "Gestor", icon: LayoutGrid, className: "gestor", headline: "Comece pelo que merece atenção", detail: "O Gestor reúne os sinais dos outros agentes e organiza as prioridades da operação num só lugar." },
  { name: "Analista", icon: BarChart3, className: "analista", headline: "O anúncio recebe visitas, mas vende pouco?", detail: "O Analista reúne vendas, visitas e conversão para você investigar o que está acontecendo com seus anúncios." },
  { name: "Anúncios", icon: PackageSearch, className: "anuncios", headline: "Um preço merece revisão", detail: "O agente de Anúncios reúne informações dos produtos e aponta oportunidades de revisar preços e ofertas." },
  { name: "ADS", icon: Megaphone, className: "ads", headline: "A campanha ainda precisa de dados", detail: "O ADS analisa métricas do Product Ads e ajuda a decidir se é melhor revisar, manter ou esperar mais dados." },
  { name: "Criativo", icon: Sparkles, className: "criativo", headline: "Uma ideia para apresentar melhor o produto", detail: "O Criativo ajuda a pensar em melhorias para a apresentação dos seus anúncios." },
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
                <a className="rm-button rm-secondary" href="#agentes">Conhecer os agentes <ArrowRight size={17} aria-hidden="true"/></a>
              </div>
              <p className="rm-assurance"><Check size={15} aria-hidden="true"/> 7 dias grátis <span aria-hidden="true">·</span> Sem compromisso</p>
            </div>

            <figure className="rm-console">
              <div className="rm-console-bar"><span><i/><i/><i/></span><strong>VISÃO GERAL</strong><span className="rm-demo">Dados fictícios</span></div>
              <div className="rm-console-content">
                <div className="rm-console-title"><span>Seu centro de operações</span><span>Mercado Livre</span></div>
                <div className="rm-readouts">
                  <div><span>Visitas</span><strong>800</strong></div>
                  <div><span>Pedidos pagos</span><strong>48</strong></div>
                  <div><span>Conversão</span><strong>6,0%</strong></div>
                </div>
                <div className="rm-priority"><div className="rm-priority-icon"><Eye size={19} aria-hidden="true"/></div><div><b>Anúncio com muitas visitas e pouca conversão</b><small>Analista · Oportunidade para revisar</small></div></div>
                <div className="rm-priority"><div className="rm-priority-icon"><MessageCircle size={19} aria-hidden="true"/></div><div><b>Resposta de SAC pronta para revisão</b><small>SAC · Aguardando sua aprovação</small></div></div>
                <div className="rm-console-foot"><LockKeyhole size={13} aria-hidden="true"/> Nenhuma ação sem sua aprovação</div>
              </div>
            </figure>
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
              <p className="rm-kicker">EXPLORE AS FUNÇÕES</p>
              <div className="rm-role-labels">{roles.map(({className,name,icon:Icon}) => <label key={className} htmlFor={className}><Icon size={16} aria-hidden="true"/> {name}</label>)}</div>
              {roles.map((role) => <div key={role.className} id={role.className + "-example"} className={"rm-role-example rm-example-"+role.className}><p>EXEMPLO · {role.name.toUpperCase()}</p><h3>{role.headline}</h3><div>{role.detail}</div></div>)}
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
