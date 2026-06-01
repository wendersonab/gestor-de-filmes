import { useState, useEffect } from 'react';
import { Movie, MovieInput } from '@/types/movie';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { moviesService } from '@/services/movies';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface MovieFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movie?: Movie | null;
  onSuccess: () => void;
}

export function MovieForm({
  open,
  onOpenChange,
  movie,
  onSuccess,
}: MovieFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<MovieInput>({
    nome: movie?.nome || '',
    genero: movie?.genero || '',
    nota: movie?.nota || 5,
    assistido: movie?.assistido || false,
  });

  useEffect(() => {
    if (movie) {
      setFormData({
        nome: movie.nome,
        genero: movie.genero,
        nota: movie.nota,
        assistido: movie.assistido,
      });
    } else {
      setFormData({
        nome: '',
        genero: '',
        nota: 5,
        assistido: false,
      });
    }
  }, [movie, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'nota' ? Math.max(0, Math.min(10, parseInt(value) || 0)) : value,
    }));
  };

  const handleSwitchChange = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      assistido: checked,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome.trim() || !formData.genero.trim()) {
      toast.error('Nome e gênero são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      if (movie) {
        await moviesService.update(movie.id, formData);
        toast.success('Filme atualizado com sucesso!');
      } else {
        await moviesService.create(formData);
        toast.success('Filme adicionado com sucesso!');
      }
      onOpenChange(false);
      onSuccess();
    } catch (error) {
      toast.error('Erro ao salvar filme. Tente novamente.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{movie ? 'Editar Filme' : 'Adicionar Novo Filme'}</DialogTitle>
          <DialogDescription>
            {movie
              ? 'Atualize as informações do filme'
              : 'Preencha os detalhes do novo filme'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome do Filme *</Label>
            <Input
              id="nome"
              name="nome"
              placeholder="Digite o nome do filme"
              value={formData.nome}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="genero">Gênero *</Label>
            <Input
              id="genero"
              name="genero"
              placeholder="Ex: Drama, Ação, Comédia"
              value={formData.genero}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="nota">Nota (0-10)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="nota"
                name="nota"
                type="number"
                min="0"
                max="10"
                placeholder="5"
                value={formData.nota}
                onChange={handleChange}
                disabled={loading}
                className="max-w-[100px]"
              />
              <span className="text-sm text-muted-foreground">/ 10</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 pt-2">
            <Switch
              id="assistido"
              checked={formData.assistido}
              onCheckedChange={handleSwitchChange}
              disabled={loading}
            />
            <Label htmlFor="assistido" className="cursor-pointer">
              {formData.assistido ? '✓ Já assistido' : 'Ainda não assistido'}
            </Label>
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {movie ? 'Atualizar' : 'Adicionar'} Filme
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
