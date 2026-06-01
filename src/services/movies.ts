import { supabase } from '@/lib/supabase';
import { Movie, MovieInput } from '@/types/movie';

export const moviesService = {
  async getAll(): Promise<Movie[]> {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching movies:', error);
      throw error;
    }

    return data || [];
  },

  async getById(id: number): Promise<Movie | null> {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('Error fetching movie:', error);
      throw error;
    }

    return data || null;
  },

  async create(movie: MovieInput): Promise<Movie> {
    const { data, error } = await supabase
      .from('movies')
      .insert([movie])
      .select()
      .single();

    if (error) {
      console.error('Error creating movie:', error);
      throw error;
    }

    return data;
  },

  async update(id: number, movie: Partial<MovieInput>): Promise<Movie> {
    const { data, error } = await supabase
      .from('movies')
      .update(movie)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating movie:', error);
      throw error;
    }

    return data;
  },

  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('movies')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting movie:', error);
      throw error;
    }
  },
};
