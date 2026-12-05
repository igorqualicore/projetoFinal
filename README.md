# Automação de Testes End-to-End com Playwright
## Um Estudo de Caso no Site QAZANDO Shop (automationpratice.com.br)

**Autor:** Igor Santos Carvalho  
**Orientador:** Prof. Dr. Roberto Zanoni  
**Instituição:** Universidade do Vale do Rio dos Sinos (UNISINOS)  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Ano:** 2026

---

## Resumo

Este projeto implementa uma suíte de testes automatizados end-to-end (E2E) utilizando **Playwright** e **TypeScript** para o site de e-commerce QAZANDO Shop (`automationpratice.com.br`), adotado como ambiente de prática após o site original `automationpractice.pl` ficar indisponível. O projeto aplica o padrão **Page Object Model (POM)**, integração com **CI/CD via GitHub Actions** e execução em múltiplos navegadores (Chromium, Firefox e WebKit), demonstrando boas práticas de automação de testes de software.

---

## Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| **Playwright Test** | ^1.40.0 | Framework de automação E2E |
| **TypeScript** | ^5.0.0 | Linguagem com tipagem estática |
| **Node.js** | 16+ | Ambiente de execução |
| **npm** | - | Gerenciador de pacotes |
| **GitHub Actions** | - | Integração contínua (CI/CD) |

**Navegadores suportados:** Chromium · Firefox · WebKit

---

## Estrutura do Projeto

```
projetoFinal/
├── .github/
│   └── workflows/
│       └── playwright.yml        # Pipeline CI/CD (GitHub Actions)
├── tests/                        # Especificações de teste (Test Specs)
│   ├── login.spec.ts             # Cenários de autenticação
│   ├── register.spec.ts          # Cenários de cadastro
│   ├── search.spec.ts            # Cenários de busca de produto
│   ├── cart.spec.ts              # Cenários do carrinho de compras
│   └── checkout.spec.ts          # Cenários de finalização de compra
├── pages/                        # Page Objects (POM)
│   ├── BasePage.ts               # Classe base com métodos comuns
│   ├── HomePage.ts               # Página inicial e navegação
│   ├── LoginPage.ts              # Página de autenticação
│   ├── RegisterPage.ts           # Página de cadastro
│   ├── ProductPage.ts            # Página de detalhes do produto
│   └── CartPage.ts               # Página do carrinho
├── fixtures/
│   └── userData.ts               # Dados de teste centralizados
├── playwright-report/            # Relatórios HTML gerados
├── test-results/                 # Resultados detalhados e traces
├── playwright.config.ts          # Configuração do Playwright
└── tsconfig.json                 # Configuração do TypeScript
```

**Nota sobre a estrutura:** O padrão Page Object Model separa a lógica de teste da interação com a interface, proporcionando maior organização, manutenibilidade e reusabilidade do código.

---

## Pré-requisitos

- Node.js versão 16 ou superior
- npm
- Git

---

## Instalação

**1. Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd projetoFinal
```

**2. Instale as dependências:**
```bash
npm install
```

**3. Instale os navegadores do Playwright:**
```bash
npx playwright install
```

---

## Como Executar os Testes

### Executar todos os testes (modo headless)
```bash
npm test
```

### Executar somente no Chromium (mais rápido)
```bash
npx playwright test --project=chromium
```

### Executar com navegador visível
```bash
npm run test:headed
```

### Executar no modo interativo (UI Mode)
```bash
npm run test:ui
```

### Executar um arquivo de teste específico
```bash
npx playwright test login.spec.ts
npx playwright test cart.spec.ts
```

### Coleta de dados do estudo (5 cenários × 3 execuções, sem retries)
```bash
npx playwright test --project=chromium --grep "Cadastro com sucesso|Login com sucesso|Busca por produto existente|Adicionar produto ao carrinho|Fluxo completo de compra" --repeat-each=3 --retries=0 --workers=1
```

### Visualizar relatório HTML
```bash
npm run report
```

---

## Casos de Teste Implementados

### Login (`login.spec.ts`)
| Cenário | Descrição | Resultado |
|---|---|---|
| Login com sucesso | Credenciais válidas redirecionam para `/my-account` | ✅ Passa |
| Login com falha | Email vazio dispara validação "E-mail inválido." | ✅ Passa |

### Cadastro (`register.spec.ts`)
| Cenário | Descrição | Resultado |
|---|---|---|
| Cadastro com sucesso | Novo usuário criado com email único; valida a mensagem "Cadastro realizado!" e o redirecionamento para `/my-account` | ✅ Passa |

### Busca de Produto (`search.spec.ts`)
| Cenário | Descrição | Resultado |
|---|---|---|
| Busca por produto existente | Pesquisa retorna lista de produtos visível | ✅ Passa |

### Carrinho de Compras (`cart.spec.ts`)
| Cenário | Descrição | Resultado |
|---|---|---|
| Adicionar produto ao carrinho | Produto adicionado, carrinho exibe itens | ✅ Passa |
| Remover produto do carrinho | Item removido, contador de itens reduz | ✅ Passa |

### Finalização de Compra (`checkout.spec.ts`)
| Cenário | Descrição | Resultado |
|---|---|---|
| Fluxo completo de compra | Adiciona produto → cart → checkout `/checkout-one` | ✅ Passa |

**Total: 21/21 testes passando** (7 cenários × 3 navegadores)

---

## Arquitetura — Page Object Model (POM)

O padrão POM é aplicado através de classes TypeScript que encapsulam a interação com cada página:

```typescript
// Exemplo: LoginPage.ts
export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#user');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#btnLogin');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

