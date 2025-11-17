"use client";

import { useState } from "react";

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  evidence: string;
}

const CHECKLIST: ChecklistItem[] = [
  {
    id: "identidade",
    title: "Identidade e confiança",
    description:
      "CNPJ, razão social, endereço físico e canais de atendimento presentes na home, rodapé e página de contato.",
    evidence: "Captura da página com os dados corporativos visíveis."
  },
  {
    id: "politicas",
    title: "Políticas claras",
    description:
      "Políticas de frete, devolução, reembolso e termos de uso atualizados, linkados no feed e no site.",
    evidence: "Links funcionando e PDFs/HTML exportados."
  },
  {
    id: "checkout",
    title: "Checkout transparente",
    description:
      "Resumo do pedido exibe preço final, frete, impostos, parcelas e formas de pagamento antes da conclusão.",
    evidence: "Vídeo curto ou sequência de prints do fluxo de compra."
  },
  {
    id: "inventario",
    title: "Inventário alinhado",
    description:
      "Feed, landing page e estoque refletem o mesmo preço, disponibilidade e variações (cor, tamanho, SKU).",
    evidence: "Export de planilha do feed apontando colunas atualizadas."
  },
  {
    id: "suporte",
    title: "Suporte ativo",
    description:
      "Respostas públicas em avaliações e Reclame Aqui, com SLA inferior a 48h e plano de follow-up.",
    evidence: "Planilha com URL das reclamações respondidas."
  }
];

export function ComplianceChecklist() {
  const [completed, setCompleted] = useState<string[]>([]);

  const toggle = (id: string) => {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="space-y-4">
      {CHECKLIST.map((item) => {
        const done = completed.includes(item.id);
        return (
          <button
            type="button"
            key={item.id}
            onClick={() => toggle(item.id)}
            className={`w-full rounded-3xl border p-6 text-left transition ${
              done
                ? "border-emerald-400 bg-emerald-50 shadow-lg"
                : "border-gray-200 bg-white hover:border-brand/50"
            }`}
          >
            <div className="flex items-start gap-4">
              <span
                className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                  done
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-gray-300 bg-gray-50 text-gray-400"
                }`}
              >
                {done ? "✓" : "•"}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gray-500">
                  Evidência sugerida
                </p>
                <p className="text-xs text-gray-500">{item.evidence}</p>
              </div>
            </div>
          </button>
        );
      })}
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-5 text-sm text-gray-600">
        Progresso: {completed.length}/{CHECKLIST.length} itens concluídos. Quanto
        maior o percentual, maior a probabilidade de aprovação na apelação.
      </div>
    </div>
  );
}
