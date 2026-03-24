import { Controller, Get, HttpCode, HttpStatus, Param, Query } from '@nestjs/common';
import { MovieClientGrpc } from "./movie.grpc";
import { GetMoviesRequest } from "./dto";
import { MovieMapper } from "./movie.mapper";

@Controller('movies')
export class MovieController {
  constructor(private readonly movie: MovieClientGrpc) {
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll(@Query() dto: GetMoviesRequest) {
    const { movies } = await this.movie.call("listMovies", dto);
    return Array.isArray(movies) ? movies.map(movie => MovieMapper.toMovie(movie)) : movies;
  }


  @Get(":slug")
  @HttpCode(HttpStatus.OK)
  async getBySlug(@Param("slug") slug: string) {
    const { movie } = await this.movie.call("getMovie", { slug });

    return MovieMapper.toMovie(movie);
  }


}
