import { useState, useEffect } from 'react';
import { Movie } from '@/types/movie';
import { moviesService } from '@/services/movies';
import { MovieCard } from '@/components/MovieCard';
import { MovieForm } from '@/components/MovieForm';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Plus, Loader2, Film } from 'lucide-react';

export function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const data = await moviesService.getAll();
      setMovies(data);
    } catch (error) {
      toast.error('Erro ao carregar filmes');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const handleAddMovie = () => {
    setSelectedMovie(null);
    setFormOpen(true);
  };

  const handleEditMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    setFormOpen(true);
  };

  const handleDeleteMovie = async (id: number) => {
    if (!confirm('Tem certeza que deseja deletar este filme?')) {
      return;
    }

    try {
      setDeleting(id);
      await moviesService.delete(id);
      toast.success('Filme deletado com sucesso!');
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch (error) {
      toast.error('Erro ao deletar filme');
      console.error(error);
    } finally {
      setDeleting(null);
    }
  };

  const handleFormSuccess = () => {
    loadMovies();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 rounded-lg p-2">
                <Film className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">Meus Filmes</h1>
            </div>
            <Button onClick={handleAddMovie} size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              Adicionar Filme
            </Button>
          </div>
          <p className="text-gray-600">
            Gerencie sua coleção de filmes
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-red-600 mb-4" />
            <p className="text-gray-600">Carregando filmes...</p>
          </div>
        ) : movies.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-lg border border-gray-300 p-12 text-center">
            <div className="bg-gray-200 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Film className="h-8 w-8 text-gray-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum filme adicionado
            </h2>
            <p className="text-gray-600 mb-6">
              Comece adicionando seus filmes favoritos à sua coleção
            </p>
            <Button onClick={handleAddMovie} size="lg">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Primeiro Filme
            </Button>
          </div>
        ) : (
          /* Movies Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onEdit={handleEditMovie}
                onDelete={handleDeleteMovie}
                isDeleting={deleting === movie.id}
              />
            ))}
          </div>
        )}

        {/* Stats Footer */}
        {movies.length > 0 && (
          <div className="mt-12 bg-white rounded-lg border border-gray-300 shadow-sm p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total de Filmes</p>
                <p className="text-3xl font-bold text-gray-900">{movies.length}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Assistidos</p>
                <p className="text-3xl font-bold text-green-600">
                  {movies.filter((m) => m.assistido).length}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Nota Média</p>
                <p className="text-3xl font-bold text-red-600">
                  {(
                    movies.reduce((sum, m) => sum + m.nota, 0) / movies.length
                  ).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Form Dialog */}
      <MovieForm
        open={formOpen}
        onOpenChange={setFormOpen}
        movie={selectedMovie}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
}
