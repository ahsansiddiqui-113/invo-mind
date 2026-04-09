import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { google } from 'googleapis';
import { EmailService } from '../emails/email.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class GmailService {
  private readonly logger = new Logger(GmailService.name);

  constructor(
    private readonly emailService: EmailService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async syncInvoiceEmails(userId: string): Promise<number> {
    const user = await this.usersService.findById(userId);

    const oauth2Client = new google.auth.OAuth2(
      this.configService.getOrThrow<string>('GOOGLE_CLIENT_ID'),
      this.configService.getOrThrow<string>('GOOGLE_CLIENT_SECRET'),
      this.configService.getOrThrow<string>('GOOGLE_CALLBACK_URL'),
    );

    oauth2Client.setCredentials({
      access_token: user.accessToken,
      refresh_token: user.refreshToken,
    });

    // Persist refreshed tokens automatically
    oauth2Client.on('tokens', async (tokens) => {
      const update: Record<string, string> = {};
      if (tokens.access_token) update.accessToken = tokens.access_token;
      if (tokens.refresh_token) update.refreshToken = tokens.refresh_token;
      if (Object.keys(update).length) {
        await this.usersService.update(userId, update);
      }
    });

    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

    let pageToken: string | undefined;
    let synced = 0;

    do {
      const listRes = await gmail.users.messages.list({
        userId: 'me',
        q: 'invoice OR receipt OR subscription',
        maxResults: 100,
        ...(pageToken ? { pageToken } : {}),
      });

      pageToken = listRes.data.nextPageToken ?? undefined;
      const messages = listRes.data.messages ?? [];

      for (const msg of messages) {
        if (!msg.id) continue;

        const existing = await this.emailService.findByGmailMessageId(msg.id);
        if (existing) continue;

        try {
          const full = await gmail.users.messages.get({
            userId: 'me',
            id: msg.id,
            format: 'full',
          });

          const payload = full.data.payload;
          const headers = payload?.headers ?? [];

          const subject =
            headers.find((h) => h.name?.toLowerCase() === 'subject')?.value ?? '(no subject)';
          const from = headers.find((h) => h.name?.toLowerCase() === 'from')?.value ?? '';
          const dateHeader = headers.find((h) => h.name?.toLowerCase() === 'date')?.value;
          const receivedAt = dateHeader ? new Date(dateHeader) : new Date();
          const snippet = full.data.snippet ?? '';
          const body = this.extractBody(payload);

          await this.emailService.create({
            userId,
            subject,
            from,
            snippet,
            body,
            receivedAt: receivedAt.toISOString(),
            gmailMessageId: msg.id,
          });

          synced++;
        } catch (err) {
          this.logger.warn(`Failed to fetch message ${msg.id}: ${(err as Error).message}`);
        }
      }
    } while (pageToken);

    return synced;
  }

  private extractBody(payload: any): string {
    if (!payload) return '';

    if (payload.body?.data) {
      return Buffer.from(payload.body.data, 'base64').toString('utf-8');
    }

    for (const part of payload.parts ?? []) {
      const mimeType: string = part.mimeType ?? '';
      if (mimeType === 'text/plain' || mimeType === 'text/html') {
        if (part.body?.data) {
          return Buffer.from(part.body.data, 'base64').toString('utf-8');
        }
      }
      const nested = this.extractBody(part);
      if (nested) return nested;
    }

    return '';
  }
}
