"use client";

import { Brain, Scan, Shield, Zap, CheckCircle, Car, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DriveSensePage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-purple-950/20 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,217,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(176,38,255,0.15),transparent_50%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-20 pb-32 md:pt-32 md:pb-40">
          <div className="flex flex-col items-center text-center space-y-8 max-w-5xl mx-auto">
            {/* Logo/Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 backdrop-blur-sm animate-pulse-slow">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Powered by Advanced AI
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                DriveSense
              </span>
            </h1>

            <p className="text-xl md:text-3xl font-light text-gray-300 max-w-3xl leading-relaxed">
              Descubra a <span className="text-cyan-400 font-semibold">verdade</span> sobre qualquer carro com análise de IA futurista
            </p>

            <p className="text-base md:text-lg text-gray-400 max-w-2xl">
              Checklist inteligente pós-compra • Análise automotiva em tempo real • Decisões baseadas em dados
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white border-0 shadow-[0_0_30px_rgba(0,217,255,0.3)] hover:shadow-[0_0_50px_rgba(0,217,255,0.5)] transition-all duration-300 text-lg px-8 py-6"
              >
                Começar Análise Gratuita
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-purple-500/50 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/20 text-white backdrop-blur-sm transition-all duration-300 text-lg px-8 py-6"
              >
                Ver Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-16 w-full max-w-3xl">
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  50K+
                </div>
                <div className="text-sm text-gray-400">Análises Realizadas</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  98%
                </div>
                <div className="text-sm text-gray-400">Precisão da IA</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  24/7
                </div>
                <div className="text-sm text-gray-400">Disponibilidade</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Tecnologia do Futuro
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Análise automotiva revolucionária que revela insights impossíveis de detectar a olho nu
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Feature 1 */}
            <div className="group p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20 hover:border-cyan-400/50 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.2)]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-cyan-400">IA Avançada</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Algoritmos de deep learning analisam milhares de pontos de dados em segundos
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 hover:border-purple-400/50 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(176,38,255,0.2)]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Scan className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-purple-400">Scan Completo</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Escaneamento 360° detecta problemas ocultos e histórico completo do veículo
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 hover:border-blue-400/50 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,153,255,0.2)]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-400">Proteção Total</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Evite fraudes e compras arriscadas com relatórios detalhados e verificados
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group p-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/20 hover:border-pink-400/50 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-pink-400">Resultados Instantâneos</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Análise completa em menos de 60 segundos direto no seu smartphone
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Como Funciona
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Três passos simples para tomar a decisão mais inteligente da sua vida
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-bold shadow-[0_0_40px_rgba(0,217,255,0.4)]">
                  1
                </div>
                <Car className="w-12 h-12 text-cyan-400" />
                <h3 className="text-xl font-semibold text-white">Escaneie o Veículo</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Tire fotos ou insira a placa do carro que deseja analisar
                </p>
              </div>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-cyan-500/50 to-purple-500/50" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-2xl font-bold shadow-[0_0_40px_rgba(176,38,255,0.4)]">
                  2
                </div>
                <Brain className="w-12 h-12 text-purple-400" />
                <h3 className="text-xl font-semibold text-white">IA Analisa Tudo</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Nossa inteligência artificial processa milhares de dados em tempo real
                </p>
              </div>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-500/50 to-cyan-500/50" />
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-2xl font-bold shadow-[0_0_40px_rgba(0,153,255,0.4)]">
                3
              </div>
              <CheckCircle className="w-12 h-12 text-blue-400" />
              <h3 className="text-xl font-semibold text-white">Receba o Relatório</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Relatório completo com checklist inteligente e recomendações personalizadas
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    A Verdade Sobre Seu Carro
                  </span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Não deixe que informações ocultas arruínem seu investimento. DriveSense revela tudo que você precisa saber antes de comprar ou vender.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300">Histórico completo de acidentes e manutenções</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300">Avaliação de mercado em tempo real</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300">Detecção de adulterações e fraudes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300">Checklist pós-compra personalizado</span>
                  </li>
                </ul>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur-sm p-8 flex items-center justify-center">
                  <div className="text-center space-y-6">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_60px_rgba(0,217,255,0.5)]">
                      <Scan className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-2xl font-semibold text-white">
                      Análise Completa em <span className="text-cyan-400">60 Segundos</span>
                    </p>
                  </div>
                </div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-3xl blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8 p-12 rounded-3xl bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-blue-500/10 border border-cyan-500/20 backdrop-blur-sm relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 blur-3xl" />
            
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Entre no Futuro da Análise Automotiva
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Junte-se a milhares de usuários que já descobriram a verdade sobre seus carros
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white border-0 shadow-[0_0_40px_rgba(0,217,255,0.4)] hover:shadow-[0_0_60px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-10 py-7"
                >
                  Começar Agora Grátis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                Sem cartão de crédito • Primeira análise gratuita • Cancelamento a qualquer momento
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-12 border-t border-gray-800">
          <div className="text-center space-y-4">
            <p className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              DriveSense
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 DriveSense. Tecnologia de análise automotiva com IA.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
