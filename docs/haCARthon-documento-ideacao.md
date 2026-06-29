# haCARthon — Documento de Ideação

**Projeto:** CARtilha — Declaração simplificada do CAR com dados abertos
**Desafio:** #3 reposicionado → **#1 — Simplificar o CAR para o usuário, aproveitando bases de dados abertas**
**Equipe:** 1 dev front-end + 1 analista de dados
**Data:** 2026-06-27

> Documento no formato avaliado do haCARthon (10 seções). As seções refletem as decisões
> reais tomadas ao longo da ideação, para manter consistência e coerência.

---

## 1. BRAINSTORM — como a ideia foi escolhida

Começamos olhando os **três desafios** do haCARthon e testando contra a composição do time
(front-end + analista de dados):

- **Desafio #2 (dados geoespaciais):** maximiza o analista, mas exige sensoriamento remoto /
  satélite e basicamente recriaria o MapBiomas. Alto risco, pouco front. Descartado.
- **Desafio #3 (entendimento da legislação):** ótimo para front + IA, mas **subutiliza o
  analista de dados** — vira curadoria de texto jurídico, sem dado pra analisar.
- **Desafio #1 (simplificar com bases abertas):** **único que usa os dois perfis no centro** —
  o analista cruza bases abertas e o front constrói a experiência simplificada.

Ideias iniciais que circularam: (a) só um redesign acessível do wizard; (b) um chatbot de FAQ
sobre legislação; (c) um assistente de IA que traduz o jargão; (d) **autopreenchimento +
diagnóstico ambiental a partir de bases abertas.**

**Ideia escolhida: (d), com (c) embutido.** Venceu porque é a única que (1) ataca a raiz —
o produtor não tem o dado nem entende o jargão; (2) dá papel central aos dois membros; (3)
tem um *demo moment* forte; e (4) conversa direto com o texto do Desafio #1 ("aproveitando
bases de dados abertas… cumprimento do Código Florestal… benefícios individuais e coletivos").

Pressão de viabilidade (rubrica de avaliação de produto, 53/60): a aposta sobrevive; o maior
risco é o chat de IA no tempo de 24h — por isso ele tem plano de degradação.

---

## 2. PROBLEMA — o que queremos resolver

**Problema:** declarar e retificar o CAR é incompreensível e arriscado para o pequeno e médio
produtor rural.

- **Quem enfrenta:** o produtor rural que precisa cadastrar/atualizar seu imóvel no CAR — em
  geral sozinho, pelo celular, sem advogado ou agrônomo ao lado.
- **O que acontece hoje:** o sistema obriga o produtor a *trazer* o conhecimento. Ele precisa
  saber o que é SNCR, SIGEF, CIB, "Reserva Legal Averbada e/ou Aprovada não Averbada" e se sua
  Reserva Legal "está submetida à legislação anterior à Lei nº 12.651/2012" — **sem nenhuma
  explicação na tela**. Campos cinza, jargão jurídico, 7 etapas densas.
- **Consequência:** ou ele paga um despachante, ou preenche errado (gerando irregularidade de
  boa-fé), ou desiste. CAR irregular bloqueia crédito rural e pode gerar multa/embargo.
- **Por que importa:** a maior parte da irregularidade vem de **não-entendimento**, não de má
  intenção. Cadastro errado contamina a base ambiental do país e atrasa a regularização que
  protege florestas e nascentes.

**JTBD:** *"Quando preciso declarar/retificar meu CAR, quero entender e preencher sem errar,
para ficar regular e não perder crédito nem levar multa."*

---

## 3. SOLUÇÃO — o que vamos criar

**CARtilha** inverte a lógica: **o dado vem das bases abertas e o sistema traz o conhecimento.**

O produtor digita **só o CPF**. A partir daí:

1. **Autopreenchimento:** cruzamos bases abertas (SNCR/INCRA, base pública do CAR) e
   preenchemos identificação e dados do imóvel — sem ele digitar jargão.
2. **Diagnóstico ambiental:** um motor calcula a situação do imóvel à luz do **Código
   Florestal** — principalmente o **déficit de Reserva Legal** (percentual exigido por bioma
   × vegetação nativa existente), além de flags de APP e de embargo (IBAMA).
3. **Tradução em linguagem simples:** um assistente de IA explica cada achado e cada termo
   ("o que é Reserva Legal?", "por que falta mata?") em linguagem de leigo, citando a regra.
4. **Declaração simplificada:** mostra o formulário oficial já preenchido para o produtor
   conferir e editar — transparência total.
5. **Benefícios e próximos passos:** o que ele ganha ao regularizar/recuperar.

**Como resolve:** elimina as três barreiras de uma vez — falta do dado (busca na base),
incompreensão do jargão (tradução pela IA) e insegurança jurídica (diagnóstico + caminho).

---

## 4. PÚBLICO-ALVO

**Pequeno e médio produtor rural** — o usuário que declara o próprio CAR.

- Acessa por **celular**, internet instável; baixa familiaridade com termos jurídicos e
  formulários de governo; idade média alta.
- Escolhemos esse público porque é quem **mais sofre** com a complexidade atual e quem o
  Desafio #1 nomeia. É também onde a simplificação gera o maior impacto ambiental agregado:
  são milhões de imóveis cujo cadastro correto sustenta a política florestal.
