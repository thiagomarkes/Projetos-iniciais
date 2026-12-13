import Link from 'next/link';
import { LuClipboardCheck, LuMessagesSquare, LuShieldCheck, LuUserCheck } from 'react-icons/lu';
import { AcArt } from '@/components/AcArt';
import { Gallery } from '@/components/Gallery';
import { ServiceCard, Testimonials, WhatsButton } from '@/components/ui';
import { getCategories, getServices, getSettings, getTestimonials, getWorks } from '@/lib/data';

const diffs = [
  [LuClipboardCheck, 'Orçamento claro', 'Você sabe o que será feito antes de o serviço começar.'],
  [LuShieldCheck, 'Execução segura', 'Cuidado com a parte elétrica, o trabalho em altura e o seu imóvel.'],
  [LuUserCheck, 'Atendimento personalizado', 'A solução é indicada para o seu ambiente e a sua rotina.'],
  [LuMessagesSquare, 'Contato direto', 'Tire dúvidas pelo WhatsApp antes e depois do atendimento.'],
] as const;

export default async function Home() {
  const [s, services, works, categories, testimonials] = await Promise.all([getSettings(), getServices(), getWorks(3), getCategories(), getTestimonials()]);
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <h1>{s.hero_title}</h1>
            <p>{s.hero_text}</p>
            <div className="actions">
              <WhatsButton whatsapp={s.whatsapp} />
              <Link className="btn btn-ghost" href="/servicos">Ver serviços</Link>
            </div>
          </div>
          {s.hero_image_url ? <img className="hero-img" src={s.hero_image_url} alt="Serviço de climatização" /> : <AcArt />}
        </div>
      </section>
      <section className="section"><div className="wrap narrow center reveal">
        <h2>Sobre a empresa</h2><p className="lead">{s.intro_text}</p><Link className="more" href="/sobre">Conheça nossa história →</Link>
      </div></section>
      <section className="section tint"><div className="wrap">
        <h2>Nossos serviços</h2>
        <div className="grid">{services.slice(0, 6).map((x) => <ServiceCard key={x.id} s={x} />)}</div>
        <p className="center"><Link className="btn btn-outline" href="/servicos">Todos os serviços</Link></p>
      </div></section>
      <section className="section"><div className="wrap">
        <h2>Por que nos escolher</h2>
        <div className="grid four">{diffs.map(([Icon, title, text]) => (
          <div key={title} className="diff reveal"><span className="icon"><Icon aria-hidden /></span><h3>{title}</h3><p>{text}</p></div>
        ))}</div>
      </div></section>
      <section className="section tint"><div className="wrap">
        <h2>Trabalhos realizados</h2><Gallery works={works} categories={categories} />
        <p className="center"><Link className="btn btn-outline" href="/portfolio">Ver portfólio completo</Link></p>
      </div></section>
      {testimonials.length > 0 && (
        <section className="section"><div className="wrap"><h2>O que dizem os clientes</h2><Testimonials items={testimonials.slice(0, 3)} /></div></section>
      )}
      <section className="cta"><div className="wrap center">
        <h2>Precisa instalar ou consertar seu ar-condicionado?</h2>
        <p>Conte o que você precisa e receba uma orientação.</p>
        <div className="actions center"><WhatsButton whatsapp={s.whatsapp} /><Link className="btn btn-ghost" href="/orcamento">Preencher formulário</Link></div>
      </div></section>
    </>
  );
}
