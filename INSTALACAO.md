# 🚀 Guia de Instalação - Elevare LMS

## Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn
- Conta no Firebase (gratuita)
- Editor de código (VS Code recomendado)

## Passo 1: Instalação das Dependências

```bash
# Navegue até a pasta do projeto
cd "d:\PLATAFORMA DE CURSOS ONLINE"

# Instale as dependências
npm install
```

## Passo 2: Configurar Firebase

### 2.1 Criar Projeto no Firebase Console

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Dê um nome ao projeto (ex: `elevare-lms`)
4. Siga os passos de configuração

### 2.2 Ativar Serviços

#### Authentication
1. No menu lateral, vá em **Authentication** > **Sign-in method**
2. Ative o provedor **Email/Password**

#### Firestore Database
1. Vá em **Firestore Database**
2. Clique em **Criar banco de dados**
3. Escolha **Iniciar no modo de produção**
4. Selecione a localização (prefira `southamerica-east1` para Brasil)

#### Storage
1. Vá em **Storage**
2. Clique em **Começar**
3. Use as regras padrão por enquanto

### 2.3 Obter Credenciais

1. Vá em **Configurações do projeto** (ícone de engrenagem)
2. Em "Seus aplicativos", clique no ícone da Web `</>`
3. Registre seu app com um apelido
4. Copie as credenciais fornecidas

### 2.4 Configurar Variáveis de Ambiente

1. Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

2. Edite o arquivo `.env` e cole suas credenciais do Firebase:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-projeto-id
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_FIREBASE_MEASUREMENT_ID=G-ABC123XYZ
```

## Passo 3: Aplicar Regras de Segurança

### 3.1 Firestore Rules

1. No Firebase Console, vá em **Firestore Database** > **Regras**
2. Copie o conteúdo do arquivo `firestore.rules` do projeto
3. Cole na caixa de regras e clique em **Publicar**

### 3.2 Storage Rules

1. Vá em **Storage** > **Rules**
2. Copie o conteúdo do arquivo `storage.rules` do projeto
3. Cole e clique em **Publicar**

## Passo 4: Criar Dados Iniciais (Opcional)

### 4.1 Criar Escola Padrão

No Firestore, crie manualmente uma coleção `escolas` com este documento:

```json
{
  "id": "default_school",
  "nome": "Elevare",
  "logo": "",
  "dominio": "elevare.com",
  "ativa": true,
  "plano": "premium",
  "tema": {
    "primary": "#000000",
    "secondary": "#FFD700",
    "accent": "#FDB913"
  },
  "configuracoes": {
    "permitirCursosGratuitos": true,
    "emitirCertificados": true,
    "limiteAlunos": 10000
  },
  "criadoEm": [Timestamp atual]
}
```

### 4.2 Criar Primeiro Admin

Depois de criar sua conta via interface:

1. No Firestore, vá na coleção `usuarios`
2. Encontre seu documento (pelo email)
3. Edite e mude:
   - `tipo`: de `"aluno"` para `"admin_escola"`
   - `escolaId`: `"default_school"`

## Passo 5: Iniciar o Projeto

```bash
# Modo desenvolvimento
npm run dev
```

A aplicação estará disponível em: `http://localhost:3000`

## Passo 6: Build para Produção

```bash
# Criar build otimizado
npm run build

# Testar build localmente
npm run preview
```

## Passo 7: Deploy (Opcional)

### Deploy no Firebase Hosting

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login no Firebase
firebase login

# Inicializar projeto
firebase init hosting

# Configurar:
# - Public directory: dist
# - Single-page app: Yes
# - Rewrite all URLs to /index.html: Yes

# Deploy
firebase deploy --only hosting
```

### Deploy no Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Estrutura de Dados Firestore

### Coleções Principais

```
📁 firestore
├── 📄 escolas
│   └── {escolaId}
├── 📄 usuarios
│   └── {userId}
├── 📄 cursos
│   ├── {cursoId}
│   └── 📁 etapas (subcoleção)
│       └── {etapaId}
├── 📄 matriculas
│   └── {matriculaId}
├── 📄 progresso_aulas
│   └── {progressoId}
├── 📄 certificados
│   └── {certId}
├── 📄 avaliacoes
│   └── {avaliacaoId}
└── 📄 duvidas
    └── {duvidaId}
```

## Solução de Problemas Comuns

### Erro: "Firebase config not found"
- Verifique se o arquivo `.env` existe
- Confirme que as variáveis começam com `VITE_`
- Reinicie o servidor de desenvolvimento

### Erro de Permissão no Firestore
- Verifique se as regras foram aplicadas corretamente
- Confirme que o usuário tem `escolaId` definido
- Teste com o Firestore Emulator primeiro

### Vídeos não carregam
- Verifique as regras do Storage
- Confirme que o arquivo foi enviado corretamente
- Use URLs públicas ou implemente autenticação de Storage

### Build falha
- Limpe o cache: `npm run clean` (ou delete `node_modules` e `dist`)
- Reinstale dependências: `npm install`
- Verifique erros de TypeScript/ESLint

## Scripts Úteis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview da build
npm run preview

# Lint
npm run lint

# Limpar cache
rm -rf node_modules dist .vite
npm install
```

## Próximos Passos

1. ✅ Personalize o tema da escola em `tailwind.config.js`
2. ✅ Adicione cursos de exemplo via painel admin
3. ✅ Configure email templates no Firebase (Password Reset, etc)
4. ✅ Configure Analytics e monitoring
5. ✅ Implemente sistema de pagamentos (Stripe/Mercado Pago)
6. ✅ Adicione mais idiomas (i18n)

## Recursos Adicionais

- [Documentação Firebase](https://firebase.google.com/docs)
- [Documentação React](https://react.dev/)
- [Documentação Vite](https://vitejs.dev/)
- [Documentação Tailwind CSS](https://tailwindcss.com/)

## Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Consulte a documentação do Firebase
- Entre em contato com o suporte

---

**Desenvolvido com ❤️ por Elevare Team**
