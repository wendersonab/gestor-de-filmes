
import { Movie } from '@/types/movie';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Check } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
  isDeleting?: boolean;
}

export function MovieCard({ movie, onEdit, onDelete, isDeleting }: MovieCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-300 shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {movie.nome}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{movie.genero}</p>
        </div>
        {movie.assistido && (
          <div className="ml-2 flex-shrink-0 bg-green-100 rounded-full p-2">
            <Check className="h-4 w-4 text-green-600" />
          </div>
        )}
      </div>

      <div className="mb-4 pb-4 border-t border-gray-300 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-600 mb-1">Nota</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-red-600">{movie.nota}</span>
              <span className="text-sm text-gray-600">/10</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-600 block mb-1">Status</span>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              movie.assistido
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {movie.assistido ? 'Assistido' : 'Não assistido'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          className="flex-1"
          onClick={() => onEdit(movie)}
        >
          <Edit2 className="h-4 w-4 mr-1" />
          Editar
        </Button>
        <Button
          size="sm"
          variant="destructive"
          className="flex-1"
          onClick={() => onDelete(movie.id)}
          disabled={isDeleting}
        >
          <Trash2 className="h-4 w-4 mr-1" />
          Deletar
        </Button>
      </div>
    </div>
  );
}
