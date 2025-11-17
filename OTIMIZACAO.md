# ⚡ Guia de Otimização e Boas Práticas - Elevare LMS

## 🚀 Performance

### 1. Code Splitting e Lazy Loading

```jsx
// App.jsx - Lazy load de páginas
import { lazy, Suspense } from 'react';

const HomePage = lazy(() => import('./pages/Home'));
const CursoDetalhes = lazy(() => import('./pages/CursoDetalhes'));
const Player = lazy(() => import('./pages/Player'));
const AdminPage = lazy(() => import('./pages/admin/Dashboard'));

// Wrapper com Suspense
function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* ... */}
      </Routes>
    </Suspense>
  );
}
```

### 2. Otimização de Imagens

```jsx
// Usar loading="lazy" em imagens
<img 
  src={curso.thumbnail} 
  alt={curso.titulo}
  loading="lazy"
  className="w-full h-48 object-cover"
/>

// Placeholder enquanto carrega
const [imageLoaded, setImageLoaded] = useState(false);

<img 
  src={curso.thumbnail}
  onLoad={() => setImageLoaded(true)}
  className={imageLoaded ? 'opacity-100' : 'opacity-0'}
/>
```

### 3. Virtualização de Listas Longas

```bash
npm install react-window
```

```jsx
import { FixedSizeList } from 'react-window';

const CursosList = ({ cursos }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      <CursoCard curso={cursos[index]} />
    </div>
  );

  return (
    <FixedSizeList
      height={800}
      itemCount={cursos.length}
      itemSize={350}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
};
```

### 4. Memoização

```jsx
import { memo, useMemo, useCallback } from 'react';

// Memoizar componente
const CursoCard = memo(({ curso, onClick }) => {
  return (
    <Card onClick={onClick}>
      {/* ... */}
    </Card>
  );
});

// Memoizar valores calculados
const cursosFiltrados = useMemo(() => {
  return cursos.filter(c => c.categoria === filtro);
}, [cursos, filtro]);

// Memoizar callbacks
const handleClick = useCallback(() => {
  navigate(`/curso/${curso.id}`);
}, [curso.id, navigate]);
```

### 5. Otimizar Consultas Firestore

```javascript
// ❌ Evitar: Buscar todos e filtrar no cliente
const allCursos = await getDocs(collection(db, 'cursos'));
const filtered = allCursos.docs.filter(/* ... */);

// ✅ Fazer: Filtrar no servidor
const q = query(
  collection(db, 'cursos'),
  where('escolaId', '==', escolaId),
  where('ativo', '==', true),
  where('categoria', '==', 'Teologia'),
  orderBy('criadoEm', 'desc'),
  limit(20)
);
const snapshot = await getDocs(q);
```

### 6. Paginação

```javascript
// Implementar cursor-based pagination
const [lastDoc, setLastDoc] = useState(null);

const loadMore = async () => {
  let q = query(
    collection(db, 'cursos'),
    where('escolaId', '==', escolaId),
    orderBy('criadoEm', 'desc'),
    limit(20)
  );

  if (lastDoc) {
    q = query(q, startAfter(lastDoc));
  }

  const snapshot = await getDocs(q);
  setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
  // Append results
};
```

---

## 🔒 Segurança

### 1. Validação no Frontend E Backend

```javascript
// Frontend validation
const validate = (formData) => {
  const errors = {};
  
  if (!formData.titulo || formData.titulo.length < 3) {
    errors.titulo = 'Título deve ter pelo menos 3 caracteres';
  }
  
  if (!formData.preco || formData.preco < 0) {
    errors.preco = 'Preço inválido';
  }
  
  return errors;
};

// Backend (Firestore Rules) também deve validar
```

### 2. Sanitização de Inputs

```bash
npm install dompurify
```

```javascript
import DOMPurify from 'dompurify';

const sanitizedHTML = DOMPurify.sanitize(userInput);
```

### 3. Rate Limiting

```javascript
// Implementar cooldown em ações sensíveis
const [lastAction, setLastAction] = useState(null);

const handleAction = async () => {
  const now = Date.now();
  if (lastAction && now - lastAction < 3000) {
    toast.error('Aguarde alguns segundos');
    return;
  }
  
  setLastAction(now);
  // Executar ação
};
```

### 4. Não Expor Chaves Sensíveis

```javascript
// ❌ NUNCA fazer isso
const SECRET_KEY = 'minha-chave-secreta';

// ✅ Usar variáveis de ambiente
const apiKey = import.meta.env.VITE_API_KEY;

// ✅ Chaves sensíveis devem ficar no backend
// Use Firebase Cloud Functions para operações sensíveis
```

---

## 📱 Responsividade

### 1. Mobile-First

```jsx
// Tailwind: mobile por padrão, depois breakpoints
<div className="
  flex flex-col         /* Mobile: coluna */
  md:flex-row          /* Tablet+: linha */
  lg:space-x-8         /* Desktop: espaçamento */
">
  {/* ... */}
</div>
```

### 2. Touch-Friendly

```css
/* Botões devem ter pelo menos 44x44px */
.btn-touch {
  min-width: 44px;
  min-height: 44px;
  padding: 12px 16px;
}
```