```typescript
// Exemplo: login.spec.ts (uso do POM no teste)
test('Login com sucesso', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  await homePage.navigateTo('/');
  await homePage.goToLogin();
  await loginPage.login(userData.validUser.email, userData.validUser.password);
  await expect(page).toHaveURL(/my-account/);
});
```

---

## Configuração do Playwright

```typescript
// playwright.config.ts
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 1,
  timeout: 90000,
  workers: process.env.CI ? 1 : 3,
  reporter: 'html',
  use: {
    baseURL: 'https://www.automationpratice.com.br',
    trace: 'on-first-retry',
    actionTimeout: 60000,
    navigationTimeout: 60000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],
});
```

---

## Integração Contínua — GitHub Actions

O pipeline executa os testes automaticamente a cada `push` ou `pull request`, em paralelo nos três navegadores (Chromium, Firefox e WebKit), e publica um relatório HTML para cada um como artefato da execução (aba **Actions** → execução → **Artifacts**):

```yaml
# .github/workflows/playwright.yml (resumido)
name: Testes Playwright - QAZANDO Shop
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-24.04
    strategy:
      fail-fast: false
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci
      - run: npx playwright install --with-deps ${{ matrix.browser }}
      - run: npx playwright test --project=${{ matrix.browser }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report-${{ matrix.browser }}
          path: playwright-report/
```

---

## Dados de Teste

Os dados estão centralizados em `fixtures/userData.ts`:

```typescript
export const userData = {
  validUser: {
    name: 'João Silva',
    email: 'joao.silva@example.com',   // Conta pré-existente para login
    password: 'password123',
  },
  newUser: {
    name: 'Test User',
    email: `test.user.${Date.now()}@example.com`,  // Email único para cadastro
    password: 'Test@123',
  },
  invalidUser: {
    email: '',           // Email vazio → validação HTML5 "E-mail inválido."
    password: 'wrongpassword',
  },
};
```

---

## Contexto Acadêmico

### Mudança de Site

O projeto foi originalmente planejado para o site `automationpractice.pl`. Durante a implementação, o site encontrava-se **indisponível**, sendo necessário migrar para o **QAZANDO Shop** (`automationpratice.com.br`), uma plataforma de e-commerce equivalente amplamente utilizada para estudos de automação de testes no Brasil.

### Decisões Técnicas Relevantes

| Problema Encontrado | Solução Aplicada |
|---|---|
| Site React SPA — navegação client-side lenta no Firefox | `page.goto(href)` direto ao invés de click no link |
| Botão de busca fora do viewport | `searchInput.press('Enter')` para submeter o formulário |
| Botão "Add to Cart" é um `<a>` link, não `<button>` | Seletor `a:has-text("Add To Cart")` |
| Carrinho carrega assincronamente | `waitFor()` antes de contar itens |
| Seletor `.cart-item` inexistente na página `/cart` | `table tbody tr` para linhas da tabela |
| Site aceita qualquer credencial de login | Email vazio força validação HTML5 no teste de falha |
| Email duplicado no cadastro | Email com timestamp garante unicidade |

### Boas Práticas Implementadas

- **Page Object Model (POM):** Separação clara entre lógica de teste e interação com UI
- **Execução multi-navegador:** Compatibilidade com Chromium, Firefox e WebKit
- **Paralelismo:** Execução paralela com `fullyParallel: true`
- **Resiliência:** Retries configurados para lidar com flakiness de rede
- **TypeScript:** Código tipado com `tsconfig.json` otimizado para Playwright/Node.js
- **Fixtures centralizados:** Dados de teste em arquivo único
- **CI/CD:** Pipeline GitHub Actions para execução contínua
- **Relatórios visuais:** HTML Report gerado automaticamente

---

## Comandos Úteis

```bash
# Instalar dependências
npm install

# Instalar navegadores
npx playwright install

# Executar todos os testes
npm test

# Executar apenas Chromium
npx playwright test --project=chromium

# Executar com navegador visível
npm run test:headed

# Modo interativo
npm run test:ui

# Visualizar relatório
npm run report

# Verificar tipos TypeScript
npx tsc --noEmit

# Executar em modo debug
npx playwright test --debug
```

---

## Resultados

```
Running 21 tests using 3 workers

  ✓ [chromium] › login.spec.ts     › Login com sucesso           (3.1s)
  ✓ [chromium] › login.spec.ts     › Login com falha             (10.8s)
  ✓ [chromium] › register.spec.ts  › Cadastro com sucesso        (18.2s)
  ✓ [chromium] › search.spec.ts    › Busca por produto existente  (1.4s)
  ✓ [chromium] › cart.spec.ts      › Adicionar produto ao carrinho (8.4s)
  ✓ [chromium] › cart.spec.ts      › Remover produto do carrinho  (9.5s)
  ✓ [chromium] › checkout.spec.ts  › Fluxo completo de compra    (13.6s)
  ✓ [firefox]  › (todos os cenários)
  ✓ [webkit]   › (todos os cenários)

  21 passed (1.0m)
```

---

## Licença

Este projeto é distribuído sob a licença MIT, desenvolvido como trabalho acadêmico de conclusão de curso no CURSO DE ANÁLISE E DESENVOLVIMENTO DE SISTEMAS — UNISINOS (2026).
