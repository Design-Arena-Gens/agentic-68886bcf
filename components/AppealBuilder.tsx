"use client";

import { useMemo, useState } from "react";

const CAUSE_OPTIONS = [
  {
    id: "desalinhamento",
    label: "Desalinhamento entre feed e site",
    recommendation:
      "Explique como identificou os produtos divergentes, cite o número de SKUs afetados e detalhe a atualização realizada no feed e no CMS."
  },
  {
    id: "politicas",
    label: "Políticas ausentes ou incompletas",
    recommendation:
      "Aponte quais políticas estavam faltando, onde foram inseridas e como garante que sempre estarão atualizadas."
  },
  {
    id: "transparencia",
    label: "Informações institucionais insuficientes",
    recommendation:
      "Detalhe quais dados corporativos foram adicionados, como o usuário consegue contato e como monitora reputação online."
  },
  {
    id: "tecnico",
    label: "Falhas técnicas no site/feed",
    recommendation:
      "Liste bugs corrigidos, ferramentas utilizadas para validar (Tag Assistant, Search Console, etc.) e responsável pela monitoração contínua."
  }
];

export function AppealBuilder() {
  const [causes, setCauses] = useState<string[]>([]);
  const [prevention, setPrevention] = useState("");
  const [owner, setOwner] = useState("");

  const draft = useMemo(() => {
    if (!causes.length || !prevention || !owner) {
      return "";
    }

    const causeBlocks = causes
      .map((causeId) => {
        const cause = CAUSE_OPTIONS.find((option) => option.id === causeId);
        return cause ? `- ${cause.label}: ${cause.recommendation}` : null;
      })
      .filter(Boolean)
      .join("\n");

    return [
      "Resumo da Apelação",
      "",
      "1. Contexto",
      "Identificamos os seguintes pontos que podem ter sido interpretados como deturpação:",
      causeBlocks,
      "",
      "2. Ações corretivas",
      prevention,
      "",
      "3. Governança",
      `Responsável interno: ${owner}. Revisaremos as políticas semanalmente e manteremos canal aberto com o suporte Google até a resolução definitiva.`,
      "",
      "Agradecemos pela oportunidade de revisão e permanecemos à disposição para qualquer evidência adicional."
    ].join("\n");
  }, [causes, prevention, owner]);

  const toggleCause = (id: string) => {
    setCauses((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="space-y-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">
          Construa uma apelação persuasiva
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Combine as causas identificadas e descreva as ações corretivas. O
          rascunho gera um texto pronto para revisão final e envio ao Google.
        </p>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-700">
          Causas raiz enfrentadas
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {CAUSE_OPTIONS.map((option) => {
            const active = causes.includes(option.id);
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => toggleCause(option.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-brand bg-brand-light shadow-md"
                    : "border-gray-200 bg-gray-50 hover:border-brand/50"
                }`}
              >
                <p className="font-semibold text-gray-900">{option.label}</p>
                <p className="mt-2 text-xs text-gray-600">
                  {option.recommendation}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Ações implementadas
          <textarea
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700 outline-none transition hover:border-brand/50 focus:border-brand focus:bg-white"
            rows={4}
            value={prevention}
            onChange={(event) => setPrevention(event.target.value)}
            placeholder="Descreva o que foi corrigido, ferramentas utilizadas, logs gerados e garantias de não reincidência."
          />
        </label>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Responsável pela governança
          <input
            type="text"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700 outline-none transition hover:border-brand/50 focus:border-brand focus:bg-white"
            value={owner}
            onChange={(event) => setOwner(event.target.value)}
            placeholder="Ex: Ana Souza - Gerente de E-commerce"
          />
        </label>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Rascunho final
          <textarea
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700"
            rows={10}
            readOnly
            value={
              draft ||
              "Preencha os campos acima para gerar uma narrativa pronta para a apelação."
            }
          />
        </label>
      </div>
    </div>
  );
}
