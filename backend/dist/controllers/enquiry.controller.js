"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnquiryController = void 0;
class EnquiryController {
    enquiryService;
    constructor(enquiryService) {
        this.enquiryService = enquiryService;
    }
    create = async (req, res) => {
        await this.enquiryService.submitEnquiry(req.body);
        res.status(201).json({ message: 'Thank you for your enquiry.' });
    };
}
exports.EnquiryController = EnquiryController;
//# sourceMappingURL=enquiry.controller.js.map