- **Beneficiários secundários:** órgãos ambientais (base mais limpa e confiável), e a
  coletividade (mais preservação/recuperação efetiva).

---

## 5. IMPACTO

- **Para o produtor:** declara em minutos em vez de horas/despachante; entende o que assina;
  sai do risco de multa/embargo; destrava crédito rural.
- **Para o CAR / órgãos ambientais:** menos erro de boa-fé → base mais acurada → análises de
  conformidade mais confiáveis e menos retrabalho.
- **Para o meio ambiente (coletivo):** ao mostrar o déficit de Reserva Legal de forma clara e
  o caminho de recuperação, a ferramenta **converte cadastro em ação de preservação e
  recuperação florestal** — o objetivo final do programa.
- **Mensurável:** dá pra medir quantos conceitos legais o produtor entendeu por cadastro,
  tempo de preenchimento e % de campos preenchidos automaticamente.

---

## 6. DIFERENCIAL

- **Como é resolvido hoje:** despachante pago, tentativa-e-erro no wizard atual, ou desistência.
- **O que fazemos de diferente:** somos os únicos que **buscam o dado em vez de pedir** e
  **diagnosticam o Código Florestal** (déficit de Reserva Legal calculado), em vez de só
  deixar a tela mais bonita ou responder FAQ. O eixo **10x** é o esforço/entendimento: de
  "horas + jargão + despachante" para **"um CPF + linguagem simples"**.
- **Distinção no hackathon:** a maioria das equipes tende a fazer redesign visual ou chatbot
  genérico; nosso núcleo é dado + diagnóstico legal, que é mais difícil de copiar e mais
  alinhado ao tema (bases abertas + Código Florestal + bem público).

---

## 7. VIABILIDADE

- **Legal:** usamos **bases públicas/abertas** e parâmetros do Código Florestal (Lei
  12.651/2012) — sem dado sensível restrito. Mostramos sempre o formulário para confirmação
  humana (não automatizamos decisão jurídica).
- **Tecnológica:** stack web madura (Next.js + TS), IA via Claude com *tool calling*, dados
  curados em arquivo. O motor de diagnóstico é função pura testável.
- **Operacional (24h):** escopo cortado a **um fluxo redondo** com **2 imóveis de demonstração
  reais curados**. Sem dependência de API de governo ao vivo (principal risco removido). Plano
  de degradação: se o chat de IA não fechar a tempo, caímos para explicações pré-escritas e o
  núcleo (CPF → preenche → diagnostica → benefícios) continua de pé.

---

## 8. IMPLEMENTAÇÃO

**Com todos os recursos disponíveis,** a versão completa (produção) levaria estimadas
**8–12 semanas**, em etapas:

1. **Integração real** com SICAR/SNCR/INCRA e listas de embargo (APIs e contratos de dados).
2. **Camada geoespacial** (polígono do imóvel, APP e Reserva Legal por área, MapBiomas).
3. **Motor de diagnóstico completo** (todas as situações do Código Florestal, PRA/CRA).
4. **Assistente de IA** com voz e cobertura das 7 etapas do wizard.
5. **Acessibilidade WCAG 2.1 AA** auditada e homologação com produtores reais.
6. **Segurança/identidade** (gov.br) e escala.

**No hackathon (24h),** entregamos o passo 3 (recorte Reserva Legal) + passos 1, 3 e 4 em
versão **curada/mock**, suficiente para demonstrar o valor central.

---

## 9. CÓDIGO ABERTO — evolução como Bem Público Digital

A CARtilha nasce para ser **reutilizável**:

- **Núcleo desacoplado:** o motor de diagnóstico (`diagnose()`) é uma biblioteca pura,
  independente de UI e de país — outros estados/órgãos podem plugar suas próprias bases.
- **Parâmetros como configuração:** os percentuais de Reserva Legal por bioma e a biblioteca
  de conceitos ficam em arquivos de dados editáveis — adaptar a outra legislação é trocar
  configuração, não reescrever código.
- **Contrato de dados aberto:** o "contrato JSON do diagnóstico" documenta a interface, então
  qualquer fonte de dado aberta compatível pode alimentar a ferramenta.
- **Licença aberta** (ex.: MIT) e repositório público, com seed de dados de exemplo para que
  outras organizações, estados ou países rodem e adaptem. A camada de tradução por IA é
  agnóstica de provedor (pode usar modelos abertos).

---

## 10. MENTORIA E FEEDBACK DA SOLUÇÃO

> Seção obrigatória — **a preencher após a conversa com o(a) mentor(a).** Estrutura pronta:

- **Nome do(a) mentor(a):** _[preencher]_
- **Resumo do feedback recebido:** _[principais pontos comentados — ex.: viabilidade da fonte
  de dados, risco do diagnóstico jurídico, clareza do demo]_
- **O que a equipe decidiu ajustar/melhorar/repensar:** _[mudanças concretas a partir do
  feedback]_

**Perguntas sugeridas para levar ao mentor (para extrair feedback útil):**
1. O diagnóstico de Reserva Legal a partir de dado tabular é defensável, ou o avaliador vai
   cobrar a camada geoespacial?
2. Quais bases abertas têm o CPF como chave confiável para o autopreenchimento?
3. O que mais impressionaria os avaliadores: o autopreenchimento, o diagnóstico legal, ou a
   tradução do jargão?
