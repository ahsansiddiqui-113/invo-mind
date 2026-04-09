import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { EmailService } from '../modules/emails/email.service';
import { SubscriptionsService } from '../modules/subscription/subscriptions.service';

interface ParsedSubscription {
  serviceName: string;
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly' | 'weekly' | 'one-time';
  renewalDate: string | null;
  category: string;
}

@Injectable()
export class AiParserService {
  private readonly logger = new Logger(AiParserService.name);
  private readonly openai: OpenAI;

  constructor(
    private readonly emailService: EmailService,
    private readonly subscriptionsService: SubscriptionsService,
    private readonly configService: ConfigService,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.getOrThrow<string>('OPENAI_API_KEY'),
    });
  }

  async parseForUser(userId: string): Promise<number> {
    const emails = await this.emailService.findUnparsedByUserId(userId);
    let parsed = 0;

    for (const email of emails) {
      try {
        const result = await this.parseEmail(email.subject, email.body ?? email.snippet);
        if (!result) {
          // Not a subscription email — mark parsed to avoid re-processing
          await this.emailService.markAsParsed(email._id.toString());
          continue;
        }

        await this.subscriptionsService.create({
          userId,
          serviceName: result.serviceName,
          price: result.price,
          currency: result.currency,
          billingCycle: result.billingCycle,
          renewalDate: result.renewalDate ?? undefined,
          category: result.category,
          sourceEmailId: email._id.toString(),
        });

        await this.emailService.markAsParsed(email._id.toString());
        parsed++;
      } catch (err) {
        this.logger.warn(
          `Failed to parse email ${email._id.toString()}: ${(err as Error).message}`,
        );
      }
    }

    return parsed;
  }

  private async parseEmail(
    subject: string,
    body: string,
  ): Promise<ParsedSubscription | null> {
    const prompt = `You are an invoice and subscription data extractor.
Given the email subject and body below, determine if it is a subscription, invoice, or receipt for a recurring service.
Always respond with a JSON object with a single "result" key.
If it IS a subscription/invoice, set "result" to an object matching this schema:
{
  "serviceName": string,        // e.g. "Netflix", "Spotify"
  "price": number,              // numeric amount, no currency symbol
  "currency": string,           // e.g. "USD", "EUR"
  "billingCycle": "monthly" | "yearly" | "weekly" | "one-time",
  "renewalDate": string | null, // ISO 8601 date or null
  "category": string            // e.g. "streaming", "productivity", "cloud", "other"
}
If the email is NOT a subscription/invoice, set "result" to null.
Example not a subscription: {"result": null}
Example is a subscription: {"result": {"serviceName": "Netflix", "price": 15.99, "currency": "USD", "billingCycle": "monthly", "renewalDate": null, "category": "streaming"}}

Subject: ${subject}

Body (first 2000 chars):
${body.slice(0, 2000)}`;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0,
    });

    const content = response.choices[0]?.message?.content ?? '{"result": null}';

    try {
      const parsed = JSON.parse(content) as { result: ParsedSubscription | null };
      return parsed.result ?? null;
    } catch {
      this.logger.warn(`OpenAI returned non-JSON: ${content}`);
      return null;
    }
  }
}
