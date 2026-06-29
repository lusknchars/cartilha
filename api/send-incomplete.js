export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(200).json({ skipped: true, reason: 'sem RESEND_API_KEY' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const { email, nome = 'produtor(a)', etapa = 'Identificação',
          link = 'https://cartilha-site.vercel.app' } = body || {};
  if (!email) return res.status(400).json({ error: 'email obrigatório' });
  // Fallback de demo: sem domínio verificado, a Resend só entrega na caixa da conta.
  // DEMO_TO redireciona QUALQUER destinatário para essa caixa, mantendo o e-mail real no conteúdo.
  const demoTo = process.env.DEMO_TO;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'CARtilha <onboarding@resend.dev>',
        to: [demoTo || email],
        subject: 'Seu cadastro no CAR ficou pela metade',
        html: emailHtml({ nome, etapa, link, destino: demoTo ? email : '' }),
      }),
    });
    const data = await r.json().catch(() => ({}));
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok, data });
  } catch (e) {
    return res.status(502).json({ ok: false, error: String(e && e.message || e) });
  }
}

function emailHtml({ nome, etapa, link, destino }) {
  return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;color:#1b1b1b">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e6e6e6">
    <div style="height:6px;background:linear-gradient(90deg,#168821 25%,#FFCD07 25% 50%,#1351B4 50% 75%,#2670e8 75%)"></div>
    <div style="padding:28px 30px">
      <p style="font-size:12px;letter-spacing:.12em;color:#1351B4;font-weight:bold;text-transform:uppercase;margin:0 0 8px">Cadastro Ambiental Rural</p>
      <h1 style="font-size:24px;margin:0 0 12px">Oi, ${nome}. Faltou pouco! 🌱</h1>
      <p style="font-size:16px;line-height:1.6;color:#555;margin:0 0 18px">
        Você começou o cadastro do seu imóvel no CAR e parou na etapa
        <b style="color:#1b1b1b">${etapa}</b>. É rapidinho terminar — a gente já preencheu
        quase tudo das bases públicas pra você.
      </p>
      <div style="background:#e3f5e1;border-radius:10px;padding:16px 18px;margin:0 0 22px">
        <p style="margin:0 0 8px;font-weight:bold;color:#168821">Concluindo, você garante:</p>
        <ul style="margin:0;padding-left:18px;color:#1b1b1b;font-size:15px;line-height:1.7">
          <li>Acesso a <b>crédito rural</b> (exige CAR regular)</li>
          <li>Ficar em dia com o <b>Código Florestal</b> e evitar multas</li>
          <li>Saber seu <b>déficit de Reserva Legal</b> e como regularizar (PRA/CRA)</li>
        </ul>
      </div>
      <a href="${link}" style="display:inline-block;background:#1351B4;color:#fff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px 28px;border-radius:100px">Finalizar meu cadastro →</a>
      <p style="font-size:12px;color:#999;margin:22px 0 0">A Aurora, sua assistente, continua te ajudando por voz quando você voltar.</p>
      ${destino?`<p style="font-size:11px;color:#b94a2b;margin:12px 0 0;border-top:1px solid #eee;padding-top:10px">Modo demonstração: em produção, este lembrete seria enviado para <b>${destino}</b>.</p>`:''}
    </div>
  </div></body></html>`;
}
