# 🎓 Elevare - Plataforma de Cursos Online (LMS)

Plataforma completa de gerenciamento de aprendizado (LMS) com sistema multi-tenant, onde diferentes instituições podem gerenciar seus cursos, alunos e conteúdos de forma isolada e segura.

## 🚀 Tecnologias

- **Frontend**: React 18+ com Vite
- **Estilização**: Tailwind CSS
- **Ícones**: Lucide React
- **Roteamento**: React Router
- **Gráficos**: Recharts
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Vídeo**: Video.js
- **PDF/Certificados**: jsPDF, html2canvas
- **PWA**: Vite Plugin PWA

## 🎨 Design System

### Paleta de Cores
- **Primary**: `#000000` (Preto)
- **Secondary**: `#FFD700` (Amarelo/Dourado)
- **Accent**: `#FDB913` (Amarelo vibrante)
- **Background**: `#0A0A0A` (Preto suave)
- **Surface**: `#1A1A1A` (Cinza escuro)
- **Text Primary**: `#FFFFFF` (Branco)
- **Text Secondary**: `#B0B0B0` (Cinza claro)
- **Success**: `#10B981` (Verde)
- **Error**: `#EF4444` (Vermelho)

## 📋 Funcionalidades

### Tipos de Usuário
- **Admin Master**: Gerencia múltiplas escolas/instituições
- **Admin Escola**: Gerencia cursos, instrutores e alunos
- **Instrutor**: Cria e gerencia seus próprios cursos
- **Aluno**: Acessa cursos matriculados

### Features MVP
- ✅ Autenticação multi-tenant
- ✅ Catálogo de cursos com filtros
- ✅ Página de detalhes do curso
- ✅ Sistema de matrícula
- ✅ Player de vídeo com progresso
- ✅ Lista de etapas/aulas
- ✅ Tracking de progresso
- ✅ Emissão de certificados
- ✅ Painel administrativo
- ✅ Perfil do aluno

## 🛠️ Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas credenciais do Firebase

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── common/         # Componentes reutilizáveis
│   ├── curso/          # Componentes de curso
│   ├── aluno/          # Componentes do aluno
│   └── admin/          # Componentes administrativos
├── pages/              # Páginas da aplicação
├── hooks/              # Custom hooks
├── utils/              # Utilitários e helpers
├── context/            # Context API
└── App.jsx             # Componente principal
```

## 🔐 Segurança Firestore

O projeto inclui regras de segurança robustas para:
- Isolamento multi-tenant (por escola)
- Controle de acesso baseado em roles
- Proteção de dados sensíveis
- Validação de permissões

## 📊 Coleções Firestore

- `escolas` - Dados das instituições
- `usuarios` - Perfis de usuários
- `cursos` - Catálogo de cursos
- `etapas` - Aulas/conteúdos (subcoleção)
- `matriculas` - Matrículas de alunos
- `progresso_aulas` - Tracking detalhado
- `certificados` - Certificados emitidos
- `avaliacoes` - Avaliações de cursos
- `duvidas` - Comentários e Q&A

## 🌐 Internacionalização

Suporte para múltiplos idiomas:
- Português (pt-BR)
- Inglês (en)
- Espanhol (es)

## 📱 PWA

A aplicação é uma Progressive Web App com:
- Funcionalidade offline
- Instalação no dispositivo
- Notificações push
- Cache inteligente

## 🎯 Roadmap

### Fase 2
- [ ] Sistema de avaliações
- [ ] Gamificação (XP, badges, ranking)
- [ ] Fórum e chat
- [ ] Quiz e provas
- [ ] Live classes
- [ ] Marketplace de cursos

### Fase 3
- [ ] Mobile apps (React Native)
- [ ] Analytics avançado
- [ ] Integração pagamentos
- [ ] IA para recomendações

## 📄 Licença

Proprietary - Todos os direitos reservados

## 👥 Contribuição

Para contribuir com o projeto, entre em contato com a equipe de desenvolvimento.

---

Desenvolvido com ❤️ por Elevare Team
