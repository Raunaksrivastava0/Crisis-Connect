"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PortalService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortalService = void 0;
const common_1 = require("@nestjs/common");
let PortalService = PortalService_1 = class PortalService {
    logger = new common_1.Logger(PortalService_1.name);
    donors = [];
    missingPersons = [];
    getStats() {
        return {
            volunteers: 145 + this.donors.length,
            ambulances: 23,
            shelters: 56,
        };
    }
    registerDonor(data) {
        const donor = { ...data, id: Date.now() };
        this.donors.push(donor);
        this.logger.log(`New donor registered: ${donor.name} (${donor.group})`);
        return donor;
    }
    reportMissing(data) {
        const report = { ...data, id: Date.now(), timestamp: new Date() };
        this.missingPersons.unshift(report);
        this.logger.log(`New missing person report: ${report.name} in ${report.location}`);
        return report;
    }
    getMissingPersons() {
        return this.missingPersons;
    }
};
exports.PortalService = PortalService;
exports.PortalService = PortalService = PortalService_1 = __decorate([
    (0, common_1.Injectable)()
], PortalService);
//# sourceMappingURL=portal.service.js.map