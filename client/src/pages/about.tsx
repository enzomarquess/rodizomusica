import { Users, Phone, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto py-12 px-6">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4 -ml-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Sobre Nós</h1>
          <p className="text-muted-foreground">
            Conheça a equipe por trás do IndieBeats - sua plataforma de música independente.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Enzo Marques */}
          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="text-primary text-2xl" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Enzo Marques</h2>
                <p className="text-muted-foreground">Desenvolvedor</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <a 
                  href="tel:+5519984021420" 
                  className="text-foreground hover:text-primary transition-colors"
                >
                  19 98402-1420
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a 
                  href="mailto:enzinho.rei.delas@gmail.com" 
                  className="text-foreground hover:text-primary transition-colors"
                >
                  enzinho.rei.delas@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Bruno Romano */}
          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                <Users className="text-accent text-2xl" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Bruno Romano</h2>
                <p className="text-muted-foreground">Desenvolvedor</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <a 
                  href="tel:+5511972387735" 
                  className="text-foreground hover:text-primary transition-colors"
                >
                  11 97238-7735
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a 
                  href="mailto:brunoaromano99@gmail.com" 
                  className="text-foreground hover:text-primary transition-colors"
                >
                  brunoaromano99@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="mt-12 bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold mb-4">Sobre o Projeto</h3>
          <p className="text-muted-foreground leading-relaxed">
            IndieBeats é uma plataforma de streaming de música independente, desenvolvida com 
            tecnologias modernas como Node.js, Express, TypeScript e React. Nossa missão é 
            proporcionar uma experiência simples e intuitiva para descobrir e curtir música 
            independente de qualidade.
          </p>
        </div>
      </div>
    </div>
  );
}