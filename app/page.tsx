import { ArrowRight, Bot, Zap, Clock, TrendingUp, ShieldCheck, CheckCircle2, MessageSquare, PhoneCall, Mail, MapPin } from "lucide-react";
import GradientButton from "@/components/GradientButton";
import GlassCard from "@/components/GlassCard";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 md:gap-32 pb-24">
      {/* 2. Hero Section */}
      <section id="inicio" className="relative pt-20 px-6 lg:px-20 max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-sm font-medium mb-6">
            Agencia de Inteligencia Artificial
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Automatiza tu negocio con <br className="hidden lg:block" /><span className="text-gradient">inteligencia artificial</span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Creamos bots, automatizaciones y capacitaciones con IA para ayudarte a ahorrar tiempo, mejorar procesos y escalar tu empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <GradientButton href="#contacto" className="text-lg pl-8 pr-6">
              Quiero automatizar mi negocio <ArrowRight className="ml-2 h-5 w-5" />
            </GradientButton>
            <a href="#servicios" className="inline-flex items-center justify-center px-8 py-3 rounded-full text-white font-semibold transition-all duration-300 border border-white/20 hover:bg-white/5">
              Ver servicios
            </a>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
          {/* Abstract visual element */}
          <div className="relative w-full aspect-square md:aspect-auto md:h-[500px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-500/20 rounded-full blur-[100px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-purple-500/20 rounded-full blur-[80px]"></div>
            <GlassCard className="absolute top-1/4 -right-4 lg:-right-8 p-4 flex items-center gap-4 animate-float-slow bg-opacity-70 backdrop-blur-2xl">
              <div className="bg-cyan-500/20 p-3 rounded-full"><Bot className="h-6 w-6 text-cyan-400" /></div>
              <div>
                <p className="font-semibold text-sm">Bot Activo</p>
                <p className="text-xs text-gray-400">Atendiendo clientes 24/7</p>
              </div>
            </GlassCard>
            <GlassCard className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 flex flex-col items-center justify-center gap-4 bg-opacity-60 backdrop-blur-3xl border-t border-l border-white/10 w-64 h-64 rounded-full">
              <ShieldCheck className="w-20 h-20 text-white/50" />
            </GlassCard>
            <GlassCard className="absolute bottom-1/4 -left-4 lg:-left-8 p-4 flex items-center gap-4 animate-float-delayed bg-opacity-70 backdrop-blur-2xl">
              <div className="bg-purple-500/20 p-3 rounded-full"><Zap className="h-6 w-6 text-purple-400" /></div>
              <div>
                <p className="font-semibold text-sm">Tarea Automatizada</p>
                <p className="text-xs text-gray-400">2 horas ahorradas hoy</p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 3. Beneficios */}
      <section className="px-6 lg:px-20 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Clock, title: "Ahorro de tiempo", desc: "Reduce horas de trabajo manual y repetitivo.", color: "text-blue-400" },
            { icon: Zap, title: "Procesos eficientes", desc: "Optimiza flujos de trabajo en toda tu empresa.", color: "text-purple-400" },
            { icon: MessageSquare, title: "Atención 24/7", desc: "Bots inteligentes que no descansan nunca.", color: "text-cyan-400" },
            { icon: TrendingUp, title: "Mayor productividad", desc: "Escala tus operaciones con el mismo equipo.", color: "text-emerald-400" }
          ].map((item, i) => (
            <GlassCard key={i} className="text-center md:text-left flex flex-col items-center md:items-start group hover:-translate-y-1">
              <div className={`p-4 rounded-2xl bg-gradient-to-br from-white/5 to-transparent mb-6 border border-white/5 group-hover:scale-110 transition-transform ${item.color}`}>
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 4. Servicios */}
      <section id="servicios" className="px-6 lg:px-20 max-w-7xl mx-auto w-full scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Soluciones de IA para <br /><span className="text-gradient">empresas modernas</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard className="relative overflow-hidden group border-cyan-500/20 hover:border-cyan-500/50">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity"><Bot className="w-32 h-32 text-cyan-400" /></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10 flex items-center gap-3">
              <span className="text-cyan-400"><Bot /></span> Creación de bots con IA
            </h3>
            <p className="text-gray-400 leading-relaxed relative z-10">
              Diseñamos bots inteligentes para atención al cliente, ventas, soporte, WhatsApp, sitios web y flujos internos.
            </p>
          </GlassCard>
          <GlassCard className="relative overflow-hidden group border-purple-500/20 hover:border-purple-500/50">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity"><Zap className="w-32 h-32 text-purple-400" /></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10 flex items-center gap-3">
              <span className="text-purple-400"><Zap /></span> Automatizaciones inteligentes
            </h3>
            <p className="text-gray-400 leading-relaxed relative z-10">
              Automatizamos tareas repetitivas, procesos administrativos, flujos comerciales, reportes, integraciones y operaciones internas.
            </p>
          </GlassCard>
          <GlassCard className="relative overflow-hidden group border-emerald-500/20 hover:border-emerald-500/50">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity"><ShieldCheck className="w-32 h-32 text-emerald-400" /></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10 flex items-center gap-3">
              <span className="text-emerald-400"><ShieldCheck /></span> Consultoría en IA
            </h3>
            <p className="text-gray-400 leading-relaxed relative z-10">
              Analizamos tus procesos y diseñamos una estrategia clara para integrar inteligencia artificial en tu estructura tecnológica.
            </p>
          </GlassCard>
          <GlassCard className="relative overflow-hidden group border-blue-500/20 hover:border-blue-500/50">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity"><TrendingUp className="w-32 h-32 text-blue-400" /></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10 flex items-center gap-3">
              <span className="text-blue-400"><TrendingUp /></span> Capacitaciones con IA
            </h3>
            <p className="text-gray-400 leading-relaxed relative z-10">
              Entrenamos a equipos y empresas para usar herramientas de inteligencia artificial de manera práctica y productiva.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* 5. Proceso */}
      <section className="px-6 lg:px-20 max-w-7xl mx-auto w-full relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10"></div>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Cómo <span className="text-gradient">trabajamos</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-[45px] left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20" />
          {[
            { num: 1, title: "Diagnóstico", desc: "Analizamos tu modelo de negocio." },
            { num: 2, title: "Diseño", desc: "Diseñamos la solución ideal." },
            { num: 3, title: "Implementación", desc: "Desarrollamos e instalamos configuraciones." },
            { num: 4, title: "Capacitación", desc: "Optimizamos y capacitamos a tu equipo." }
          ].map((step, i) => (
            <div key={i} className="relative pt-6 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-[#080b14] border-2 border-cyan-500/50 flex items-center justify-center font-bold text-xl mb-6 relative z-10 mx-auto md:mx-0 shadow-[0_0_15px_rgba(0,242,254,0.3)] text-cyan-400">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-2 text-center md:text-left">{step.title}</h3>
              <p className="text-gray-400 text-sm text-center md:text-left leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Capacitaciones */}
      <section id="capacitaciones" className="px-6 lg:px-20 max-w-7xl mx-auto w-full scroll-mt-24">
        <GlassCard className="relative overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-t border-white/10 p-8 md:p-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6">
                Capacitaciones Especializadas
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Formación práctica para <br /><span className="text-gradient">tu equipo</span></h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                NextSuit AI Studio ofrece capacitaciones inmersivas orientadas a potenciar a empresas, emprendedores y equipos enteros. Aprende a integrar la inteligencia artificial en tu día a día operativo y creativo.
              </p>
              <ul className="space-y-4">
                {[
                  "Uso avanzado de ChatGPT y otras herramientas",
                  "Automatización de tareas repetitivas en el trabajo diario",
                  "Productividad impulsada por Inteligencia Artificial",
                  "Creación de asistentes y GPTs personalizados",
                  "Privacidad, seguridad y buenas prácticas"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-200">
                    <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0" />
                    <span className="pt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full relative h-[300px] md:h-[400px]">
              <div className="absolute inset-0 rounded-3xl overflow-hidden glass-card flex items-center justify-center border border-white/10 bg-black/40">
                <ShieldCheck className="w-32 h-32 text-gray-500/50" />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent mix-blend-overlay"></div>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 6. Call to Action */}
      <section className="px-6 lg:px-20 max-w-7xl mx-auto w-full">
        <div className="rounded-[2.5rem] p-12 md:p-20 text-center bg-gradient-modern relative overflow-hidden shadow-[0_0_50px_rgba(79,172,254,0.3)]">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">¿Listo para llevar tu empresa al <br />siguiente nivel con IA?</h2>
            <GradientButton href="#contacto" className="bg-white !text-blue-600 hover:text-blue-700 bg-none hover:-translate-y-1 text-lg px-8 shadow-xl">
              Agenda una consulta gratuita
            </GradientButton>
          </div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] mix-blend-overlay -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px] mix-blend-overlay translate-y-1/2 -translate-x-1/3"></div>
        </div>
      </section>

      {/* 8. Contacto */}
      <section id="contacto" className="px-6 lg:px-20 max-w-7xl mx-auto w-full scroll-mt-24">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6">Ponte en <span className="text-gradient">contacto</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed text-lg">
              Completa el formulario y nos comunicaremos contigo a la brevedad para entender cómo podemos potenciar tus operaciones con inteligencia artificial. No importa el tamaño de tu empresa, hay una solución esperando por ti.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center flex-shrink-0 bg-white/5 hover:bg-white/10 transition-colors"><Mail className="text-cyan-400 w-6 h-6" /></div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">Email</p>
                  <p className="font-semibold text-lg hover:text-cyan-400 transition-colors">contacto@nextsuit.ai</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center flex-shrink-0 bg-white/5 hover:bg-white/10 transition-colors"><PhoneCall className="text-purple-400 w-6 h-6" /></div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">WhatsApp</p>
                  <p className="font-semibold text-lg hover:text-purple-400 transition-colors">+57 300 000 0000</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center flex-shrink-0 bg-white/5 hover:bg-white/10 transition-colors"><MapPin className="text-emerald-400 w-6 h-6" /></div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">Ubicación</p>
                  <p className="font-semibold text-lg">Colombia / Atención remota</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-[1.2]">
            <GlassCard className="p-8 md:p-10 border-white/10">
              <form className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2.5">
                    <label className="text-sm font-semibold text-gray-300">Nombre</label>
                    <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-sans placeholder-gray-500" placeholder="Tu nombre" />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <label className="text-sm font-semibold text-gray-300">Empresa</label>
                    <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-sans placeholder-gray-500" placeholder="Nombre de tu empresa" />
                  </div>
                </div>
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-semibold text-gray-300">Correo Electrónico</label>
                  <input type="email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-sans placeholder-gray-500" placeholder="correo@ejemplo.com" />
                </div>
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-semibold text-gray-300">Teléfono o WhatsApp</label>
                  <input type="tel" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-sans placeholder-gray-500" placeholder="+57 300 000 0000" />
                </div>
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-semibold text-gray-300">Mensaje</label>
                  <textarea rows={4} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-sans resize-none placeholder-gray-500" placeholder="¿Cómo podemos ayudarte?"></textarea>
                </div>
                <GradientButton className="w-full mt-4 py-4 text-lg shadow-[0_0_20px_rgba(79,172,254,0.2)]">
                  Enviar mensaje
                </GradientButton>
              </form>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 9. Privacidad */}
      <section id="privacidad" className="px-6 lg:px-20 max-w-4xl mx-auto w-full scroll-mt-24 text-center mt-12">
        <h4 className="text-sm font-bold tracking-widest uppercase text-gray-500 mb-6">Política de privacidad</h4>
        <p className="text-sm text-gray-500 leading-relaxed max-w-3xl mx-auto">
          En NextSuit AI Studio respetamos tu privacidad. La información enviada a través de nuestros formularios será utilizada únicamente para responder solicitudes, brindar información sobre nuestros servicios y establecer comunicación comercial relacionada con nuestras soluciones de inteligencia artificial. No vendemos, compartimos ni transferimos tus datos personales a terceros sin autorización. Implementamos medidas razonables para proteger la información recibida y puedes solicitar la actualización o eliminación de tus datos escribiéndonos a nuestro correo de contacto.
        </p>
      </section>
    </div>
  );
}
