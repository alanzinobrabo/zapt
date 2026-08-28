"use client";

import { useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

type Produto = {
  id: number;
  restaurantId: number | null;
  name: string;
  description: string | null;
  price: number;
  available: boolean;
};

export default function CardapioPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [editando, setEditando] = useState<Produto | null>(null);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [disponivel, setDisponivel] = useState(true);

  async function carregarProdutos() {
    try {
      setCarregando(true);

      const resposta = await fetch(`${API_URL}/products`, {
        cache: "no-store",
      });

      const data = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          data?.message || "Não foi possível carregar o cardápio."
        );
      }

      const lista = Array.isArray(data)
        ? data
        : Array.isArray(data?.products)
        ? data.products
        : [];

      setProdutos(lista);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Não foi possível carregar o cardápio."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  function abrirNovoProduto() {
    setEditando(null);
    setNome("");
    setDescricao("");
    setPreco("");
    setDisponivel(true);
    setModalAberto(true);
  }

  function abrirEditarProduto(produto: Produto) {
    setEditando(produto);
    setNome(produto.name);
    setDescricao(produto.description || "");
    setPreco(String(produto.price).replace(".", ","));
    setDisponivel(produto.available);
    setModalAberto(true);
  }

  function fecharModal() {
    if (salvando) return;

    setModalAberto(false);
    setEditando(null);
  }

  async function salvarProduto() {
    if (!nome.trim()) {
      alert("Digite o nome do produto.");
      return;
    }

    const valor = Number(preco.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
      alert("Digite um preço válido.");
      return;
    }

    try {
      setSalvando(true);

      const body = {
        restaurantId: editando?.restaurantId || 1,
        name: nome.trim(),
        description: descricao.trim() || null,
        price: valor,
        available: disponivel,
      };

      const url = editando
        ? `${API_URL}/products/${editando.id}`
        : `${API_URL}/products`;

      const resposta = await fetch(url, {
        method: editando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await resposta.json();

      if (!resposta.ok || data?.success === false) {
        throw new Error(
          data?.message || "Erro ao salvar produto."
        );
      }

      setModalAberto(false);
      setEditando(null);

      await carregarProdutos();

      alert(
        editando
          ? "Produto atualizado com sucesso!"
          : "Produto adicionado ao cardápio!"
      );
    } catch (error) {
      console.error("Erro ao salvar produto:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar o produto."
      );
    } finally {
      setSalvando(false);
    }
  }

  async function excluirProduto(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este produto?"
    );

    if (!confirmar) return;

    try {
      const resposta = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
      });

      const data = await resposta.json();

      if (!resposta.ok || data?.success === false) {
        throw new Error(
          data?.message || "Erro ao excluir produto."
        );
      }

      await carregarProdutos();
      alert("Produto excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir produto:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Não foi possível excluir o produto."
      );
    }
  }

  async function alterarDisponibilidade(produto: Produto) {
    try {
      const resposta = await fetch(
        `${API_URL}/products/${produto.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            restaurantId: produto.restaurantId || 1,
            name: produto.name,
            description: produto.description,
            price: Number(produto.price),
            available: !produto.available,
          }),
        }
      );

      const data = await resposta.json();

      if (!resposta.ok || data?.success === false) {
        throw new Error(
          data?.message || "Erro ao alterar disponibilidade."
        );
      }

      await carregarProdutos();
    } catch (error) {
      console.error("Erro ao alterar disponibilidade:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Não foi possível alterar a disponibilidade."
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-gray-900">
      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">

        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-200">
                &#x1F355;
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  Cardápio
                </h1>
                <p className="text-sm text-gray-500">
                  Gerencie os produtos do seu restaurante
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={abrirNovoProduto}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 active:scale-[0.98]"
          >
            <span className="text-lg">&#x2795;</span>
            Novo produto
          </button>
        </header>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 text-2xl">&#x1F37D;&#xFE0F;</div>
            <p className="text-sm text-gray-500">
              Total de produtos
            </p>
            <strong className="text-2xl">
              {produtos.length}
            </strong>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 text-2xl">&#x2705;</div>
            <p className="text-sm text-gray-500">
              Disponíveis
            </p>
            <strong className="text-2xl">
              {produtos.filter((p) => p.available).length}
            </strong>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 text-2xl">&#x1F4B0;</div>
            <p className="text-sm text-gray-500">
              Produtos cadastrados
            </p>
            <strong className="text-2xl">
              {produtos.length}
            </strong>
          </div>
        </div>

        {carregando ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center shadow-sm">
            <div className="mb-3 text-4xl">&#x23F3;</div>
            <p className="font-medium">
              Carregando cardápio...
            </p>
          </div>
        ) : produtos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-14 text-center shadow-sm">
            <div className="mb-4 text-6xl">&#x1F37D;&#xFE0F;</div>

            <h2 className="mb-2 text-xl font-bold">
              Seu cardápio está vazio
            </h2>

            <p className="mx-auto mb-6 max-w-md text-sm text-gray-500">
              Cadastre seu primeiro produto para começar a montar o
              cardápio do restaurante.
            </p>

            <button
              type="button"
              onClick={abrirNovoProduto}
              className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              &#x2795; Adicionar primeiro produto
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {produtos.map((produto) => (
              <article
                key={produto.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between p-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-3xl">
                    &#x1F355;
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      alterarDisponibilidade(produto)
                    }
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      produto.available
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {produto.available
                      ? "&#x2705; Disponível"
                      : "&#x274C; Indisponível"}
                  </button>
                </div>

                <div className="px-5 pb-5">
                  <h2 className="text-lg font-bold">
                    {produto.name}
                  </h2>

                  <p className="mt-2 min-h-[42px] text-sm leading-6 text-gray-500">
                    {produto.description ||
                      "Sem descrição cadastrada."}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <strong className="text-xl text-gray-900">
                      R$ {Number(produto.price).toFixed(2).replace(".", ",")}
                    </strong>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          abrirEditarProduto(produto)
                        }
                        className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-200"
                      >
                        &#x270F;&#xFE0F; Editar
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          excluirProduto(produto.id)
                        }
                        className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                      >
                        &#x1F5D1;&#xFE0F;
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {modalAberto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
              className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    {editando
                      ? "Editar produto"
                      : "Novo produto"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Preencha as informações do produto
                  </p>
                </div>

                <button
                  type="button"
                  onClick={fecharModal}
                  disabled={salvando}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg hover:bg-gray-200"
                >
                  &#x2715;
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Nome do produto
                  </label>

                  <input
                    value={nome}
                    onChange={(e) =>
                      setNome(e.target.value)
                    }
                    placeholder="Ex.: X-Burger"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Descrição
                  </label>

                  <textarea
                    value={descricao}
                    onChange={(e) =>
                      setDescricao(e.target.value)
                    }
                    placeholder="Descreva os ingredientes..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Preço
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">
                      R$
                    </span>

                    <input
                      value={preco}
                      onChange={(e) =>
                        setPreco(e.target.value)
                      }
                      placeholder="0,00"
                      inputMode="decimal"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setDisponivel(!disponivel)
                  }
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${
                    disponivel
                      ? "border-green-200 bg-green-50"
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <div>
                    <strong className="block text-sm">
                      Produto disponível
                    </strong>

                    <span className="text-xs text-gray-500">
                      {disponivel
                        ? "O produto aparecerá para os clientes."
                        : "O produto ficará indisponível."}
                    </span>
                  </div>

                  <div
                    className={`h-6 w-11 rounded-full p-1 transition ${
                      disponivel
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`h-4 w-4 rounded-full bg-white transition ${
                        disponivel
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              </div>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={fecharModal}
                  disabled={salvando}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  onClick={salvarProduto}
                  disabled={salvando}
                  className="flex-1 rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {salvando
                    ? "Salvando..."
                    : editando
                    ? "&#x1F4BE; Salvar alterações"
                    : "&#x2795; Adicionar produto"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
