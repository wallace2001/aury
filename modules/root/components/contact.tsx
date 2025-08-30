import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export const Contact = () => {

    return (
              <section id="contato" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">Fale com a gente</h2>
            <p className="text-card-foreground/70 mt-2">Solicite um diagnóstico gratuito de 15 minutos. Vamos mapear oportunidades rápidas de ganho.</p>
            <div className="mt-6 space-y-3 text-card-foreground/70">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4"/> (61) 99999-0000</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4"/> contato@suaconsultoria.ai</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4"/> Brasília • Atendemos Brasil inteiro</p>
            </div>
          </div>
          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle>Solicitar diagnóstico</CardTitle>
              <CardDescription className="text-card-foreground/70">Preencha e retornaremos ainda hoje.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); alert("Formulário enviado! Substitua pelo seu handler.");}}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-card-foreground/70">Nome</label>
                    <Input placeholder="Seu nome" required/>
                  </div>
                  <div>
                    <label className="text-sm text-card-foreground/70">E-mail</label>
                    <Input type="email" placeholder="voce@empresa.com" required/>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-card-foreground/70">Empresa</label>
                  <Input placeholder="Nome da sua empresa"/>
                </div>
                <div>
                  <label className="text-sm text-card-foreground/70">Mensagem</label>
                  <Textarea placeholder="Fale brevemente sobre sua necessidade" className="min-h-[120px]"/>
                </div>
                <Button type="submit" className="w-full">Enviar</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    );
};