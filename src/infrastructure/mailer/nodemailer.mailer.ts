import * as nodemailer from 'nodemailer';
import { Injectable, Logger } from '@nestjs/common';
import { IMailer } from 'src/domain/interfaces/mailer.interface';

@Injectable()
export class NodemailerMailer implements IMailer {
  private transporter: nodemailer.Transporter;
  private logger = new Logger(NodemailerMailer.name);

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER_ADMIN,
        pass: process.env.PASSWORD_EMAIL,
      },
    });
  }

  async send(to: string, subject: string, html: string): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.EMAIL_USER_ADMIN,
        to,
        subject,
        html,
      });
    } catch (error: unknown) {
      this.logger.error("Échec de l'envoi de l'email", error);
      throw new Error("Échec de l'envoi de l'email");
    }
  }
}
