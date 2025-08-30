import Image from "next/image";

export const Footer = () => {

    return (
              <footer className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-6 text-sm text-card-foreground/70">
                  <div>
                <div className="flex items-center gap-2">
                <Image
                    src="/icons/icon.png"  // 👉 coloque sua logo em /public/logo-aury.png
                    alt="Aury Logo"
                    width={60}            // mesmo tamanho que o h-9 (~36px)
                    height={80}
                    className="h-10 w-auto"
                    priority              // carrega a logo com prioridade
                />
                <span className="font-semibold tracking-tight text-2xl">Aury</span>
                </div>
                    <p className="mt-3">IA, automação, dashboards e sites de alta performance para PMEs.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-medium text-card-foreground">Empresa</p>
                      <ul className="mt-2 space-y-1">
                        <li><a href="#servicos" className="hover:text-card-foreground">Serviços</a></li>
                        <li><a href="#planos" className="hover:text-card-foreground">Planos</a></li>
                        <li><a href="#cases" className="hover:text-card-foreground">Cases</a></li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">Legal</p>
                      <ul className="mt-2 space-y-1">
                        <li>Política de Privacidade</li>
                        <li>Termos de Uso</li>
                      </ul>
                    </div>
                  </div>
                  <div className="md:text-right">
                    <p>© {new Date().getFullYear()} Aury</p>
                  </div>
                </div>
              </footer>
    );
};