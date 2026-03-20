# Dan Rammirez - Portefólio Fotográfico | TODO

## Estrutura de Dados
- [x] Schema para projetos fotográficos (nome, descrição, categoria, ordem)
- [x] Schema para fotografias (imagem, título, descrição, projeto_id, ordem)
- [x] Schema para categorias (nome, slug)
- [x] Schema para informações do artista (biografia, foto profissional)
- [x] Schema para serviços de estúdio (nome, descrição, preço)

## API (tRPC Procedures)
- [x] Procedures para CRUD de projetos (criar, listar, atualizar, eliminar)
- [x] Procedures para CRUD de fotografias (criar, listar, atualizar, eliminar)
- [x] Procedures para CRUD de categorias
- [x] Procedures para atualizar informações do artista
- [x] Procedures para listar serviços de estúdio
- [x] Procedures públicas para obter projetos e fotografias (sem autenticação)

## Design Visual & Frontend
- [x] Página inicial com galeria em mosaico elegante
- [x] Página de projeto individual com layout imersivo
- [x] Página 'Sobre' com biografia e foto profissional
- [x] Página de serviços de estúdio
- [x] Página de contacto com formulário e redes sociais
- [x] Transições suaves e animações elegantes
- [x] Layout responsivo (mobile-first)
- [x] Design em preto e branco com acentos elegantes

## Painel de Gestão (CMS)
- [x] Dashboard admin com navegação clara
- [ ] Interface para adicionar/editar/eliminar projetos (básico implementado)
- [ ] Interface para upload e gestão de fotografias
- [x] Interface para editar biografia e foto profissional
- [x] Interface para gerir serviços de estúdio
- [ ] Interface para editar informações de contacto
- [ ] Validação de formulários intuitiva
- [ ] Confirmações visuais de sucesso/erro

## Testes & Validação
- [ ] Testes unitários para procedures
- [ ] Teste manual de fluxo de edição de projeto
- [ ] Teste manual de upload de fotografia
- [ ] Validação de responsividade em dispositivos móveis
- [ ] Teste de performance de carregamento de imagens

## Deployment & Configuração
- [ ] Configurar domínio .art no Namecheap
- [ ] Configurar redirecionamento de email
- [ ] Checkpoint inicial do projeto
- [ ] Apresentação ao utilizador para feedback

---

## Notas de Desenvolvimento
- Usar S3 para armazenar imagens (não local)
- Manter design elegante e minimalista
- Priorizar experiência do utilizador no painel CMS (simplicidade)
- Transições suaves entre páginas
- Otimizar para performance de imagens

## Bugs & Correções
- [x] Corrigir erro de links aninhados (<a> dentro de <a>) - Corrigido em todas as páginas (Home, About, Services, Contact, ProjectDetail, AdminDashboard)
- [x] Corrigir erro "require is not defined" no App.tsx - Substituir require() por importações normais de ES6

## Mudanças Solicitadas
- [x] Mudar tema do website para escuro
- [ ] Configurar domínio danrammirez.art
