# Ativar notificação de email por novo lead

Toda vez que um lead cair no CRM, um email chega em teamdiou@gmail.com
com nome, dados e botão para abrir o CRM — igual ao estilo RD Station.

O código já está implementado em `bot/mailer.js` e `bot/server.js`.
Só falta configurar as variáveis de ambiente no Railway.

---

## Passo 1 — Gerar senha de app no Gmail

Use qualquer conta Gmail que vai enviar os emails (pode criar uma só para isso).

1. Acesse: https://myaccount.google.com/security
2. Ative **Verificação em duas etapas** (obrigatório para senha de app)
3. Pesquise "Senhas de app" na barra de pesquisa da conta
4. Clique em **Gerar** → copie a senha de 16 caracteres gerada

---

## Passo 2 — Adicionar variáveis no Railway

No painel do Railway → seu projeto → aba **Variables**, adicione:

| Variável        | Valor                              |
|-----------------|------------------------------------|
| EMAIL_USER      | o Gmail que vai enviar (ex: bot@teamdiou.com.br) |
| EMAIL_PASS      | a senha de 16 dígitos do passo 1   |
| EMAIL_DESTINO   | teamdiou@gmail.com                 |

---

## Passo 3 — Instalar dependência e fazer deploy

```bash
cd bot
npm install
```

Depois commit + push. O Railway faz o redeploy automaticamente.

---

## Como vai funcionar

- Lead preenche o formulário no site
- Bot dispara o WhatsApp normalmente
- **Ao mesmo tempo**, email chega em teamdiou@gmail.com com:
  - Nome, email, WhatsApp do lead
  - Objetivo, nível, medidas
  - Origem (utm_source, campanha)
  - Botão "Ver lead no CRM"
- Assunto do email: `[leads] Novo lead: João Silva — origem: instagram`

Leads recorrentes (que voltam ao site) **não** disparam novo email.
