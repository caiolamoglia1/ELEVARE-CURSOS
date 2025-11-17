/**
 * Dados placeholder para cursos
 * Usado para demonstração enquanto não há cursos cadastrados no sistema
 */

export const cursosPlaceholder = [
  {
    id: 'placeholder-1',
    titulo: 'Introdução à Programação',
    descricao: 'Aprenda os fundamentos da programação de forma prática e objetiva. Ideal para iniciantes que querem começar na área de tecnologia.',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
    categoria: 'Tecnologia',
    nivel: 'Iniciante',
    duracao: 1200, // em minutos
    preco: 199.90,
    instrutor: {
      nome: 'Carlos Silva',
      avatar: 'https://i.pravatar.cc/150?img=12'
    },
    avaliacaoMedia: 4.8,
    totalAvaliacoes: 245,
    totalAlunos: 1580,
    updatedAt: new Date('2024-11-01')
  },
  {
    id: 'placeholder-2',
    titulo: 'Design Gráfico Completo',
    descricao: 'Domine as ferramentas e técnicas do design gráfico profissional. Aprenda Photoshop, Illustrator e muito mais.',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop',
    categoria: 'Design',
    nivel: 'Intermediário',
    duracao: 2400,
    preco: 349.90,
    instrutor: {
      nome: 'Ana Costa',
      avatar: 'https://i.pravatar.cc/150?img=5'
    },
    avaliacaoMedia: 4.9,
    totalAvaliacoes: 512,
    totalAlunos: 2340,
    updatedAt: new Date('2024-10-28')
  },
  {
    id: 'placeholder-3',
    titulo: 'Marketing Digital na Prática',
    descricao: 'Estratégias comprovadas de marketing digital para alavancar seu negócio online. Redes sociais, SEO, tráfego pago e mais.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    categoria: 'Marketing',
    nivel: 'Iniciante',
    duracao: 1800,
    preco: 249.90,
    instrutor: {
      nome: 'Ricardo Mendes',
      avatar: 'https://i.pravatar.cc/150?img=33'
    },
    avaliacaoMedia: 4.7,
    totalAvaliacoes: 892,
    totalAlunos: 4521,
    updatedAt: new Date('2024-11-10')
  },
  {
    id: 'placeholder-4',
    titulo: 'Excel Avançado para Negócios',
    descricao: 'Transforme dados em insights poderosos. Aprenda fórmulas avançadas, tabelas dinâmicas, macros e automação.',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    categoria: 'Negócios',
    nivel: 'Avançado',
    duracao: 1500,
    preco: 299.90,
    instrutor: {
      nome: 'Paula Oliveira',
      avatar: 'https://i.pravatar.cc/150?img=9'
    },
    avaliacaoMedia: 4.9,
    totalAvaliacoes: 634,
    totalAlunos: 3210,
    updatedAt: new Date('2024-11-05')
  },
  {
    id: 'placeholder-5',
    titulo: 'Fotografia Profissional',
    descricao: 'Da câmera à edição: tudo que você precisa para se tornar um fotógrafo profissional. Teoria, prática e mercado.',
    thumbnail: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop',
    categoria: 'Fotografia',
    nivel: 'Intermediário',
    duracao: 2100,
    preco: 399.90,
    instrutor: {
      nome: 'João Santos',
      avatar: 'https://i.pravatar.cc/150?img=68'
    },
    avaliacaoMedia: 4.8,
    totalAvaliacoes: 421,
    totalAlunos: 1890,
    updatedAt: new Date('2024-10-20')
  },
  {
    id: 'placeholder-6',
    titulo: 'Inglês Fluente em 6 Meses',
    descricao: 'Método comprovado para alcançar a fluência em inglês. Conversação, gramática e vocabulário de forma natural.',
    thumbnail: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=600&fit=crop',
    categoria: 'Idiomas',
    nivel: 'Iniciante',
    duracao: 3600,
    preco: 449.90,
    instrutor: {
      nome: 'Michael Johnson',
      avatar: 'https://i.pravatar.cc/150?img=15'
    },
    avaliacaoMedia: 4.9,
    totalAvaliacoes: 1247,
    totalAlunos: 6890,
    updatedAt: new Date('2024-11-12')
  },
  {
    id: 'placeholder-7',
    titulo: 'Desenvolvimento Web Full Stack',
    descricao: 'Torne-se um desenvolvedor completo. HTML, CSS, JavaScript, React, Node.js e banco de dados.',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
    categoria: 'Tecnologia',
    nivel: 'Intermediário',
    duracao: 4800,
    preco: 599.90,
    instrutor: {
      nome: 'Lucas Ferreira',
      avatar: 'https://i.pravatar.cc/150?img=52'
    },
    avaliacaoMedia: 4.9,
    totalAvaliacoes: 789,
    totalAlunos: 3456,
    updatedAt: new Date('2024-11-08')
  },
  {
    id: 'placeholder-8',
    titulo: 'Finanças Pessoais e Investimentos',
    descricao: 'Organize suas finanças e comece a investir com segurança. Renda fixa, ações, fundos imobiliários e mais.',
    thumbnail: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop',
    categoria: 'Finanças',
    nivel: 'Iniciante',
    duracao: 1200,
    preco: 279.90,
    instrutor: {
      nome: 'Mariana Alves',
      avatar: 'https://i.pravatar.cc/150?img=47'
    },
    avaliacaoMedia: 4.8,
    totalAvaliacoes: 956,
    totalAlunos: 5234,
    updatedAt: new Date('2024-11-14')
  }
];

/**
 * Categorias disponíveis
 */
export const categorias = [
  'Tecnologia',
  'Design',
  'Marketing',
  'Negócios',
  'Fotografia',
  'Idiomas',
  'Finanças',
  'Desenvolvimento Pessoal',
  'Saúde e Bem-estar'
];

/**
 * Níveis de dificuldade
 */
export const niveis = [
  'Iniciante',
  'Intermediário',
  'Avançado'
];
