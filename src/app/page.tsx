export default function Zapt() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-3xl font-extrabold text-orange-500">
              Zapt
            </h1>
            <p className="text-sm text-gray-500">
              Automação inteligente para restaurantes
            </p>
          </div>

          <a
            href="#funcionalidades"
            className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
          >
            Conheça o Zapt
          </a>
        </div>
      </header>

      <section className="bg-orange-50">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mb-6 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
            🤖 Atendimento inteligente para restaurantes
          </div>

          <h2 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Seu restaurante atendendo pedidos pelo{" "}
            <span className="text-orange-500">WhatsApp</span>{" "}
            com inteligência.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            O Zapt automatiza o atendimento, organiza os pedidos e ajuda sua
            equipe a trabalhar de forma mais rápida.
          </p>

          <a
            href="#funcionalidades"
            className="mt-10 inline-block rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg hover:bg-orange-600"
          >
            Conhecer o Zapt
          </a>
        </div>
      </section>

      <section id="funcionalidades" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-bold text-orange-500">
              FUNCIONALIDADES
            </p>

            <h3 className="mt-2 text-4xl font-extrabold">
              Tudo em um só lugar
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Ferramentas para simplificar o atendimento e a operação do seu
              restaurante.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="text-4xl">📱</div>
              <h4 className="mt-5 text-xl font-bold">
                Pedidos pelo WhatsApp
              </h4>
              <p className="mt-3 leading-7 text-gray-600">
                Seus clientes podem fazer pedidos diretamente pelo WhatsApp.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="text-4xl">🤖</div>
              <h4 className="mt-5 text-xl font-bold">
                Atendimento com IA
              </h4>
              <p className="mt-3 leading-7 text-gray-600">
                A inteligência artificial ajuda a atender seus clientes
                automaticamente.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="text-4xl">📦</div>
              <h4 className="mt-5 text-xl font-bold">
                Gestão de pedidos
              </h4>
              <p className="mt-3 leading-7 text-gray-600">
                Receba e acompanhe os pedidos em um painel organizado.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="text-4xl">🖨️</div>
              <h4 className="mt-5 text-xl font-bold">
                Impressão automática
              </h4>
              <p className="mt-3 leading-7 text-gray-600">
                Envie os pedidos para uma impressora térmica.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="text-4xl">📊</div>
              <h4 className="mt-5 text-xl font-bold">
                Painel do restaurante
              </h4>
              <p className="mt-3 leading-7 text-gray-600">
                Produtos, pedidos e informações organizados em um único lugar.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <div className="text-4xl">⚡</div>
              <h4 className="mt-5 text-xl font-bold">
                Mais agilidade
              </h4>
              <p className="mt-3 leading-7 text-gray-600">
                Reduza o trabalho manual e agilize o atendimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-bold text-orange-500">
              COMO FUNCIONA
            </p>

            <h3 className="mt-2 text-4xl font-extrabold">
              Simples para o restaurante
            </h3>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-xl font-bold text-white">
                1
              </div>

              <h4 className="mt-5 text-xl font-bold">
                Cliente chama
              </h4>

              <p className="mt-3 text-gray-600">
                O cliente entra em contato pelo WhatsApp.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-xl font-bold text-white">
                2
              </div>

              <h4 className="mt-5 text-xl font-bold">
                Zapt atende
              </h4>

              <p className="mt-3 text-gray-600">
                A inteligência artificial entende e organiza o pedido.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-xl font-bold text-white">
                3
              </div>

              <h4 className="mt-5 text-xl font-bold">
                Restaurante recebe
              </h4>

              <p className="mt-3 text-gray-600">
                A equipe recebe o pedido no painel e começa a preparar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl bg-orange-500 px-8 py-16 text-center text-white shadow-xl">
          <h3 className="text-4xl font-extrabold">
            Automatize seu restaurante
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-orange-50">
            Conheça o Zapt e transforme a maneira como seu restaurante recebe
            e organiza pedidos.
          </p>
        </div>
      </section>

      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 Zapt. Todos os direitos reservados.
      </footer>
    </main>
  );
}