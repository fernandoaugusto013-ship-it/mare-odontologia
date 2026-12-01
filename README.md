# Maré Odontologia — landing page (protótipo OdontoFlow)

Site estático de demonstração para validação com a cliente. HTML, CSS e JavaScript puros, sem dependências nem etapa de build.

## Estrutura

- `index.html`: página única
- `styles.css`: estilos (paleta azul-petróleo/verde-água, fonte Inter)
- `app.js`: interações (tela de abertura, vídeo controlado pelo mouse, antes e depois, agendamento de demonstração, perguntas frequentes, aviso de cookies)
- `assets/`: vídeo do banner, capa do vídeo e fotos do antes e depois

## Áreas do sistema (protótipo)

- `paciente/`: Área do Paciente. Entrada por CPF + código no WhatsApp, próxima consulta com confirmação, remarcação, plano de tratamento com aprovação e assinatura, Pix, documentos, ficha de saúde e assistente com IA.
- `admin/`: Área do Admin (OdontoFlow). Painel com alertas da IA, agenda por dentista com risco de falta, pacientes com odontograma por face e evolução com ditado, funil de orçamentos, financeiro, WhatsApp com assistente e configurações (permissões, auditoria, LGPD). Troque o perfil (Gestor, Dentista, Recepção) no topo para ver as permissões.
  - **Imagens do prontuário** (aba Imagens): envio por arrastar, arquivo, câmera ou Ctrl+V; classificação por tipo, data, dente e etapa; filtros e linha do tempo; visualizador com zoom, brilho, contraste e negativo; comparação antes/depois; autorização de divulgação por imagem; arquivar (nunca apagar); foto de perfil. A recepção vê só documentos. Cada acesso vai para o log de auditoria.
  - **Faturamento por perfil** (bruto e líquido): o **gestor** vê o total da clínica e o detalhe por dentista; cada **dentista** vê só o próprio faturamento; a **recepção** não vê totais nem resumos, só o valor de cada atendimento na página **Recebimentos**, onde registra o pagamento (Pix, cartão, dinheiro com troco) ou a guia do plano de saúde. O líquido é igual ao bruto até o gestor definir os descontos em Configurações.
  - **Visual do admin**: fundo tecnológico em tom claro e escuro (`admin/img/`), cartões de vidro translúcido, menu azul-marinho e paleta azul. O botão de lua/sol no topo alterna os tons. Estilos em `admin/theme.css`. A Área do Paciente usa os mesmos fundos misturados com o verde-petróleo/verde-água da marca (`paciente/theme.css`). No tom escuro, as duas áreas recebem o acabamento premium de `assets/premium-dark.css`: vidro mais claro e translúcido, brilho na borda superior, sombra projetada (efeito 3D) e botões em relevo.
  - **Cadastro de novo paciente**: validação de CPF, responsável legal obrigatório para menores, alertas de saúde, convênio, foto, consentimento LGPD, aviso de duplicado e atalho "Salvar e agendar".
  - Na demonstração, imagens e pacientes novos ficam guardados só no navegador (IndexedDB/localStorage). Em produção: Supabase Storage com bucket privado por clínica e links temporários.

Os dados são fictícios e ficam só no navegador (localStorage). Nada é enviado.

## Rodar localmente

Abra `index.html` no navegador, ou sirva a pasta:

```
python3 -m http.server 8000
```

## Publicação

Hospedado no GitHub Pages a partir da branch `main`, pasta raiz.

## Antes de ir ao ar (pendências)

- **CRO da Dra. Hemanuelly Brito:** está como `CRO-PE [nº]` na equipe e no rodapé.
- **Antes e depois:** usa uma foto de demonstração (Yvul, Wikimedia Commons, CC BY-SA 4.0). Trocar por um caso real da clínica, com autorização por escrito do paciente (normas do CFO).
- **Dados fictícios:** endereço, telefones, CNPJ, demais dentistas e avaliações são exemplos.
- **Agendamento e WhatsApp:** são de demonstração. Na versão final, o agendamento grava na agenda do OdontoFlow e o botão do WhatsApp aponta para o número real.
- **Indexação:** a página tem `noindex` para não aparecer no Google durante a validação. Remover essa tag ao publicar de verdade.
