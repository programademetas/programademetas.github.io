// CRIA O GOOGLE FORMS DO DESAFIO 21 DIAS, JÁ LIGADO À PLANILHA DE LEADS
//
// Como usar:
// 1. Abra a planilha "Leads Programa de Metas" > Extensões > Apps Script.
// 2. Clique no "+" ao lado de "Arquivos" > Script. Dê o nome "CriarForms".
// 3. Apague o que estiver no arquivo novo e cole todo este código.
// 4. Troque o link do grupo na linha GRUPO_WHATSAPP (se ainda não tiver, pode rodar assim mesmo e trocar depois no Forms).
// 5. Lá em cima, escolha a função "criarFormsDesafio" e clique em Executar. Autorize quando o Google pedir.
// 6. Abra "Registro de execução": copie os dois links que aparecem e mande para o Claude.
//
// Rode só uma vez. Cada execução cria um Forms novo.

const GRUPO_WHATSAPP = "COLE_AQUI_O_LINK_DO_GRUPO";

function criarFormsDesafio() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();

  const form = FormApp.create("Desafio 21 Dias | Programa de Metas");
  form.setTitle("Desafio 21 Dias | Programa de Metas");
  form.setDescription(
    "Falta pouco para você entrar no Desafio 21 Dias do Prof. Rodrigo Francelino!\n\n" +
    "Responda às perguntas abaixo. Com elas, o desafio é montado com o conteúdo que a turma mais precisa.\n\n" +
    "Ao enviar, aparece o link do grupo do WhatsApp do desafio."
  );
  form.setProgressBar(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false); // não exige login no Google

  const nome = form.addTextItem().setTitle("Nome").setRequired(true);

  const email = form.addTextItem()
    .setTitle("E-mail")
    .setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().setHelpText("Digite um e-mail válido.").build());

  const whats = form.addTextItem()
    .setTitle("WhatsApp (com DDD)")
    .setHelpText("Exemplo: (61) 99999-9999")
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle("O que você espera do Desafio 21 Dias?")
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("Para qual concurso você vai estudar em 2027?")
    .setChoiceValues([
      "SEEDF (Secretaria de Educação do DF)",
      "SES-DF (Secretaria de Saúde do DF)",
      "Ministério da Saúde",
      "Metrô-DF",
      "Banco do Brasil",
      "SEDES/DF"
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle("Quais matérias você mais quer no desafio? (marque até 3)")
    .setChoiceValues([
      "Língua Portuguesa",
      "Raciocínio Lógico e Matemática",
      "Informática",
      "Direito Constitucional",
      "Direito Administrativo",
      "Lei Orgânica do DF (LODF)",
      "LC 840/2011",
      "Legislação do SUS",
      "Realidade do DF"
    ])
    .showOtherOption(true)
    .setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(3).setHelpText("Marque no máximo 3 opções.").build())
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("Quanto tempo por dia você tem para estudar?")
    .setChoiceValues(["Até 1 hora", "De 1 a 2 horas", "De 2 a 3 horas", "Mais de 3 horas"])
    .setRequired(true);

  form.setConfirmationMessage(
    "Pronto! Sua participação no Desafio 21 Dias está confirmada.\n\n" +
    "Agora entre no grupo do WhatsApp do desafio: " + GRUPO_WHATSAPP
  );

  // Respostas caem numa aba nova da planilha de leads
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(3000);
  const aba = planilha.getSheets().find(function (s) {
    const url = s.getFormUrl();
    return url && url.indexOf(form.getId()) !== -1;
  });
  if (aba) aba.setName("Desafio 21 Dias - respostas");

  try { form.setPublished(true); } catch (e) { /* versões antigas do Forms já publicam automaticamente */ }

  // Link com nome, e-mail e WhatsApp pré-preenchidos (a página troca NOME, EMAIL e WHATS pelos dados da pessoa)
  const preenchido = form.createResponse()
    .withItemResponse(nome.createResponse("NOME"))
    .withItemResponse(email.createResponse("EMAIL"))
    .withItemResponse(whats.createResponse("WHATS"))
    .toPrefilledUrl();

  Logger.log("1) Link para editar o Forms (guarde para você): " + form.getEditUrl());
  Logger.log("2) Link pré-preenchido (mande para o Claude): " + preenchido);
}
