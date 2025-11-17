export function Hero() {
  return (
    <header className="bg-gradient-to-br from-brand via-brand-dark to-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-light">
            Merchant Center Expert
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            Resolva deturpações e conquiste aprovações consistentes no Merchant
            Center.
          </h1>
          <p className="mt-6 text-lg text-blue-100">
            Guia completo com diagnóstico automatizado, plano de ação e
            recursos de especialistas para eliminar violações de políticas e
            transformar sua conta em um ativo confiável para o Google Ads.
          </p>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="rounded-2xl border border-white/20 bg-white/5 p-6 backdrop-blur">
            <h3 className="text-xl font-semibold">Pronto para agir</h3>
            <p className="mt-3 text-sm text-blue-100">
              Utilize a checklist dinâmica, gere evidências e acompanhe o status
              do seu processo de reativação.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
            <h3 className="text-xl font-semibold">Baseado em especialistas</h3>
            <p className="mt-3 text-sm text-blue-100">
              Técnicas aplicadas por consultores aprovados, alinhadas às diretrizes
              oficiais do Google e boas práticas de e-commerce.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