### 3. Viewport Units

```css
/* Altura da tela sem barra de endereços */
.full-height {
  height: 100vh;
  height: 100dvh; /* Dynamic viewport height */
}
```

---

## 🎨 UI/UX

### 1. Loading States

```jsx
// Sempre mostrar feedback visual
{loading ? (
  <SkeletonCard />
) : error ? (
  <ErrorMessage error={error} />
) : cursos.length === 0 ? (
  <EmptyState message="Nenhum curso encontrado" />
) : (
  <CursosList cursos={cursos} />
)}
```

### 2. Error Boundaries

```jsx
// src/components/ErrorBoundary.jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo);
    // Log para serviço de monitoramento
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-page">
          <h1>Algo deu errado</h1>
          <button onClick={() => window.location.reload()}>
            Recarregar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Usar no App.jsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### 3. Transições Suaves

```css
/* Transições em mudanças de estado */
.card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 🧪 Testing

### 1. Unit Tests com Vitest

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

```javascript
// src/utils/__tests__/helpers.test.js
import { describe, it, expect } from 'vitest';
import { formatarMoeda, truncarTexto } from '../helpers';

describe('formatarMoeda', () => {
  it('deve formatar valor em reais', () => {
    expect(formatarMoeda(100)).toBe('R$ 100,00');
  });

  it('deve retornar "Grátis" para valor 0', () => {
    expect(formatarMoeda(0)).toBe('Grátis');
  });
});
```

### 2. Integration Tests

```javascript
// Testar fluxo completo
import { render, screen, fireEvent } from '@testing-library/react';

describe('Login Flow', () => {
  it('deve fazer login com sucesso', async () => {
    render(<LoginPage />);
    
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' }
    });
    
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: 'password123' }
    });
    
    fireEvent.click(screen.getByText('Entrar'));
    
    await screen.findByText('Login realizado com sucesso!');
  });
});
```

---

## 📊 Analytics e Monitoring

### 1. Firebase Analytics

```javascript
import { logEvent } from 'firebase/analytics';
import { analytics } from './utils/firebase';

// Rastrear eventos
logEvent(analytics, 'curso_visualizado', {
  curso_id: curso.id,
  curso_nome: curso.titulo,
  categoria: curso.categoria
});

logEvent(analytics, 'matricula_realizada', {
  curso_id: curso.id,
  valor: curso.preco
});

logEvent(analytics, 'aula_completa', {
  curso_id: curso.id,
  etapa_id: etapa.id,
  progresso: percentual
});
```

### 2. Error Tracking

```bash
npm install @sentry/react
```

```javascript
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  tracesSampleRate: 1.0
});

// Capturar erros manualmente
try {
  // código
} catch (error) {
  Sentry.captureException(error);
}
```

---

## 🌐 SEO

### 1. Meta Tags

```jsx
// Usar react-helmet ou similar
import { Helmet } from 'react-helmet-async';

function CursoDetalhes({ curso }) {
  return (
    <>
      <Helmet>
        <title>{curso.titulo} | Elevare</title>
        <meta name="description" content={curso.descricao} />
        <meta property="og:title" content={curso.titulo} />
        <meta property="og:image" content={curso.thumbnail} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://elevare.com/curso/${curso.id}`} />
      </Helmet>
      {/* ... */}
    </>
  );
}
```

### 2. Structured Data

```jsx
// JSON-LD para cursos
const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": curso.titulo,
  "description": curso.descricao,
  "provider": {
    "@type": "Organization",
    "name": escola.nome
  },
  "offers": {
    "@type": "Offer",
    "price": curso.preco,
    "priceCurrency": "BRL"
  }
};

<script type="application/ld+json">
  {JSON.stringify(courseSchema)}
</script>
```

---

## 🔄 CI/CD

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - run: npm install
      - run: npm run build
      
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: your-project-id
```

---

## 📦 Bundle Size

### Analisar Bundle

```bash
npm install -D rollup-plugin-visualizer
```

```javascript
// vite.config.js
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      filename: 'dist/stats.html'
    })
  ]
});
```

### Reduzir Bundle

```javascript
// Importar apenas o necessário
// ❌ Evitar
import _ from 'lodash';

// ✅ Preferir
import debounce from 'lodash/debounce';

// Ou usar tree-shaking
import { debounce } from 'lodash-es';
```

---

## 🎯 Checklist Final

### Antes de Produção

- [ ] Testar em diferentes navegadores
- [ ] Testar em mobile (iOS e Android)
- [ ] Validar formulários
- [ ] Verificar acessibilidade (WCAG)
- [ ] Otimizar imagens
- [ ] Configurar CDN para assets
- [ ] Implementar cache strategies
- [ ] Configurar HTTPS
- [ ] Adicionar robots.txt e sitemap.xml
- [ ] Configurar domínio personalizado
- [ ] Backup de dados
- [ ] Monitoramento de erros
- [ ] Analytics configurado

### Performance Targets

- [ ] Lighthouse Score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3.5s
- [ ] Total Bundle Size < 500KB

---

**Mantendo a Excelência! 🌟**
