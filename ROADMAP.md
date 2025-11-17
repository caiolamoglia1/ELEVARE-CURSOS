# 📋 Roadmap de Desenvolvimento - Elevare LMS

## ✅ Implementado (MVP Base)

### Infraestrutura
- ✅ Configuração Vite + React 18
- ✅ Tailwind CSS com tema customizado
- ✅ Firebase (Auth, Firestore, Storage)
- ✅ Estrutura de pastas organizada
- ✅ PWA configurado

### Autenticação e Segurança
- ✅ AuthContext com multi-tenant
- ✅ Login e Cadastro
- ✅ Regras de segurança Firestore
- ✅ Regras de segurança Storage
- ✅ Proteção de rotas

### Componentes Base
- ✅ Button, Card, Modal
- ✅ Input, Textarea, Select
- ✅ Badge, Avatar, ProgressBar
- ✅ Header e Footer
- ✅ Skeleton loading

### Utilitários
- ✅ Firebase helpers (CRUD completo)
- ✅ Storage helpers (upload de arquivos)
- ✅ Helpers gerais (formatação, validação)
- ✅ Certificados (geração de PDF)

### Hooks Customizados
- ✅ useAuth
- ✅ useCursos
- ✅ useMatricula
- ✅ useProgresso
- ✅ useLocalStorage
- ✅ useDebounce

### Páginas Básicas
- ✅ HomePage com listagem de cursos
- ✅ LoginPage
- ✅ CadastroPage
- ✅ Layout principal com Header/Footer

---

## 🚧 Para Implementar (Próximas Etapas)

### Prioridade ALTA

#### 1. Página de Detalhes do Curso (`/curso/:id`)

Criar arquivo: `src/pages/CursoDetalhes.jsx`

**Features:**
- Hero section com banner e CTA
- Sobre o curso (descrição completa)
- Conteúdo programático (lista de módulos/etapas)
- Informações do instrutor
- Avaliações e comentários
- FAQ
- Botão de matrícula

**Componentes necessários:**
```jsx
// src/components/curso/CursoHero.jsx
// src/components/curso/ConteudoProgramatico.jsx
// src/components/curso/InstrutorInfo.jsx
// src/components/curso/AvaliacoesLista.jsx
// src/components/curso/CursoFAQ.jsx
```

#### 2. Player de Vídeo (`/player/:cursoId`)

Criar arquivo: `src/pages/Player.jsx`

**Layout:**
```
┌──────────────────────────────────────┐
│  [Sidebar Etapas]  [Player]  [Info] │
│                                      │
│  ☑ Etapa 1         ▶ Vídeo   📄 PDF │
│  ☑ Etapa 2                   🔗 Link│
│  ▷ Etapa 3         Controls  📝 Nota│
└──────────────────────────────────────┘
```

**Componentes necessários:**
```jsx
// src/components/player/VideoPlayer.jsx (com Video.js)
// src/components/player/EtapasSidebar.jsx
// src/components/player/RecursosSidebar.jsx
// src/components/player/PlayerControls.jsx
// src/components/player/DescricaoAula.jsx
```

**Features:**
- Player Video.js integrado
- Lista de etapas com progresso
- Marcar aula como completa
- Próxima aula automática
- Materiais de apoio (download)
- Sistema de comentários/dúvidas
- Retomar de onde parou

#### 3. Meus Cursos (`/meus-cursos`)

Criar arquivo: `src/pages/MeusCursos.jsx`

**Features:**
- Abas: Em Andamento, Concluídos, Salvos
- Cards de curso com progresso
- Filtros e busca
- Continuar assistindo (última aula)

**Componentes:**
```jsx
// src/components/aluno/CursoCard.jsx
// src/components/aluno/ProgressoCard.jsx
// src/components/aluno/FiltrosCursos.jsx
```

#### 4. Perfil do Aluno (`/perfil`)

Criar arquivo: `src/pages/Perfil.jsx`

**Features:**
- Editar informações pessoais
- Upload de foto
- Alterar senha
- Preferências de notificação
- Estatísticas pessoais
- Histórico de atividades

#### 5. Certificados

**Features:**
- Galeria de certificados (`/certificados`)
- Download individual
- Compartilhar nas redes
- Validação pública (`/validar-certificado/:codigo`)

**Componentes:**
```jsx
// src/components/aluno/CertificadoCard.jsx
// src/components/aluno/CertificadoModal.jsx
// src/pages/ValidarCertificado.jsx
```

### Prioridade MÉDIA

