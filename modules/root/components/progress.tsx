import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Progress = () => {

    return (
              <section id="processo" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">Como trabalhamos</h2>
          <p className="text-card-foreground/70 mt-2">Processo simples, transparente e orientado a resultados.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {step: "1", title: "Diagnóstico", text: "Entendimento do negócio e levantamento técnico."},
            {step: "2", title: "Plano de Ação", text: "Roadmap enxuto com quick wins medidos."},
            {step: "3", title: "Implementação", text: "Execução ágil com sprints semanais."},
            {step: "4", title: "Evolução", text: "Acompanhamento, métricas e otimização contínua."},
          ].map((s) => (
            <Card key={s.step} className="bg-card border border-border">
              <CardHeader>
                <Badge variant="secondary">Etapa {s.step}</Badge>
                <CardTitle className="mt-2 text-card-foreground">{s.title}</CardTitle>
                <CardDescription className="text-card-foreground/70">{s.text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    );
};