import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type ContactPayload = {
    nom: string;
    prenom: string;
    mail: string;
    societe: string;
    message: string;
    honeypot: string;
};

type ContactResponseStatus = 'success' | 'error';

type ParsedRequestBody = {
    body: unknown;
    isFormSubmission: boolean;
};

const defaultRecipient = 'ioni.letell@gmail.com';
const defaultSender = 'Portfolio Contact <onboarding@resend.dev>';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const resendEndpoint = 'https://api.resend.com/emails';
const resendTimeoutMs = 12_000;

type ResendSendResult = {
    ok: boolean;
    status: number;
    body: string;
};

const sanitizeEnv = (value: string | undefined): string => {
    if (!value) {
        return '';
    }

    return value.trim().replace(/^['"]|['"]$/g, '');
};

const resolveResendApiKey = (): string =>
    sanitizeEnv(process.env.RESEND_API_KEY) ||
    sanitizeEnv(process.env.RESEND_KEY) ||
    sanitizeEnv(process.env.RESEND_TOKEN) ||
    '';

const normalizeField = (value: unknown, maxLength: number): string => {
    if (typeof value !== 'string') {
        return '';
    }

    return value
        .replace(/\r\n/g, '\n')
        .replace(/\u0000/g, '')
        .trim()
        .slice(0, maxLength);
};

const normalizePayload = (body: unknown): ContactPayload => {
    const data = typeof body === 'object' && body !== null ? body as Record<string, unknown> : {};
    const honeypotRaw = data.contact_hp ?? data.website;

    return {
        nom: normalizeField(data.nom, 80),
        prenom: normalizeField(data.prenom, 80),
        mail: normalizeField(data.mail, 160),
        societe: normalizeField(data.societe, 120),
        message: normalizeField(data.message, 5000),
        honeypot: normalizeField(honeypotRaw, 120),
    };
};

const escapeHtml = (value: string): string =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const buildTextEmail = (payload: ContactPayload): string => {
    const companyLabel = payload.societe || 'Non renseignee';

    return [
        'Nouveau message depuis le formulaire de contact du portfolio.',
        '',
        `Nom: ${payload.nom}`,
        `Prenom: ${payload.prenom}`,
        `Email: ${payload.mail}`,
        `Societe: ${companyLabel}`,
        '',
        'Message:',
        payload.message,
    ].join('\n');
};

const buildHtmlEmail = (payload: ContactPayload): string => {
    const companyLabel = payload.societe || 'Non renseignee';
    const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />');

    return `
        <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
            <h2 style="margin: 0 0 16px 0;">Nouveau message portfolio</h2>
            <p style="margin: 0 0 8px 0;"><strong>Nom :</strong> ${escapeHtml(payload.nom)}</p>
            <p style="margin: 0 0 8px 0;"><strong>Prenom :</strong> ${escapeHtml(payload.prenom)}</p>
            <p style="margin: 0 0 8px 0;"><strong>Email :</strong> ${escapeHtml(payload.mail)}</p>
            <p style="margin: 0 0 16px 0;"><strong>Societe :</strong> ${escapeHtml(companyLabel)}</p>
            <p style="margin: 0 0 6px 0;"><strong>Message :</strong></p>
            <p style="margin: 0;">${safeMessage}</p>
        </div>
    `;
};

const validatePayload = (payload: ContactPayload): string | null => {
    if (payload.honeypot) {
        return 'Requete invalide.';
    }

    if (!payload.nom || !payload.prenom || !payload.mail || !payload.message) {
        return 'Merci de remplir tous les champs obligatoires.';
    }

    if (!emailPattern.test(payload.mail)) {
        return 'Veuillez saisir une adresse email valide.';
    }

    if (payload.message.length < 10) {
        return 'Le message est trop court.';
    }

    return null;
};

const isFormRequest = (contentType: string): boolean =>
    contentType.includes('application/x-www-form-urlencoded') ||
    contentType.includes('multipart/form-data');

const parseRequestBody = async (request: Request): Promise<ParsedRequestBody> => {
    const contentType = request.headers.get('content-type')?.toLowerCase() ?? '';

    if (isFormRequest(contentType)) {
        const formData = await request.formData();
        const entries = Array.from(formData.entries()).map(([key, value]) => [key, typeof value === 'string' ? value : '']);

        return {
            body: Object.fromEntries(entries),
            isFormSubmission: true,
        };
    }

    return {
        body: await request.json(),
        isFormSubmission: false,
    };
};

const isFromAddressError = (errorText: string): boolean =>
    /(from address|invalid from|verify.*domain|domain.*verified|sender.*verified)/i.test(errorText);

const isRecipientRestrictionError = (errorText: string): boolean =>
    /(testing emails|your own email address|recipient.*not.*verified)/i.test(errorText);

const sendWithResend = async (
    apiKey: string,
    payload: ContactPayload,
    senderEmail: string,
    recipientEmail: string,
): Promise<ResendSendResult> => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), resendTimeoutMs);

    try {
        const resendResponse = await fetch(resendEndpoint, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            cache: 'no-store',
            signal: controller.signal,
            body: JSON.stringify({
                from: senderEmail,
                to: [recipientEmail],
                reply_to: payload.mail,
                subject: `Nouveau message portfolio - ${payload.prenom} ${payload.nom}`,
                text: buildTextEmail(payload),
                html: buildHtmlEmail(payload),
            }),
        });

        const responseBody = await resendResponse.text();

        return {
            ok: resendResponse.ok,
            status: resendResponse.status,
            body: responseBody,
        };
    } catch (error) {
        const isAbortError = error instanceof Error && error.name === 'AbortError';

        return {
            ok: false,
            status: isAbortError ? 504 : 500,
            body: isAbortError ? 'Resend request timeout' : String(error),
        };
    } finally {
        clearTimeout(timeout);
    }
};