#### 6. Painel Administrativo (`/admin`)

Estrutura de rotas:
```
/admin
  /dashboard       - KPIs e gráficos
  /cursos          - Gestão de cursos
  /cursos/novo     - Criar curso
  /cursos/:id/edit - Editar curso
  /alunos          - Gestão de alunos
  /instrutores     - Gestão de instrutores
  /estatisticas    - Analytics avançado
```

**Componentes:**
```jsx
// src/components/admin/Dashboard.jsx
// src/components/admin/CursoForm.jsx
// src/components/admin/EtapaForm.jsx
// src/components/admin/AlunosTabela.jsx
// src/components/admin/InstrutoresTabela.jsx
// src/components/admin/Estatisticas.jsx
```

**Features:**
- CRUD completo de cursos
- Upload de vídeos com progress bar
- Gerenciar etapas (drag & drop para reordenar)
- Materiais complementares
- Gestão de matrículas
- Relatórios e gráficos

#### 7. Sistema de Busca Avançada

**Features:**
- Busca global com autocomplete
- Filtros múltiplos
- Ordenação personalizada
- Paginação

#### 8. Sistema de Notificações

**Componentes:**
```jsx
// src/components/common/NotificationCenter.jsx
// src/components/common/NotificationItem.jsx
```

**Features:**
- Notificações in-app
- Badge de não lidas
- Marcar como lida
- Diferentes tipos (info, sucesso, erro)

### Prioridade BAIXA (Fase 2)

#### 9. Avaliações e Comentários

**Features:**
- Avaliar curso (1-5 estrelas)
- Escrever comentário
- Responder avaliações
- Marcar como útil
- Filtrar por nota

#### 10. Dúvidas e Q&A

**Features:**
- Fazer pergunta em uma aula
- Instrutor responder
- Marcar como resolvida
- Upvote em dúvidas

#### 11. Gamificação

**Features:**
- Sistema de pontos/XP
- Badges e conquistas
- Ranking de alunos
- Streaks (dias consecutivos)

#### 12. Social Learning

**Features:**
- Fórum por curso
- Grupos de estudo
- Compartilhar progresso
- Feed de atividades

#### 13. Quizzes e Avaliações

**Features:**
- Questões múltipla escolha
- Banco de questões
- Nota mínima para passar
- Histórico de tentativas

---

## 📁 Estrutura de Arquivos Completa

```
src/
├── components/
│   ├── common/              ✅ COMPLETO
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   ├── Avatar.jsx
│   │   ├── ProgressBar.jsx
│   │   └── Skeleton.jsx
│   │
│   ├── curso/               🚧 IMPLEMENTAR
│   │   ├── CursoCard.jsx
│   │   ├── CursoHero.jsx
│   │   ├── ConteudoProgramatico.jsx
│   │   ├── InstrutorInfo.jsx
│   │   ├── AvaliacoesLista.jsx
│   │   └── CursoFAQ.jsx
│   │
│   ├── player/              🚧 IMPLEMENTAR
│   │   ├── VideoPlayer.jsx
│   │   ├── EtapasSidebar.jsx
│   │   ├── RecursosSidebar.jsx
│   │   └── PlayerControls.jsx
│   │
│   ├── aluno/               🚧 IMPLEMENTAR
│   │   ├── MeusCursos.jsx
│   │   ├── Perfil.jsx
│   │   ├── CertificadoCard.jsx
│   │   └── ProgressoCard.jsx
│   │
│   └── admin/               🚧 IMPLEMENTAR
│       ├── Dashboard.jsx
│       ├── CursoForm.jsx
│       ├── EtapaForm.jsx
│       ├── AlunosTabela.jsx
│       └── Estatisticas.jsx
│
├── pages/                   ✅ PARCIAL
│   ├── Home.jsx             ✅
│   ├── Login.jsx            ✅
│   ├── Cadastro.jsx         ✅
│   ├── CursoDetalhes.jsx    🚧
│   ├── Player.jsx           🚧
│   ├── MeusCursos.jsx       🚧
│   ├── Perfil.jsx           🚧
│   ├── Certificados.jsx     🚧
│   └── admin/               🚧
│       ├── Dashboard.jsx
│       ├── Cursos.jsx
│       └── Alunos.jsx
│
├── hooks/                   ✅ COMPLETO
│   ├── useCursos.js
│   ├── useMatricula.js
│   └── useProgresso.js
│
├── utils/                   ✅ COMPLETO
│   ├── firebase.js
│   ├── firestore.js
│   ├── storage.js
│   ├── certificado.js
│   └── helpers.js
│
├── context/                 ✅ COMPLETO
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
│
├── App.jsx                  ✅ COMPLETO
├── main.jsx                 ✅ COMPLETO
└── index.css                ✅ COMPLETO
```

