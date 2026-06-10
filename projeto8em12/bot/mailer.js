// Notificações por email para teamdiou@gmail.com a cada novo lead
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

function buildHtml(lead) {
  const {
    nome = '-', email = '-', whatsapp = '-',
    sexo, objetivo = '-', nivel = '-',
    idade = '-', peso = '-', altura = '-',
    gordura = '-', massa = '-',
    utm_source = 'Direto', utm_medium = '-', utm_campaign = '-',
    timestamp,
  } = lead;

  const sexoLabel = sexo === 'F' ? 'Feminino' : sexo === 'M' ? 'Masculino' : '-';
  const data = timestamp
    ? new Date(timestamp).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })
    : new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

  const row = (label, value) =>
    `<tr><td style="padding:6px 0;color:#666;font-size:14px;width:160px">${label}</td><td style="padding:6px 0;color:#111;font-size:14px">${value}</td></tr>`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 0">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:8px;overflow:hidden;max-width:600px">

        <!-- Header -->
        <tr>
          <td style="background:#FF6A00;padding:24px 32px;text-align:center">
            <span style="color:#fff;font-size:22px;font-weight:bold;letter-spacing:1px">⚡ PROJETO 8 EM 12</span>
          </td>
        </tr>

        <!-- Título -->
        <tr>
          <td style="padding:32px 32px 8px;text-align:center">
            <p style="margin:0;font-size:26px;font-weight:bold;color:#111">Nova conversão realizada!</p>
          </td>
        </tr>

        <!-- Nome do lead -->
        <tr>
          <td style="padding:8px 32px 24px;text-align:center">
            <p style="margin:0;font-size:22px;color:#FF6A00;font-weight:bold">${nome}</p>
            <p style="margin:4px 0 0;font-size:13px;color:#999">${data}</p>
          </td>
        </tr>

        <!-- Divisor -->
        <tr><td style="padding:0 32px"><hr style="border:none;border-top:1px solid #eee"></td></tr>

        <!-- Detalhes -->
        <tr>
          <td style="padding:24px 32px">
            <p style="margin:0 0 16px;font-size:16px;font-weight:bold;color:#333">Detalhes da conversão:</p>
            <table width="100%" cellpadding="0" cellspacing="0">
              ${row('Nome', nome)}
              ${row('Email', email)}
              ${row('WhatsApp', whatsapp)}
              ${row('Sexo', sexoLabel)}
              ${row('Objetivo', objetivo)}
              ${row('Nível', nivel)}
              ${row('Idade', idade !== '-' ? `${idade} anos` : '-')}
              ${row('Peso', peso !== '-' ? `${peso} kg` : '-')}
              ${row('Altura', altura !== '-' ? `${altura} cm` : '-')}
              ${row('Meta gordura', gordura !== '-' ? `-${gordura} kg` : '-')}
              ${row('Meta massa', massa !== '-' ? `+${massa} kg` : '-')}
              ${row('Origem', utm_source)}
              ${utm_medium !== '-' ? row('Mídia', utm_medium) : ''}
              ${utm_campaign !== '-' ? row('Campanha', utm_campaign) : ''}
            </table>
          </td>
        </tr>

        <!-- Divisor -->
        <tr><td style="padding:0 32px"><hr style="border:none;border-top:1px solid #eee"></td></tr>

        <!-- Botão CRM -->
        <tr>
          <td style="padding:24px 32px;text-align:center">
            <a href="https://teamdiou.com.br/admin.html"
               style="display:inline-block;background:#FF6A00;color:#fff;padding:12px 32px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:15px">
              Ver lead no CRM
            </a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f9f9f9;padding:16px 32px;text-align:center;border-top:1px solid #eee">
            <p style="margin:0;font-size:12px;color:#aaa">Projeto 8 EM 12 · Notificação automática de leads</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

async function notificarEmailNovoLead(lead) {
  const destino = process.env.EMAIL_DESTINO;
  if (!destino || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('[Mailer] Variáveis de email não configuradas, pulando notificação.');
    return;
  }

  const nome = lead.nome || 'Lead sem nome';
  const origem = lead.utm_source || 'direto';

  try {
    await transporter.sendMail({
      from: `"Bot 8 EM 12" <${process.env.EMAIL_USER}>`,
      to: destino,
      subject: `[leads] Novo lead: ${nome} — origem: ${origem}`,
      html: buildHtml(lead),
    });
    console.log(`[Mailer] Email enviado para ${destino} — lead: ${nome}`);
  } catch (err) {
    console.error('[Mailer] Erro ao enviar email:', err.message);
  }
}

module.exports = { notificarEmailNovoLead };