const redirectToContact = (request: Request, status: ContactResponseStatus) => {
    const redirectUrl = new URL('/', request.url);

    redirectUrl.searchParams.set('contact', status);
    redirectUrl.hash = 'contact';

    return NextResponse.redirect(redirectUrl, 303);
};

export async function POST(request: Request) {
    let parsedBody: ParsedRequestBody;

    try {
        parsedBody = await parseRequestBody(request);
    } catch {
        return NextResponse.json({ message: 'Requete invalide.' }, { status: 400 });
    }

    const { body, isFormSubmission } = parsedBody;
    const payload = normalizePayload(body);
    const validationError = validatePayload(payload);

    if (validationError) {
        if (isFormSubmission) {
            return redirectToContact(request, 'error');
        }

        return NextResponse.json({ message: validationError }, { status: 400 });
    }

    const resendApiKey = resolveResendApiKey();
    const configuredRecipient = sanitizeEnv(process.env.CONTACT_TO_EMAIL) || defaultRecipient;
    const configuredSender = sanitizeEnv(process.env.CONTACT_FROM_EMAIL) || defaultSender;

    if (!resendApiKey) {
        if (isFormSubmission) {
            return redirectToContact(request, 'error');
        }

        return NextResponse.json(
            { message: 'Configuration email incomplete cote serveur (RESEND_API_KEY manquante).' },
            { status: 500 }
        );
    }

    try {
        let senderEmail = configuredSender;
        let recipientEmail = configuredRecipient;
        let resendResult = await sendWithResend(resendApiKey, payload, senderEmail, recipientEmail);

        // Retry with safe defaults on common Resend production configuration errors.
        if (!resendResult.ok) {
            const lowerError = resendResult.body.toLowerCase();
            const shouldFallbackSender = isFromAddressError(lowerError) && senderEmail !== defaultSender;
            const shouldFallbackRecipient = isRecipientRestrictionError(lowerError) && recipientEmail !== defaultRecipient;

            if (shouldFallbackSender || shouldFallbackRecipient) {
                senderEmail = shouldFallbackSender ? defaultSender : senderEmail;
                recipientEmail = shouldFallbackRecipient ? defaultRecipient : recipientEmail;
                resendResult = await sendWithResend(resendApiKey, payload, senderEmail, recipientEmail);
            }
        }

        if (!resendResult.ok) {
            console.error('Contact API / Resend error:', {
                status: resendResult.status,
                body: resendResult.body,
                sender: configuredSender,
                recipient: configuredRecipient,
            });

            if (isFormSubmission) {
                return redirectToContact(request, 'error');
            }

            return NextResponse.json(
                { message: "Impossible d'envoyer le message pour le moment." },
                { status: 502 }
            );
        }

        if (isFormSubmission) {
            return redirectToContact(request, 'success');
        }

        return NextResponse.json({ message: 'Message envoye avec succes.' }, { status: 200 });
    } catch (error) {
        console.error('Contact API unexpected error:', error);

        if (isFormSubmission) {
            return redirectToContact(request, 'error');
        }

        return NextResponse.json(
            { message: "Impossible d'envoyer le message pour le moment." },
            { status: 500 }
        );
    }
}
