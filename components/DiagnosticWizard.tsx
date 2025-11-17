"use client";

import { useMemo, useState } from "react";

type IssueKey =
  | "informacao"
  | "logistica"
  | "pagamento"
  | "transparencia"
  | "estrutura"
  | "tecnico";

const ISSUE_LIBRARY: Record<
  IssueKey,
  {
    name: string;
    symptoms: string[];
    fixes: string[];
    verification: string[];
  }
> = {
  informacao: {
    name: "Informações do produto",
    symptoms: [
      "O título ou descrição não refletem o que o usuário recebe",
      "Uso de linguagem exagerada ou promessas de performance"
    ],
    fixes: [
      "Alinhe título, descrição e imagens ao produto real",
      "Evite claims não comprovadas e inclua atributos essenciais (marca, variação, quantidade)"
    ],
    verification: [
      "Execute `Diagnóstico > Produtos` no Merchant Center",
      "Compare com a página final e capture screenshots"
    ]
  },
  logistica: {
    name: "Logística e políticas",
    symptoms: [
      "Frete divergente entre site e feed",
      "Prazo de entrega não informado ou inconsistente"
    ],
    fixes: [
      "Atualize regras de frete no Merchant Center para refletir seu checkout",
      "Adicione política de devolução clara e facilmente acessível"
    ],
    verification: [
      "Teste o checkout com diferentes CEPs",
      "Inclua links para políticas no rodapé e no feed"
    ]
  },
  pagamento: {
    name: "Pagamento e garantias",
    symptoms: [
      "Formas de pagamento diferentes entre anúncio e site",
      "Faltam certificados ou selos de segurança visíveis"
    ],
    fixes: [
      "Atualize métodos aceitos na página do produto e no feed",
      "Exiba ícones de certificados SSL, selos de loja confiável e dados da empresa"
    ],
    verification: [
      "Use ferramentas como `Why No Padlock` para validar HTTPS",
      "Salve capturas de tela das páginas atualizadas"
    ]
  },
  transparencia: {
    name: "Transparência da empresa",
    symptoms: [
      "Sem endereço físico, CNPJ ou canais de contato",
      "Reclamações abertas em massa sem resposta"
    ],
    fixes: [
      "Inclua CNPJ, endereço e canais oficiais de atendimento",
      "Responda publicamente reclamações e documente prazos"
    ],
    verification: [
      "Capture prints das novas seções de contato",
      "Monitore reputação no Reclame Aqui e Google Meu Negócio"
    ]
  },
  estrutura: {
    name: "Estrutura do site",
    symptoms: [
      "Conteúdo duplicado ou páginas fantasma",
      "Layout que parece scam ou uso de pop-ups agressivos"
    ],
    fixes: [
      "Remova landing pages com discrepâncias de preço",
      "Implemente layout consistente com identidade visual profissional"
    ],
    verification: [
      "Realize rastreamento com Screaming Frog e exporte relatório",
      "Valide experiência com teste de usabilidade rápido"
    ]
  },
  tecnico: {
    name: "Integridade técnica",
    symptoms: [
      "Feed com GTINs inválidos ou IDs duplicados",
      "Pixel/Tag disparando eventos incorretos"
    ],
    fixes: [
      "Normalize GTINs seguindo a GS1 e elimine duplicidades",
      "Audite tags no Google Tag Assistant e ajuste via GTM"
    ],
    verification: [
      "Execute verificações em `Produtos > Diagnóstico > Problemas`",
      "Registre logs e exporte planilhas do feed revisado"
    ]
  }
};

export function DiagnosticWizard() {
  const [selectedIssues, setSelectedIssues] = useState<IssueKey[]>([]);

  const summary = useMemo(() => {
    if (!selectedIssues.length) {
      return null;
    }

    const fixes = selectedIssues.flatMap(
      (issue) => ISSUE_LIBRARY[issue].fixes
    );
    const verification = selectedIssues.flatMap(
      (issue) => ISSUE_LIBRARY[issue].verification
    );

    return {
      fixes: Array.from(new Set(fixes)),
      verification: Array.from(new Set(verification))
    };
  }, [selectedIssues]);

  const toggleIssue = (issue: IssueKey) => {
    setSelectedIssues((current) =>
      current.includes(issue)
        ? current.filter((item) => item !== issue)
        : [...current, issue]
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
      <div className="space-y-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-gray-900">
          Identifique sinais de deturpação
        </h3>
        <p className="text-sm text-gray-600">
          Marque tudo que acontece na sua conta. O sistema combina boas práticas
          de especialistas e gera uma lista priorizada de correções.
        </p>
        <ul className="space-y-4">
          {Object.entries(ISSUE_LIBRARY).map(([key, issue]) => (
            <li key={key}>
              <button
                type="button"
                className={`w-full rounded-xl border p-4 text-left transition ${
                  selectedIssues.includes(key as IssueKey)
                    ? "border-brand bg-brand-light/60 shadow-inner"
                    : "border-gray-200 hover:border-brand/60"
                }`}
                onClick={() => toggleIssue(key as IssueKey)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">{issue.name}</p>
                    <ul className="mt-2 list-disc pl-5 text-sm text-gray-600">
                      {issue.symptoms.map((symptom) => (
                        <li key={symptom}>{symptom}</li>
                      ))}
                    </ul>
                  </div>
                  <span
                    className={`mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                      selectedIssues.includes(key as IssueKey)
                        ? "bg-brand text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                    aria-hidden
                  >
                    {selectedIssues.includes(key as IssueKey) ? "✓" : "+"}
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-6 rounded-3xl border border-brand/20 bg-brand-light/60 p-6 shadow-sm">
        <div>
          <h3 className="text-xl font-semibold text-brand-dark">
            Plano de correção inteligente
          </h3>
          <p className="mt-2 text-sm text-gray-700">
            Cada ação sugerida é priorizada com base nas políticas do Google e na
            experiência de reativações aprovadas.
          </p>
        </div>

        {summary ? (
          <div className="space-y-8">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
                Correções imediatas
              </h4>
              <ul className="mt-3 space-y-3">
                {summary.fixes.map((fix) => (
                  <li
                    key={fix}
                    className="rounded-xl border border-white/60 bg-white p-3 text-sm leading-relaxed text-gray-700 shadow-sm"
                  >
                    {fix}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
                Evidências para submissão
              </h4>
              <ul className="mt-3 space-y-3">
                {summary.verification.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-white/60 bg-white p-3 text-sm leading-relaxed text-gray-700 shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-xl border border-brand/20 bg-white p-4 text-xs text-gray-600">
              Dica de especialista: salve capturas de tela antes e depois das
              correções, anexando ao formulário de apelação. Demonstra esforço
              proativo e acelera a reanálise manual.
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-brand/40 bg-white/60 p-6 text-center text-sm text-gray-500">
            Selecione pelo menos um sintoma para gerar o plano personalizado.
          </div>
        )}
      </div>
    </div>
  );
}
