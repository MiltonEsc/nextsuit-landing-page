import Link from "next/link";
import GradientButton from "./GradientButton";

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 top-0 left-0 glass-card px-6 py-4 flex justify-between items-center border-b-[1px] border-b-white/5 border-x-0 border-t-0 rounded-none bg-opacity-80 backdrop-blur-xl">
            <div className="flex items-center gap-2">
                <Link href="#inicio" className="text-2xl font-bold tracking-tight">
                    NextSuit <span className="text-gradient">AI Studio</span>
                </Link>
            </div>
            <div className="hidden md:flex gap-8 items-center text-sm font-medium text-gray-300">
                <Link href="#inicio" className="hover:text-white hover:text-shadow-glow transition-all">Inicio</Link>
                <Link href="#servicios" className="hover:text-white transition-all">Servicios</Link>
                <Link href="#capacitaciones" className="hover:text-white transition-all">Capacitaciones</Link>
                <Link href="#privacidad" className="hover:text-white transition-all">Privacidad</Link>
                <Link href="#contacto" className="hover:text-white transition-all">Contacto</Link>
            </div>
            <div className="hidden md:block">
                <GradientButton href="#contacto" className="text-sm px-6 py-2">Agenda una consulta</GradientButton>
            </div>
        </nav>
    );
}
