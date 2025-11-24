import React from 'react';
import { Clock, HeartPulse, Scale, Briefcase } from 'lucide-react';
import { Service, TeamMember, Testimonial } from './types';

export const COLORS = {
  navy: '#0b1a33',
  gold: '#c8a25e',
  goldHover: '#b08d55',
  bgLight: '#f5f5f5',
  textGray: '#6c757d',
  white: '#ffffff'
};

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Direito Previdenciário",
    subtitle: "Justiça para você",
    desc: "Atuamos em todas as questões de Direito Previdenciário como, aposentadoria por tempo de serviço, idade, invalidez, revisões previdenciárias, planejamento, auxilio doença, Benefício de Prestação Continuada (LOAS).",
    icon: <Clock className="w-8 h-8" />
  },
  {
    id: 2,
    title: "Direito Médico",
    subtitle: "A Saúde e o Direito",
    desc: "Também na área social, oferece assessoria a questões relacionadas ao direito à saúde, preventiva ou contenciosa para profissionais da saúde, Hospitais, Planos Médicos e pacientes.",
    icon: <HeartPulse className="w-8 h-8" />
  },
  {
    id: 3,
    title: "Direito Civil",
    subtitle: "Para maioria das causas",
    desc: "O Direito Civil é o Direito da VIDA, próprio para a tutela da maioria dos assuntos relacionados a evento que podem surgir no dia-a-dia. Buscamos soluções possíveis em contratos, direito das coisas, obrigações, família e sucessões.",
    icon: <Scale className="w-8 h-8" />
  },
  {
    id: 4,
    title: "Direito do Trabalho",
    subtitle: "A Justiça na Relação de Emprego",
    desc: "O direito trabalhista é um ramo do direito privado responsável por regular a relação jurídica entre trabalhadores e empregadores. Atuamos na consultoria empresarial contenciosa e preventiva, compliance e clima organizacional.",
    icon: <Briefcase className="w-8 h-8" />
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Dra. Ana Regina",
    role: "Sócia - Previdenciário e Civil",
    oab: "OAB/SP Inscrita",
    bio: "Especialista com vasta experiência em Direito Previdenciário e Família, focada em garantir o melhor benefício para o cliente.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Dr. Arno Klettenberg",
    role: "Sócio - Trabalhista e Empresarial",
    oab: "OAB/SP Inscrito",
    bio: "Atuação destacada em consultoria empresarial e direito do trabalho, com foco em compliance e prevenção de litígios.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Equipe Especializada",
    role: "Corpo Jurídico",
    oab: "OAB/SP",
    bio: "Profissionais experientes nas áreas de Direito Médico, Tributário, Imobiliário, Mediação e Arbitragem.",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=400"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Atendimento qualificado e humano. Me senti muito segura com a Dra. Ana Regina no meu processo de aposentadoria.",
    author: "Maria Helena",
    detail: "Cliente Previdenciário"
  },
  {
    id: 2,
    text: "Profissionais experientes que resolveram uma questão contratual complexa da minha empresa com agilidade.",
    author: "Carlos Eduardo",
    detail: "Empresário - Rio Preto"
  },
  {
    id: 3,
    text: "A equipe da Rossi & Klettenberg foi fundamental na minha causa trabalhista. Recomendo pela transparência.",
    author: "Fernanda Lima",
    detail: "Cliente Trabalhista"
  }
];