import { cn } from '@/lib/utils'; // Importa uma função utilitária para combinar classes CSS de forma condicional:cite[1].
import { CircleX, SearchIcon } from 'lucide-react'; // Importa ícones de lupa (Search) e um "X" (CircleX) da biblioteca Lucide:cite[2].
import { useRouter, useSearchParams } from 'next/navigation'; // Importa o hook useRouter do Next.js para acesso à rota e navegação:cite[3].
import { useCallback, useEffect, useRef } from 'react';

export const Search = () => { // Define e exporta o componente funcional Search.
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter(); // Acessa o objeto router, que contém informações da rota atual (como parâmetros de busca) e métodos para navegação:cite[3].
  const searchParams = useSearchParams();
  const query = searchParams?.get('q') ?? '';
  const hasQuery = !!searchParams?.has('q');
  // Função executada quando o formulário é enviado (aperta "Enter")
  const handleSearch = useCallback( // useCallback memoriza a função para que ela não seja recriada a cada render, a menos que [query, router] mudem:cite[4].
    (event: React.FormEvent) => { // event é o objeto de evento do formulário.
      event.preventDefault(); // Impede o comportamento padrão do formulário, que é recarregar a página.
      if (query.trim()) { // Verifica se a query não está vazia (remove espaços em branco).
        // Navega para a página /blog com o termo de busca na URL. encodeURIComponent garante que caracteres especiais sejam codificados:cite[3].
        router.push(`/blog?q=${encodeURIComponent(query)}`);
      }
    },
    [query, router] // Array de dependências do useCallback. A função será recriada se `query` ou `router` mudarem:cite[4].
  );

  // Função executada sempre que o texto no campo de input muda
  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = event.target.value; // Pega o novo valor digitado no campo.
    // Atualiza a URL com a nova busca de forma instantânea, sem recarregar a página.
    router.push(`/blog?q=${encodeURIComponent(newQuery)}`, {
      scroll: false, // Impede a rolagem da página para o topo:cite[3].
    });
  };

  // Função para limpar a busca
  const resetSearch = () => {
    // Navega de volta para /blog, removendo o parâmetro de busca da URL.
    router.push('/blog', { scroll: false });
  };
useEffect(() => {
    if (hasQuery) {
      inputRef.current?.focus();
    }
  }, [hasQuery]);
  // Retorna a interface do usuário (JSX)
  return (
    // Formulário que chama handleSearch ao ser submetido.
    // `group` é uma classe do Tailwind que permite estilizar elementos filhos baseados no estado do pai.
    <form onSubmit={handleSearch} className="relative group w-full md:w-60">
      {/* Ícone de Lupa */}
      <SearchIcon
        // A função `cn` combina classes CSS. A cor do ícone muda para azul se houver texto na busca OU se o formulário estiver em foco.
        className={cn(
          'text-gray-300 absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 group-focus-within:text-blue-300', // Classes base
          query ? ' text-blue-300' : '' // Classe condicional: texto azul se query existir
        )}
      />

      {/* Campo de Input */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Buscar"
        value={query} // O valor do input é controlado pelo estado da URL (query)
        onChange={handleQueryChange} // Chama handleQueryChange a cada tecla pressionada
        // Várias classes do Tailwind para estilização:
        className="w-full h-10 md:w-60 bg-transparent border border-gray-400 pl-9 text-gray-100 rounded-md text-body-sm outline-none transition-all duration-200 focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-300 placeholder:text-gray-300 placeholder:text-body-sm"
      />

      {/* Ícone de "X" para limpar (aparece apenas se houver texto) */}
      {query && ( // Renderiza condicionalmente: só mostra o CircleX se `query` não estiver vazia
        <CircleX 
          className='text-gray-300 absolute w-4 h-4 top-1/2 -translate-y-1/2 right-3'
          onClick={resetSearch} // Chama a função resetSearch quando clicado
        /> 
      )}
    </form>
  );
};