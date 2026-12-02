import { Request, Response } from 'express';
import { EnquiryService } from '../services/enquiry.service';
import { EnquiryInput } from '../types/enquiry';

export class EnquiryController {
  constructor(private readonly enquiryService: EnquiryService) {}

  create = async (req: Request, res: Response): Promise<void> => {
    await this.enquiryService.submitEnquiry(req.body as EnquiryInput);
    res.status(201).json({ message: 'Thank you for your enquiry.' });
  };
}
