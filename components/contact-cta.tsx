const WHATSAPP_URL = "https://wa.me/5511999999999?text=Oi!%20Quero%20agendar%20um%20hor%C3%A1rio";

export function ContactCta() {
  return (
    <section id="contato" className="bg-primary py-20 text-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Pronto para cuidar do seu pet?</h2>
        <p className="text-lg text-orange-50">
          Fale com a gente pelo WhatsApp e agende o próximo atendimento.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-white px-8 py-3 font-semibold text-primary-dark transition-colors hover:bg-orange-50"
        >
          Chamar no WhatsApp
        </a>

        <dl className="grid gap-6 text-sm text-orange-50 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-white">Endereço</dt>
            <dd>Rua das Flores, 123 - Centro</dd>
          </div>
          <div>
            <dt className="font-semibold text-white">Horário</dt>
            <dd>Seg a Sáb, 8h às 19h</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
