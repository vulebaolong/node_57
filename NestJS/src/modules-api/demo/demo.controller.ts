import { Controller, Get } from "@nestjs/common";

@Controller("demo")
export class DemoController {
    @Get("query")
    query() {
        return {
            message: "ok",
            data: "ok"
        }
    }
}