---

## 🎯 Como Continuar o Desenvolvimento

### Passo 1: Implementar Página de Detalhes do Curso

```jsx
// src/pages/CursoDetalhes.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { useCurso } from '../hooks/useCursos';
import { useMatricula, useMatriculaActions } from '../hooks/useMatricula';

const CursoDetalhes = () => {
  const { id } = useParams();
  const { curso, etapas, loading } = useCurso(id);
  const { matricula } = useMatricula(id);
  const { matricular } = useMatriculaActions();

  // Implementar UI conforme design
};
```

### Passo 2: Implementar Player de Vídeo

```bash
# Instalar Video.js (já está no package.json)
npm install video.js
```

```jsx
// src/components/player/VideoPlayer.jsx
import React, { useEffect, useRef } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';

const VideoPlayer = ({ src, onProgress, onComplete }) => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    if (!playerRef.current && videoRef.current) {
      const player = videojs(videoRef.current, {
        controls: true,
        autoplay: false,
        preload: 'auto',
        fluid: true
      });

      playerRef.current = player;

      // Event listeners
      player.on('timeupdate', () => {
        const current = player.currentTime();
        const duration = player.duration();
        const percent = (current / duration) * 100;
        
        if (onProgress) onProgress(current, duration, percent);
        if (percent >= 90 && onComplete) onComplete();
      });
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  return (
    <div data-vjs-player>
      <video
        ref={videoRef}
        className="video-js vjs-big-play-centered"
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoPlayer;
```

### Passo 3: Implementar Upload de Vídeos (Admin)

```jsx
// Exemplo de upload com progress
const handleVideoUpload = async (file) => {
  const [progress, setProgress] = useState(0);
  
  const url = await uploadVideoAula(
    file,
    escolaId,
    cursoId,
    etapaId,
    (percent) => setProgress(percent)
  );
  
  // Salvar URL no Firestore
};
```

### Passo 4: Implementar Certificados

```jsx
// Ao completar 100% do curso
useEffect(() => {
  if (progresso.percentualCompleto === 100 && !matricula.certificadoId) {
    emitirCertificado();
  }
}, [progresso]);

const emitirCertificado = async () => {
  const certificado = await createCertificado({
    alunoId: userData.id,
    cursoId: curso.id,
    escolaId: userData.escolaId,
    codigoVerificacao: generateCodigoVerificacao()
  });
  
  // Gerar PDF e fazer upload
  const pdfBlob = await gerarCertificadoPDF({
    nomeAluno: userData.nome,
    nomeCurso: curso.titulo,
    // ...
  });
  
  // Upload do PDF para Storage
  const pdfUrl = await uploadFileSimple(pdfBlob, `certificados/${certificado.id}.pdf`);
  
  // Atualizar certificado com URL
  await updateDoc(doc(db, 'certificados', certificado.id), { pdfUrl });
};
```

---

## 🧪 Testing Checklist

### Fluxo do Aluno
- [ ] Cadastro e login
- [ ] Navegar pelo catálogo
- [ ] Ver detalhes do curso
- [ ] Matricular-se em curso gratuito
- [ ] Assistir aula e progresso atualizar
- [ ] Marcar aula como completa
- [ ] Completar 100% e receber certificado
- [ ] Download do certificado

### Fluxo do Admin
- [ ] Login como admin
- [ ] Criar novo curso
- [ ] Upload de thumbnail
- [ ] Adicionar etapas
- [ ] Upload de vídeos
- [ ] Publicar curso
- [ ] Ver estatísticas

### Fluxo do Instrutor
- [ ] Login como instrutor
- [ ] Ver meus cursos
- [ ] Editar conteúdo
- [ ] Responder dúvidas

---

## 📚 Recursos de Aprendizado

### React + Vite
- [React Docs](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)

### Firebase
- [Firestore Data Modeling](https://firebase.google.com/docs/firestore/data-model)
- [Storage Upload Files](https://firebase.google.com/docs/storage/web/upload-files)
- [Authentication](https://firebase.google.com/docs/auth/web/start)

### Video.js
- [Video.js Docs](https://docs.videojs.com/)
- [Plugins](https://videojs.com/plugins/)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Components](https://tailwindui.com/)

---

**Boa sorte no desenvolvimento! 🚀**
