const STEPS = [
  {
    title: "Diagnóstico profundo (Dia 0)",
    items: [
      "Baixe relatórios de problemas em `Produtos > Diagnóstico`",
      "Capture evidências das páginas com divergências e salvaguarde o feed original"
    ]
  },
  {
    title: "Correções estruturais (Dia 1-3)",
    items: [
      "Atualize site, políticas e feed garantindo consistência total",
      "Implemente avisos de transparência: prazo de entrega, canais de suporte e dados da empresa"
    ]
  },
  {
    title: "Validação e QA (Dia 4)",
    items: [
      "Teste checkout completo em dispositivos e navegadores diferentes",
      "Solicite verificação externa rápida (cliente ou parceiro) para confirmar clareza das informações"
    ]
  },
  {
    title: "Montagem do dossiê (Dia 5)",
    items: [
      "Organize prints, logs e planilhas em um drive compartilhável",
      "Escreva resumo objetivo destacando causa raiz, ações executadas e garantia de prevenção"
    ]
  },
  {
    title: "Apelação estratégica (Dia 6)",
    items: [
      "Submeta formulário com narrativa consultiva, anexando links das evidências",
      "Acompanhe respostas no suporte e atualize stakeholders a cada 48h"
    ]
  }
];

export function ActionTimeline() {
  return (
    <ol className="relative space-y-10 border-l-2 border-dashed border-brand/40 pl-6">
      {STEPS.map((step, index) => (
        <li key={step.title}>
          <span className="absolute -left-[13px] mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
            {index + 1}
          </span>
          <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-600">
            {step.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
