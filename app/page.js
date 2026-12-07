import ConfettiBurst from "./confetti";

export const revalidate =    60;

async function getTotal() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { signal: AbortSignal.timeout(3000) },
    );
    return res.headers.get("x-pagination-total-rows");
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotal();

  return (
    <main>
      <ConfettiBurst />
      <script src="https://example.com/script.js" />
      <h1>Em Construção</h1>
      <p>
        Estamos nesse momento reconstruindo o TabNews, um lugar na internet para
        quem trabalha com tecnologia e precisa consumor conteúdos com valor
        concreto
      </p>
      <div className="total">
        <strong>{total ?? "—"}</strong>
        <span>conteúdos já publicados no TabNews</span>
      </div>
      <a href="https://www.tabnews.com.br">Visitar o TabNews</a>
    </main>
  );
}
