import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";


export const Plans = () => {

    return (
              <section id="planos" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">Pacotes recomendados</h2>
          <p className="text-card-foreground/70 mt-2">Comece pequeno, avance rápido e mantenha evolução contínua. Abaixo estão os detalhes completos de cada plano.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <PlanCardX
            tier="Entrada"
            price="R$ 14.900"
            cta="Solicitar proposta"
            features={["Site que Converte","Configuração Analytics/Pixel","Suporte 30 dias"]}
            details={["1 landing page (até 5 seções)","Performance 90+ no PageSpeed","SEO on‑page inicial (meta, schema, sitemap)","Integração: 1 CRM + 1 Pixel (Meta/Google)","Formulário com proteção anti‑spam","Relatório de métricas (30 dias)"]}
            prazo="até 15 dias úteis"
            sla="Resposta em até 24h úteis (e‑mail)"
            pagamento="30% entrada • 70% entrega • até 4x"
            addons={["Copywriting pro (+R$ 1.500)","Brand kit/fotografia (+R$ 2.500)"]}
          />

          <PlanCardX
            tier="Crescimento"
            price="R$ 29.900"
            highlight
            cta="Falar com especialista"
            features={["Site + Chatbot IA","2 integrações (CRM/ERP)","1 Dashboard essencial","Suporte 60 dias"]}
            details={["Site institucional (até 8 seções)","Chatbot (WhatsApp/Site) com base de conhecimento (até 200 FAQs)","Dashboard de leads/vendas em tempo real","Integrações: 2 (ex.: ERP + CRM)","Monitoramento básico (uptime/logs)","Workshop de 2h com time comercial"]}
            prazo="25–30 dias úteis"
            sla="SLA 8h úteis (e‑mail/WhatsApp)"
            pagamento="30% entrada • 40% meia‑fase • 30% entrega • até 6x"
            addons={["Treinamento contínuo do chatbot (+R$ 1.200/mês)","Segunda dashboard (financeiro) (+R$ 4.500)"]}
          />

          <PlanCardX
            tier="Escala"
            price="R$ 59.900"
            cta="Marcar diagnóstico"
            features={["Dashboards completos","Automação de processos","SEO + Conversão avançados","Suporte 90 dias"]}
            details={["Dois dashboards (comercial + financeiro) com ETL leve","Automação de 2 processos críticos (ex.: conciliação/relatórios)","Teste A/B em 2 páginas (CRO)","Playbook de growth (PDF)","Integrações: até 4 sistemas","Steering quinzenal (4 reuniões)"]}
            prazo="45–60 dias úteis"
            sla="Prioritário (SLA 4h úteis) + plantão na implantação"
            pagamento="20% entrada • 40% kick‑off • 40% aceite • até 8x"
            addons={["Suporte gerenciado/SRE leve (+R$ 3.000/mês)","Nova automação (+R$ 6.000–10.000)"]}
          />
        </div>

        {/* Comparativo resumido */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-card-foreground/5">
              <tr className="text-left">
                <th className="p-4">Item</th>
                <th className="p-4">Entrada</th>
                <th className="p-4">Crescimento</th>
                <th className="p-4">Escala</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {[
                {k:"Páginas do site", a:"Até 5 seções", b:"Até 8 seções", c:"Até 12 seções"},
                {k:"Chatbot IA", a:"—", b:"Incluso (200 FAQs)", c:"Incluso (ilimitado + treino)"},
                {k:"Dashboards", a:"—", b:"1 essencial", c:"2 completos"},
                {k:"Integrações", a:"1", b:"2", c:"Até 4"},
                {k:"Automações", a:"—", b:"—", c:"2 processos"},
                {k:"Prazos", a:"15 dias úteis", b:"25–30 dias úteis", c:"45–60 dias úteis"},
                {k:"SLA", a:"24h úteis (e‑mail)", b:"8h úteis (e‑mail/WhatsApp)", c:"4h úteis + plantão"},
              ].map((row)=> (
                <tr key={row.k}>
                  <td className="p-4 text-card-foreground/70">{row.k}</td>
                  <td className="p-4">{row.a}</td>
                  <td className="p-4">{row.b}</td>
                  <td className="p-4">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-card-foreground/50 mt-4">Valores indicativos. Escopo e prazos são confirmados após diagnóstico gratuito de 15 minutos.</p>
      </section>
    );
};

const PlanCardX = ({
  tier, price, features, cta, highlight,
  details = [], prazo, sla, pagamento, addons = []
}: {
  tier: string; price: string; features: string[]; cta: string;
  highlight?: boolean; details?: string[]; prazo?: string; sla?: string;
  pagamento?: string; addons?: string[];
}) => {
  return (
    <Card
      className={`relative h-full min-h-[640px] flex flex-col
                  bg-card border border-border rounded-2xl
                  ${highlight ? "shadow-2xl" : ""}`}
    >
      {highlight && (
        <Badge className="absolute -top-3 left-4" variant={"default"}>
          Mais popular
        </Badge>
      )}

      {/* Cabeçalho (cores por tokens) */}
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl text-card-foreground">{tier}</CardTitle>
        <CardDescription className="text-muted-foreground">
          Perfeito para quem quer {tier.toLowerCase()} com velocidade.
        </CardDescription>
        <p className="text-3xl font-semibold text-card-foreground mt-2">{price}</p>
      </CardHeader>

      {/* Miolo flexível */}
      <CardContent className="pt-0 flex-1 min-h-0">
        <div className="flex h-full flex-col gap-4">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          {details.length > 0 && (
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">
                Entregáveis
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5 max-h-32 overflow-auto pr-1">
                {details.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
          )}

          <div className="space-y-1 text-sm text-muted-foreground">
            {prazo && <p><span className="text-muted-foreground/80">Prazo:</span> {prazo}</p>}
            {sla && <p><span className="text-muted-foreground/80">SLA:</span> {sla}</p>}
            {pagamento && <p><span className="text-muted-foreground/80">Pagamento:</span> {pagamento}</p>}
          </div>

          {addons.length > 0 && (
            <div className="text-sm text-muted-foreground">
              <p className="text-muted-foreground/80">Add-ons opcionais:</p>
              <ul className="list-disc pl-5 max-h-24 overflow-auto pr-1">
                {addons.map((a,i)=>(<li key={i}>{a}</li>))}
              </ul>
            </div>
          )}

          <div className="flex-1" />
        </div>
      </CardContent>

      {/* Rodapé fixo */}
      <CardFooter className="pt-0 px-6 pb-6">
        <Button className="w-full" variant="secondary">{cta}</Button>
      </CardFooter>
    </Card>
  );
}