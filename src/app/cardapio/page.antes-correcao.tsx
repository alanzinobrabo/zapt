"use client";

import { useEffect, useState } from "react";

type Produto = {
  id: number;
  restaurantId: number | null;
  name: string;
  description: string | null;
  price: number | string;
  available: boolean;
};

const API_URL = "http://localhost:3001";

export default function CardapioPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState<Produto | null>(null);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [disponivel, setDisponivel] = useState(true);

  async function carregarProdutos() {
    try {
      const resposta = await fetch(`${API_URL}/products`, {
        cache: "no-store",
      });

      const dados = await resposta.json();

      if (dados.success) {
        setProdutos(dados.products || []);
      }
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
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

  function abrirEdicao(produto: Produto) {
    setEditando(produto);
    setNome(produto.name);
    setDescricao(produto.description || "");
    setPreco(String(produto.price));
    setDisponivel(produto.available);
    setModalAberto(true);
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
      const url = editando
        ? `${API_URL}/products/${editando.id}`
        : `${API_URL}/products`;

      const resposta = await fetch(url, {
        method: editando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          restaurantId: 1,
          name: nome.trim(),
          description: descricao.trim() || null,
          price: valor,
          available: disponivel,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok || !dados.success) {
        throw new Error(
          dados.message || "Não foi possível salvar o produto."
        );
      }

      setModalAberto(false);
      await carregarProdutos();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Erro ao salvar produto."
      );
    }
  }

  async function excluirProduto(id: number) {
    const confirmar = confirm(
      "Tem certeza que deseja excluir este produto?"
    );

    if (!confirmar) return;

    try {
      const resposta = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
      });

      const dados = await resposta.json();

      if (!resposta.ok || !dados.success) {
        throw new Error(
          dados.message || "Não foi possível excluir o produto."
        );
      }

      await carregarProdutos();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Erro ao excluir produto."
      );
    }
  }

  async function alternarDisponibilidade(produto: Produto) {
    try {
      const resposta = await fetch(
        `${API_URL}/products/${produto.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            restaurantId: 1,
            name: produto.name,
            description: produto.description,
            price: Number(produto.price),
            available: !produto.available,
          }),
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok || !dados.success) {
        throw new Error(
          dados.message || "Não foi possível alterar a disponibilidade."
        );
      }

      await carregarProdutos();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Erro ao alterar disponibilidade."
      );
    }
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="flex h-16 items-center justify-between bg-white px-6 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            ?? Sabor da Praça
          </h1>

          <p className="text-sm text-gray-500">
            Gerenciamento do cardápio
          </p>
        </div>

        <button
          onClick={abrirNovoProduto}
          className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          ? Novo produto
        </button>
      </header>

      <section className="mx-auto max-w-6xl p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            ?? Cardápio
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Cadastre e gerencie os produtos do restaurante.
          </p>
        </div>

        {carregando ? (
          <div className="rounded-2xl bg-white p-10 text-center text-gray-500 shadow-sm">
            ? Carregando cardápio...
          </div>
        ) : produtos.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <div className="text-5xl">???</div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Nenhum produto cadastrado
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Comece adicionando o primeiro produto.
            </p>

            <button
              onClick={abrirNovoProduto}
              className="mt-5 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white"
            >
              ? Adicionar produto
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <div
                key={produto.id}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                    ??
                  </div>

                  <button
                    onClick={() =>
                      alternarDisponibilidade(produto)
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      produto.available
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {produto.available
                      ? "?? Disponível"
                      : "?? Indisponível"}
                  </button>
                </div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {produto.name}
                </h3>

                <p className="mt-1 min-h-10 text-sm text-gray-500">
                  {produto.description ||
                    "Sem descrição cadastrada."}
                </p>

                <p className="mt-4 text-xl font-bold text-gray-900">
                  ?? R${" "}
                  {Number(produto.price)
                    .toFixed(2)
                    .replace(".", ",")}
                </p>

                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => abrirEdicao(produto)}
                    className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    ?? Editar
                  </button>

                  <button
                    onClick={() => excluirProduto(produto.id)}
                    className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    ???
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editando
                  ? "?? Editar produto"
                  : "? Novo produto"}
              </h2>

              <button
                onClick={() => setModalAberto(false)}
                className="text-xl text-gray-400 hover:text-gray-700"
              >
                ?
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">
                  Nome
                </label>

                <input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: X-Burger"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">
                  Descrição
                </label>

                <textarea
                  value={descricao}
                  onChange={(e) =>
                    setDescricao(e.target.value)
                  }
                  placeholder="Ex.: Hambúrguer artesanal com queijo..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">
                  Preço
                </label>

                <input
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  placeholder="Ex.: 25,90"
                  inputMode="decimal"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-gray-400"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setDisponivel(!disponivel)
                }
                className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                  disponivel
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {disponivel
                  ? "?? Produto disponível"
                  : "?? Produto indisponível"}
              </button>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setModalAberto(false)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700"
              >
                Cancelar
              </button>

              <button
                onClick={salvarProduto}
                className="flex-1 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                ?? Salvar produto
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
