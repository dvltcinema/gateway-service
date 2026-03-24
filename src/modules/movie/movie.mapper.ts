import { timestampToISO } from "@dvltcinema/common";

export class MovieMapper {
  static toMovie(entity: any){
    if(!entity.releaseDate) return entity;

    return {
      ...entity,
      releaseDate: timestampToISO(entity.releaseDate)
    }
  }
}