"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";


export const Cases = () => {

    return (
              <section id="cases" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">Resultados recentes</h2>
          <p className="text-card-foreground/70 mt-2">Alguns números alcançados com clientes em segmentos variados.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <CaseCard title="E-commerce de Moda" kpi="+38%" subtitle="em conversão" desc="Site novo com foco em performance e CRO."/>
          <CaseCard title="Educação" kpi="-45%" subtitle="no custo de suporte" desc="Chatbot IA treinado com base de conhecimento."/>
          <CaseCard title="Distribuidora" kpi="+22%" subtitle="em receita" desc="Dashboards e automações de faturamento."/>
        </div>
      </section>
    );
};

const CaseCard = ({ title, kpi, subtitle, desc }:{ title: string; kpi: string; subtitle: string; desc: string }) => {
  return (
    <motion.div initial={{opacity:0, y:12}} whileInView={{opacity:1, y:0}} viewport={{ once: true, amount: 0.3 }}>
      <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Card className="bg-card border border-border">
          <CardHeader>
            <CardTitle className="text-xl text-card-foreground">{title}</CardTitle>
            <CardDescription className="text-card-foreground/70">{desc}</CardDescription>
          </CardHeader>
          <CardContent>
            <motion.div className="rounded-xl border border-white/10 bg-card-foreground/[0.04] p-4" initial={{opacity:0, y:6}} whileInView={{opacity:1, y:0}} viewport={{ once: true }}>
              <p className="text-sm text-card-foreground/70">Resultado</p>
              <p className="text-3xl font-semibold leading-tight text-card-foreground">{kpi} <span className="text-base text-card-foreground/70">{subtitle}</span></p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}