import { Controller, Get, Post, Body } from '@nestjs/common';
import { PortalService } from './portal.service';

@Controller('portal')
export class PortalController {
  constructor(private readonly portalService: PortalService) {}

  @Get('stats')
  getStats() {
    return this.portalService.getStats();
  }

  @Post('donor')
  registerDonor(@Body() data: any) {
    return this.portalService.registerDonor(data);
  }

  @Post('missing')
  reportMissing(@Body() data: any) {
    return this.portalService.reportMissing(data);
  }

  @Get('missing')
  getMissing() {
    return this.portalService.getMissingPersons();
  }
}
