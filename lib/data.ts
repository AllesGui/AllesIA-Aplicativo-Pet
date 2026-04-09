import { type LucideIcon, Bath, Bone, Stethoscope, Scissors, PawPrint, ShoppingBag, HeartHandshake } from 'lucide-react';

// Tipos para os dados
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  image: { url: string; alt: string; w: number; h: number };
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: { url: string; alt: string; w: number; h: number };
}

// Dados mockados para o pet shop
export const services: Service[] = [
  {
    id: '1',
    name: 'Tosa e Banho',
    description: 'Serviços completos de tosa e banho para manter seu pet limpo e feliz.',
    icon: Bath,
    image: { url: "https://images.pexels.com/photos/6131541/pexels-photo-6131541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Um tosador de animais de estimação apara o pelo de um cão em uma mesa de tosa em um salão profissional.", w: 940, h: 705 }
  },
  {
    id: '2',
    name: 'Tosa Especializada',
    description: 'Estilos de tosa personalizados para a raça e preferência do seu companheiro.',
    icon: Scissors,
    image: { url: "https://images.pexels.com/photos/6131006/pexels-photo-6131006.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Um tosador profissional posa com um Yorkshire Terrier tosado em um moderno salão de tosa.", w: 940, h: 627 }
  },
  {
    id: '3',
    name: 'Consulta Veterinária',
    description: 'Cuidamos da saúde do seu pet com consultas e exames preventivos.',
    icon: Stethoscope,
    image: { url: "https://images.pexels.com/photos/6235111/pexels-photo-6235111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Adorável cão da raça Pomeranian desfrutando de um check-up na clínica veterinária com estetoscópio por perto.", w: 940, h: 627 }
  },
  {
    id: '4',
    name: 'Creche e Hospedagem',
    description: 'Um lugar seguro e divertido para seu pet enquanto você está fora.',
    icon: PawPrint,
    image: { url: "https://images.pexels.com/photos/6131534/pexels-photo-6131534.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Tosador de animais de estimação em um salão manuseando gentilmente um gato na mesa de tosa.", w: 940, h: 627 }
  },
  {
    id: '5',
    name: 'Vacinação',
    description: 'Mantenha seu pet protegido com nosso serviço completo de vacinação.',
    icon: HeartHandshake,
    image: { url: "https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Um veterinário examina um cão da raça Pomeranian usando um estetoscópio em um ambiente clínico.", w: 940, h: 627 }
  },
  {
    id: '6',
    name: 'Adestramento',
    description: 'Aulas de adestramento para um comportamento equilibrado e feliz.',
    icon: Bone,
    image: { url: "https://images.pexels.com/photos/6816841/pexels-photo-6816841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Um Yorkshire Terrier sendo tosado por um profissional com luvas e pente em um salão de tosa para animais de estimação.", w: 940, h: 627 }
  },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Ração Premium para Cães Adultos',
    description: 'Nutrição completa e balanceada para o seu cão adulto.',
    price: 129.90,
    image: { url: "https://images.pexels.com/photos/6816841/pexels-photo-6816841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Ração para cães", w: 940, h: 627 }
  },
  {
    id: 'p2',
    name: 'Brinquedo Interativo para Gatos',
    description: 'Estimule a mente e o corpo do seu gato com este brinquedo divertido.',
    price: 45.50,
    image: { url: "https://images.pexels.com/photos/6131534/pexels-photo-6131534.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Brinquedo para gatos", w: 940, h: 627 }
  },
  {
    id: 'p3',
    name: 'Shampoo Hipoalergênico para Pets',
    description: 'Fórmula suave para peles sensíveis, deixando o pelo macio e brilhante.',
    price: 59.00,
    image: { url: "https://images.pexels.com/photos/6131541/pexels-photo-6131541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Shampoo para pets", w: 940, h: 705 }
  },
  {
    id: 'p4',
    name: 'Coleira Antipulgas e Carrapatos',
    description: 'Proteção eficaz e duradoura contra parasitas indesejados.',
    price: 75.99,
    image: { url: "https://images.pexels.com/photos/6131006/pexels-photo-6131006.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Coleira antipulgas", w: 940, h: 627 }
  },
  {
    id: 'p5',
    name: 'Cama Ortopédica para Pets',
    description: 'Conforto e suporte para o descanso saudável do seu pet.',
    price: 249.90,
    image: { url: "https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Cama ortopédica para pets", w: 940, h: 627 }
  },
  {
    id: 'p6',
    name: 'Petisco Dental para Cães',
    description: 'Ajuda a manter a higiene bucal e o hálito fresco do seu cão.',
    price: 35.00,
    image: { url: "https://images.pexels.com/photos/6235111/pexels-photo-6235111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "Petisco dental", w: 940, h: 627 }
  },
];