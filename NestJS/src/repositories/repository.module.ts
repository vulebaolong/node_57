import { Global, Module } from "@nestjs/common";
import { ArticleRepository } from "./article.repository.js";

@Global()
@Module({
    providers: [ArticleRepository],
    exports: [ArticleRepository],
})
export class RepositoryModule {}