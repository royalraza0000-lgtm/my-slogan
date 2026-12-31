import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { CallsService } from "./calls.service";

@Controller("calls")
export class CallsController {
  constructor(private readonly calls: CallsService) {}

  @Get()
  list(@Query("limit") limit?: string) {
    if (limit === undefined) {
      return this.calls.list(10);
    }

    if (!/^\\d+$/.test(limit)) {
      throw new BadRequestException("limit must be an integer between 1 and 100");
    }

    const parsedLimit = Number(limit);
    if (!Number.isSafeInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 100) {
      throw new BadRequestException("limit must be an integer between 1 and 100");
    }

    return this.calls.list(parsedLimit);
  }
}
