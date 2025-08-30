/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GaugeCircle, LineChart, ShieldCheck, Workflow } from "lucide-react";

export const Hero = () => {

    return (
              <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"/>
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Badge className="mb-4" variant="secondary">IA • Automação • Performance</Badge>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Transforme seu negócio com <span className="text-card-foreground/80">IA</span>,
              dashboards e automações que geram resultado.
            </h1>
            <p className="mt-4 text-card-foreground/70 max-w-xl">
              Sites que convertem, chatbots inteligentes, dashboards em tempo real e automações que eliminam tarefas repetitivas. Entregas rápidas, medindo impacto desde o dia 1.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="">Começar agora</Button>
              <Button size="lg" variant="secondary" className="" asChild>
                <a href="#servicos" className="flex items-center gap-2">Ver serviços <ArrowUpRight className="h-4 w-4"/></a>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-card-foreground/60">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Entrega com contrato</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/> Satisfação garantida</div>
            </div>
          </div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1600&auto=format&fit=crop&utm_source=chatgpt.com" alt="Dashboard preview" className="w-full h-[420px] object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent/40 to-transparent"/>
              <div className="absolute bottom-4 left-4 right-4 grid md:grid-cols-3 gap-3">
                <MiniStat icon={<LineChart className="h-4 w-4"/>} label="Conversão" value="+32%"/>
                <MiniStat icon={<GaugeCircle className="h-4 w-4"/>} label="Performance" value="98/100"/>
                <MiniStat icon={<Workflow className="h-4 w-4"/>} label="Automação" value="120h/mês"/>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
};

const MiniStat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => {
  return (
    <div className="rounded-xl bg-card-foreground/10 backdrop-blur p-3 border border-white/20">
      <div className="flex items-center gap-2 text-card-foreground/80">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}