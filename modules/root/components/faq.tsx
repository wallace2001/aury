import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Faq = () => {

    return (
             <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Dúvidas frequentes</h2>
        <Accordion type="single" collapsible className="bg-card-foreground/[0.03] rounded-2xl border border-white/10 px-10 py-5">
          <AccordionItem value="item-1">
            <AccordionTrigger>Quanto tempo leva para ver resultados?</AccordionTrigger>
            <AccordionContent>
              Sites e chatbots costumam gerar impacto nas primeiras semanas. Dashboards e automações trazem ganhos progressivos conforme os dados e processos amadurecem.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Vocês trabalham com contratos mensais?</AccordionTrigger>
            <AccordionContent>
              Sim. Temos planos recorrentes para evolução contínua, suporte e novas entregas mensais.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Como funciona o pagamento?</AccordionTrigger>
            <AccordionContent>
              Projetos fechados podem ser parcelados. Em recorrência, cobramos mensalmente com nota fiscal.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    );
};