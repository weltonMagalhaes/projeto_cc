const WHATSAPP_URL = "https://wa.me/5511999999999?text=Oi!%20Quero%20falar%20com%20o%20PetAmigo";

export function Hero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="flex flex-col gap-6 text-center md:text-left">
          <span className="mx-auto w-fit rounded-full bg-secondary-light px-4 py-1 text-sm font-semibold text-secondary-dark md:mx-0">
            Cuidado completo para o seu melhor amigo
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            Seu pet merece carinho de verdade.
          </h1>
          <p className="text-lg leading-8 text-zinc-600">
            Banho, tosa, veterinário e hospedagem com uma equipe que ama animais tanto quanto você.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#contato"
              className="rounded-full bg-primary px-8 py-3 text-center font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Agendar um horário
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-secondary px-8 py-3 text-center font-semibold text-secondary-dark transition-colors hover:bg-secondary-light"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-[3rem] bg-white text-[9rem] shadow-xl shadow-orange-200/60"
        >
          <span className="-mr-6">🐶</span>
          <span className="-ml-6 mt-16">🐱</span>
        </div>
      </div>
    </section>
  );
}
