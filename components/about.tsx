const stats = [
  { value: "10+", label: "anos de experiência" },
  { value: "5 mil", label: "pets atendidos" },
  { value: "4,9★", label: "avaliação dos clientes" },
];

export function About() {
  return (
    <section id="sobre" className="bg-cream py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Sobre o PetAmigo</h2>
          <p className="text-lg leading-8 text-zinc-600">
            Somos uma família apaixonada por animais. Desde 2014 cuidamos de cães e gatos da nossa
            vizinhança com atenção, respeito e muito carinho.
          </p>
          <p className="text-lg leading-8 text-zinc-600">
            Cada pet é único, e o nosso atendimento também: conversamos com você antes de qualquer
            serviço para entender as necessidades do seu companheiro.
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm">
              <dt className="order-2 mt-2 text-sm text-zinc-600">{stat.label}</dt>
              <dd className="order-1 text-2xl font-bold text-primary-dark sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
