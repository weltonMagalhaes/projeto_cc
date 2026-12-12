const services = [
  {
    icon: "🛁",
    title: "Banho e tosa",
    description: "Banho com produtos suaves e tosa no estilo que o seu pet gosta.",
  },
  {
    icon: "🩺",
    title: "Veterinário",
    description: "Consultas, vacinas e check-ups com profissionais dedicados.",
  },
  {
    icon: "🏡",
    title: "Hotelzinho",
    description: "Hospedagem segura e confortável quando você precisar viajar.",
  },
  {
    icon: "🦴",
    title: "Loja e acessórios",
    description: "Ração, brinquedos, coleiras e tudo que seu pet precisa.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Nossos serviços</h2>
          <p className="mt-4 text-lg text-zinc-600">Tudo em um só lugar para a saúde e a felicidade do seu pet.</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-3 rounded-2xl border border-orange-100 bg-cream p-6 transition-shadow hover:shadow-lg"
            >
              <span aria-hidden="true" className="text-4xl">
                {service.icon}
              </span>
              <h3 className="text-lg font-semibold text-zinc-900">{service.title}</h3>
              <p className="text-sm leading-6 text-zinc-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
