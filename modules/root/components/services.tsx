import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, CheckCircle2, GaugeCircle, LineChart, Workflow } from "lucide-react";

export const Services = () => {

    return (
      <section id="servicos" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">Serviços</h2>
          <p className="text-card-foreground/70 mt-2">Produtos de alto impacto com entrega rápida e linguagem de negócio.</p>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          <ServiceCard
            icon={<LineChart className="h-6 w-6"/>}
            title="Site que Converte"
            desc="Landing pages e sites institucionais com SEO e performance de primeira."
            bullets={["Score 90+ no PageSpeed","Copy orientada à conversão","Integração CRM & Analytics"]}
            price="R$ 8k – 12k"
          />
          <ServiceCard
            icon={<Bot className="h-6 w-6"/>}
            title="Chatbot com IA"
            desc="Atendimento 24/7 em WhatsApp e site, reduzindo custo de suporte."
            bullets={["Base de conhecimento treinável","Integração WhatsApp/CRM","Relatórios de atendimento"]}
            price="Setup R$ 5k – 10k • R$ 1k+/mês"
          />
          <ServiceCard
            icon={<GaugeCircle className="h-6 w-6"/>}
            title="Dashboard Inteligente"
            desc="Painéis em tempo real para vendas, estoque e finanças."
            bullets={["ETL leve e estável","KPIs acionáveis","Acesso seguro por perfis"]}
            price="R$ 15k – 20k"
          />
          <ServiceCard
            icon={<Workflow className="h-6 w-6"/>}
            title="Automação de Processos"
            desc="Corte tarefas repetitivas e erros humanos com bots e integrações."
            bullets={["Sync entre sistemas","Relatórios automáticos","Processamento de PDFs/planilhas"]}
            price="R$ 10k – 15k"
          />
        </div>
      </section>
    );
};

const ServiceCard = ({ icon, title, desc, bullets, price }:{ icon: React.ReactNode; title: string; desc: string; bullets: string[]; price: string }) => {
  return (
    <Card className="h-full flex flex-col bg-card-foreground/[0.03] border-white/30 hover:bg-foreground/5 transition">
      <CardHeader className="flex-grow">
        <div className="h-10 w-10 rounded-xl bg-accent grid place-items-center mb-2">{icon}</div>
        <CardTitle className="text-xl text-card-foreground">{title}</CardTitle>
        <CardDescription className="text-card-foreground/70">{desc}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col">
        <ul className="space-y-2 text-sm text-card-foreground/70 flex-grow">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 mt-0.5" /> <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-card-foreground/90 font-semibold">{price}</span>
          <Button size="sm" variant="secondary">Detalhes</Button>
        </div>
      </CardContent>
    </Card>
  )
}
