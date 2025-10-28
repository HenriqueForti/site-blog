'use client'
import { Search } from "@/components/search"; // Importa o componente de busca que acabamos de ver.
import { PostCard } from "./components/post-card";
import { PostGridCard } from "./components/post-grid-card";
import { Post } from "contentlayer/generated";
import { Inbox } from 'lucide-react';
import { useSearchParams } from "next/navigation";

export type BlogListProps = {
  posts: Post[];
}

export function BlogList({ posts }: BlogListProps) { // Define e exporta o componente funcional BlogList.
  const searchParams = useSearchParams();
  const query = searchParams?.get('q') ?? '';
  // Define o título da página de forma condicional:
  // Se houver uma busca (query), mostra os resultados. Se não, mostra um título padrão.
  const pageTitle = query ? `Resultados de busca para "${query}"` : 'Dicas e estratégias para impulsionar seu negócio';

  const postsList = query
    ? posts.filter((post) =>
        post.title.toLocaleLowerCase()?.includes(query.toLocaleLowerCase())
      )
    : posts;

  const hasPosts = postsList.length > 0;
  return (
    <div className="flex flex-col py-24 flex-grow h-full">
      <header className="pb-14">
        <div className="container space-y-6 flex flex-col items-start justify-between md:flex-row md:items-end lg:items-end">
          <div className="flex flex-col gap-4 md:px-0">
            {/* TAG */}
            <span className="text-body-tag text-cyan-100 w-fit rounded-md text-center md:text-left py-2 px-4 bg-cyan-300">
              BLOG
            </span>

            {/* Título */}
            <h1 className="text-balance text-start md:text-left text-heading-lg md:text-heading-xl max-w-2xl text-gray-100">
              {pageTitle} {/* Renderiza o título condicional aqui */}
            </h1>
          </div>

          {/* Componente de Busca */}
          <Search /> {/* Renderiza a barra de busca que criamos */}

        </div>
      </header>
      
      {/* Listagem de posts */}

      {hasPosts && (
        <PostGridCard>
          {postsList.map((post) => (
            <PostCard
              key={post._id}
              title={post.title}
              description={post.description}
              date={new Date(post.date).toLocaleDateString('pt-BR')}
              slug={post.slug}
              image={post.image}
              author={{
                avatar: post.author.avatar,
                name: post.author.name,
              }}
            />
          ))}
        </PostGridCard>
      )}

      {!hasPosts && (
        <div className="container px-8">
          <div className="flex flex-col items-center justify-center gap-8 border-dashed border-2 border-gray-300 p-8 md:p-12 rounded-lg">
            <Inbox className="h-12 w-12 text-cyan-100" />

            <p className="text-gray-100 text-center">Nenhum post encontrado.</p>
          </div>
        </div>
      )}
        
        </div>
  );
}