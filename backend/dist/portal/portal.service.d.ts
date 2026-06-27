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
export declare class PortalService {
    private readonly logger;
    private donors;
    private missingPersons;
    getStats(): {
        volunteers: number;
        ambulances: number;
        shelters: number;
    };
    registerDonor(data: Donor): Donor;
    reportMissing(data: MissingPerson): MissingPerson;
    getMissingPersons(): MissingPerson[];
}
