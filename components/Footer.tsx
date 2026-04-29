import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="glass-card mt-24 py-16 px-6 lg:px-20 border-t border-white/5 border-b-0 border-x-0 rounded-none text-center md:text-left">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 max-w-7xl mx-auto">
                <div className="max-w-sm">
                    <h3 className="text-2xl font-bold tracking-tight mb-4">
                        NextSuit <span className="text-gradient">AI Studio</span>
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Bots, automatizaciones y capacitaciones con IA para empresas modernas.
                    </p>
                </div>
                <div className="flex flex-col md:flex-row gap-12 text-sm text-gray-400">
                    <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-white mb-2">Compañía</h4>
                        <Link href="#inicio" className="hover:text-white transition-colors">Inicio</Link>
                        <Link href="#servicios" className="hover:text-white transition-colors">Servicios</Link>
                        <Link href="#capacitaciones" className="hover:text-white transition-colors">Capacitaciones</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-white mb-2">Legal & Contacto</h4>
                        <Link href="#contacto" className="hover:text-white transition-colors">Contacto</Link>
                        <Link href="#privacidad" className="hover:text-white transition-colors">Política de Privacidad</Link>
                    </div>
                </div>
            </div>
            <div className="border-t border-white/5 mt-16 pt-8 max-w-7xl mx-auto text-center text-sm text-gray-500">
                © 2026 NextSuit AI Studio. Todos los derechos reservados.
            </div>
        </footer>
    );
}
