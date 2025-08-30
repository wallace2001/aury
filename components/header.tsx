import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const Header = () => {
    return (
              <header className="sticky top-0 z-40 backdrop-blur supports-backdrop-blur:bg-background/60 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        <Link href="#top" className="flex items-center gap-2">
        <Image
            src="/icons/icon.png"
            alt="Aury Logo"
            width={80}
            height={80}
            className="h-10 w-auto"
            priority
        />
        <span className="font-semibold tracking-tight text-2xl">Aury</span>
        </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-card-foreground/80">
            <a href="#servicos" className="hover:text-card-foreground transition">Serviços</a>
            <a href="#planos" className="hover:text-card-foreground transition">Planos</a>
            <a href="#processo" className="hover:text-card-foreground transition">Processo</a>
            <a href="#cases" className="hover:text-card-foreground transition">Cases</a>
            <a href="#contato" className="hover:text-card-foreground transition">Contato</a>
          </nav>
              <div className="flex items-center gap-2">
      <ThemeToggle />
      <Button className="group" asChild variant="secondary">
        <a href="#contato" className="flex items-center gap-2">
          Solicitar diagnóstico <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition"/>
        </a>
      </Button>
    </div>
        </div>
      </header>
    );
};