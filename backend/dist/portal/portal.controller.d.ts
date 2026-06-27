import { PortalService } from './portal.service';
export declare class PortalController {
    private readonly portalService;
    constructor(portalService: PortalService);
    getStats(): {
        volunteers: number;
        ambulances: number;
        shelters: number;
    };
    registerDonor(data: any): import("./portal.service").Donor;
    reportMissing(data: any): import("./portal.service").MissingPerson;
    getMissing(): import("./portal.service").MissingPerson[];
}
