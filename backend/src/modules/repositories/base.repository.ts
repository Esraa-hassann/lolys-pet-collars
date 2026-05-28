
export interface BaseRepository<TCreateInput, TUpdateInput, TOutput> {
  create(data: TCreateInput): Promise<TOutput>;
  findAll(): Promise<TOutput[]>;
  findOne(id: string): Promise<TOutput | null>;
  update(id: string, data: TUpdateInput): Promise<TOutput>;
  delete(id: string): Promise<void>;
}