import React from 'react';
import { MapPin, Phone, Clock, Instagram, Star, ChevronDown, Check, ArrowRight } from 'lucide-react';

export default function App() {
  const whatsappNumber = "5531999999999"; // Substitua pelo número real
  const whatsappMessage = "Olá! Gostaria de agendar um horário na Estética Alstudio.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#0A0A0A] font-sans selection:bg-[#C5A059] selection:text-white">
      
      {/* HEADER */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl font-semibold tracking-wider text-[#0A0A0A]">ALSTUDIO</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-gray-600">
            <a href="#sobre" className="hover:text-[#C5A059] transition-colors">SOBRE</a>
            <a href="#servicos" className="hover:text-[#C5A059] transition-colors">SERVIÇOS</a>
            <a href="#avaliacoes" className="hover:text-[#C5A059] transition-colors">AVALIAÇÕES</a>
            <a href="#faq" className="hover:text-[#C5A059] transition-colors">FAQ</a>
          </nav>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0A0A0A] text-white px-6 py-2.5 text-sm font-medium tracking-wide hover:bg-[#C5A059] transition-colors duration-300"
          >
            AGENDAR AGORA
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0A0A0A]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop" 
            alt="Tratamento estético facial" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="block text-[#C5A059] font-serif italic text-xl md:text-2xl mb-4">Estética Alstudio</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight max-w-4xl mx-auto">
            Especialistas em <span className="text-[#C5A059]">Beleza</span> e Bem-Estar no Fernão Dias
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Realce sua beleza natural com tratamentos estéticos avançados, maquiagem profissional e atendimento exclusivo em Belo Horizonte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C5A059] text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 w-full sm:w-auto text-center"
            >
              Falar com Especialista
            </a>
            <a 
              href="#servicos"
              className="border border-white/30 text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-white/10 transition-all duration-300 w-full sm:w-auto text-center"
            >
              Ver Serviços
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE A EMPRESA */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C5A059] font-serif italic text-xl mb-2 block">Quem Somos</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#0A0A0A] mb-6 leading-tight">
                Criando Experiências Únicas de Beleza
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                A <strong>Estética Alstudio</strong> é referência em cuidados estéticos no bairro Fernão Dias, em Belo Horizonte. Nosso propósito é elevar sua autoestima através de protocolos personalizados e resultados reais.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Com um ambiente acolhedor e profissionais altamente qualificados, oferecemos o que há de mais moderno em estética corporal, facial e maquiagem profissional.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Atendimento Exclusivo", desc: "Protocolos personalizados para você." },
                  { title: "Produtos Premium", desc: "As melhores marcas do mercado." },
                  { title: "Profissionais Experts", desc: "Equipe altamente qualificada." },
                  { title: "Ambiente Acolhedor", desc: "Conforto e segurança no Fernão Dias." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-[#C5A059] mt-1">
                      <Check size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0A0A0A] text-sm uppercase tracking-wide mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop" 
                  alt="Profissional de estética realizando procedimento" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-[#0A0A0A] text-white p-8 hidden md:block">
                <p className="font-serif text-5xl text-[#C5A059] mb-2">5.0</p>
                <p className="text-sm tracking-widest uppercase font-medium">Estrelas no Google</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-24 bg-[#141414] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C5A059] font-serif italic text-xl mb-2 block">Nossos Tratamentos</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Serviços de Excelência</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Soluções completas em estética e beleza para destacar o que você tem de melhor.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Serviço 1 */}
            <div className="group relative overflow-hidden bg-[#0A0A0A] aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" alt="Estética Corporal" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[#C5A059] font-serif text-8xl absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">C</span>
                <h3 className="text-2xl font-serif mb-2">Estética Corporal</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">Drenagem linfática, massagem relaxante, criolipólise, tratamento de flacidez, estrias e celulite.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-[#C5A059] hover:text-white transition-colors">
                  Saber mais <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>

            {/* Serviço 2 */}
            <div className="group relative overflow-hidden bg-[#0A0A0A] aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop" alt="Estética Facial" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[#C5A059] font-serif text-8xl absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">F</span>
                <h3 className="text-2xl font-serif mb-2">Estética Facial</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">Limpeza de pele profunda, peeling de diamante e cuidados avançados para rejuvenescimento.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-[#C5A059] hover:text-white transition-colors">
                  Saber mais <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>

            {/* Serviço 3 */}
            <div className="group relative overflow-hidden bg-[#0A0A0A] aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2071&auto=format&fit=crop" alt="Maquiagem Profissional" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[#C5A059] font-serif text-8xl absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">M</span>
                <h3 className="text-2xl font-serif mb-2">Maquiagem Profissional</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">Maquiagem para eventos, noivas, fotografia, airbrush e artística. Transformação completa.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-[#C5A059] hover:text-white transition-colors">
                  Saber mais <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>
            
            {/* Serviço 4 */}
            <div className="group relative overflow-hidden bg-[#0A0A0A] aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2026&auto=format&fit=crop" alt="Depilação" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[#C5A059] font-serif text-8xl absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">D</span>
                <h3 className="text-2xl font-serif mb-2">Depilação</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">Depilação a laser com tecnologia de ponta e depilação com cera para peles sensíveis.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-[#C5A059] hover:text-white transition-colors">
                  Saber mais <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>

            {/* Serviço 5 */}
            <div className="group relative overflow-hidden bg-[#0A0A0A] aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=2069&auto=format&fit=crop" alt="Beleza e Estética" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-[#C5A059] font-serif text-8xl absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">B</span>
                <h3 className="text-2xl font-serif mb-2">Beleza e Estética</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">Alongamento de unhas em gel e extensão de cílios para um olhar marcante.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-[#C5A059] hover:text-white transition-colors">
                  Saber mais <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>
            
            {/* CTA Card */}
            <div className="bg-[#C5A059] p-8 flex flex-col justify-center items-center text-center aspect-[4/5]">
              <h3 className="text-3xl font-serif text-[#0A0A0A] mb-4">Pronta para sua transformação?</h3>
              <p className="text-[#0A0A0A]/80 mb-8">Agende uma avaliação gratuita e descubra o protocolo ideal para você.</p>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0A0A0A] text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-[#0A0A0A] transition-colors w-full"
              >
                Agendar Avaliação
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* AVALIAÇÕES & PROVA SOCIAL */}
      <section id="avaliacoes" className="py-24 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 text-center md:text-left">
              <h2 className="text-4xl font-serif text-[#0A0A0A] mb-4">O que dizem nossas clientes</h2>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-5xl font-serif text-[#C5A059]">5.0</span>
                <div className="flex text-[#C5A059]">
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                  <Star fill="currentColor" size={24} />
                </div>
              </div>
              <p className="text-gray-600">Baseado em avaliações reais no Google Meu Negócio.</p>
            </div>
            
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-8 shadow-sm border border-gray-100">
                <div className="flex text-[#C5A059] mb-4">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                </div>
                <p className="text-gray-600 italic mb-4">"Melhor clínica de estética do Fernão Dias! O atendimento é impecável e os resultados da limpeza de pele foram maravilhosos. Recomendo muito!"</p>
                <p className="font-semibold text-sm uppercase tracking-wide text-[#0A0A0A]">- Cliente Satisfeita</p>
              </div>
              <div className="bg-white p-8 shadow-sm border border-gray-100">
                <div className="flex text-[#C5A059] mb-4">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                </div>
                <p className="text-gray-600 italic mb-4">"Fiz minha maquiagem para um evento e durou a noite toda. Profissionais super atenciosas e ambiente muito agradável."</p>
                <p className="font-semibold text-sm uppercase tracking-wide text-[#0A0A0A]">- Cliente Satisfeita</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REGIÃO ATENDIDA & SEO LOCAL */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif text-[#0A0A0A] mb-4">Atendimento Especializado em Belo Horizonte</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Localizada estrategicamente no bairro <strong>Fernão Dias</strong>, a Estética Alstudio atende clientes de toda a região leste de <strong>Belo Horizonte</strong>, incluindo bairros próximos como Palmares, Cidade Nova, União e Santa Inês. Fácil acesso e conforto para seus tratamentos estéticos.
          </p>
        </div>
      </section>

      {/* FAQ OTIMIZADO PARA SEO (Featured Snippets) */}
      <section id="faq" className="py-24 bg-[#F9F9F9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C5A059] font-serif italic text-xl mb-2 block">Dúvidas Frequentes</span>
            <h2 className="text-4xl font-serif text-[#0A0A0A]">Perguntas e Respostas</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Onde fica a Estética Alstudio?",
                a: "A Estética Alstudio está localizada no bairro Fernão Dias, na região leste de Belo Horizonte - MG. Oferecemos fácil acesso para clientes de toda a cidade."
              },
              {
                q: "Quais serviços de estética corporal vocês oferecem?",
                a: "Oferecemos uma linha completa: drenagem linfática, massagem relaxante, criolipólise, carboxterapia, esfoliação e tratamentos específicos para gordura localizada, celulite, flacidez, estrias e diástase."
              },
              {
                q: "Vocês fazem maquiagem para noivas e eventos?",
                a: "Sim! Somos especialistas em maquiagem profissional. Realizamos maquiagem para noivas, eventos, fotografia, técnica airbrush e até maquiagem artística."
              },
              {
                q: "Como faço para agendar um horário?",
                a: "O agendamento é rápido e prático. Basta clicar no botão de WhatsApp em nosso site para falar diretamente com nossa equipe e escolher o melhor horário."
              }
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white border border-gray-200 p-6 cursor-pointer">
                <summary className="flex justify-between items-center font-semibold text-[#0A0A0A] list-none">
                  {faq.q}
                  <span className="transition group-open:rotate-180 text-[#C5A059]">
                    <ChevronDown size={20} />
                  </span>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO & MAPA */}
      <section className="bg-[#141414] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-24 flex flex-col justify-center">
            <span className="text-[#C5A059] font-serif italic text-xl mb-2 block">Visite-nos</span>
            <h2 className="text-4xl font-serif mb-10">Entre em Contato</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#C5A059] mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold uppercase tracking-widest text-sm mb-1">Endereço</h4>
                  <p className="text-gray-400">Bairro Fernão Dias<br />Belo Horizonte - MG</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="text-[#C5A059] mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold uppercase tracking-widest text-sm mb-1">Telefone / WhatsApp</h4>
                  <p className="text-gray-400">(31) 99999-9999</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="text-[#C5A059] mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold uppercase tracking-widest text-sm mb-1">Horário de Funcionamento</h4>
                  <p className="text-gray-400">Segunda a Sexta: 09:00 às 19:00<br />Sábado: 09:00 às 14:00</p>
                </div>
              </div>
            </div>

            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C5A059] text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-[#0A0A0A] transition-colors inline-block text-center w-full sm:w-auto"
            >
              Agendar via WhatsApp
            </a>
          </div>
          
          <div className="h-[400px] lg:h-auto relative grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {/* Embed Google Maps - Usando uma busca genérica para Fernão Dias BH como placeholder seguro */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15004.81961688192!2d-43.9272!3d-19.8833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa69a00000000001%3A0x0!2sFern%C3%A3o%20Dias%2C%20Belo%20Horizonte%20-%20MG!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de localização Estética Alstudio"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A0A0A] text-gray-400 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-serif text-2xl font-semibold tracking-wider text-white block mb-2">ALSTUDIO</span>
            <p className="text-sm">© {new Date().getFullYear()} Estética Alstudio. Todos os direitos reservados.</p>
          </div>
          
          <div className="flex gap-4">
            <a href="https://www.instagram.com/alstudio_fd/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#C5A059] hover:text-white hover:border-[#C5A059] transition-all">
              <Instagram size={18} />
              <span className="sr-only">Instagram</span>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
