import { Injectable, Logger } from '@nestjs/common';

export interface Donor {
  id?: number;
  name: string;
  group: string;
}

export interface MissingPerson {
  id?: number;
  name: string;
  location: string;
  photo?: string;
  timestamp?: Date;
}

@Injectable()
export class PortalService {
  private readonly logger = new Logger(PortalService.name);
  private donors: Donor[] = [];
  private missingPersons: MissingPerson[] = [];

  getStats() {
    return {
      volunteers: 145 + this.donors.length,
      ambulances: 23,
      shelters: 56,
    };
  }

  registerDonor(data: Donor): Donor {
    const donor = { ...data, id: Date.now() };
    this.donors.push(donor);
    this.logger.log(`New donor registered: ${donor.name} (${donor.group})`);
    return donor;
  }

  reportMissing(data: MissingPerson): MissingPerson {
    const report = { ...data, id: Date.now(), timestamp: new Date() };
    this.missingPersons.unshift(report); // Add to beginning of registry
    this.logger.log(`New missing person report: ${report.name} in ${report.location}`);
    return report;
  }

  getMissingPersons(): MissingPerson[] {
    return this.missingPersons;
  }
}
