export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN; // Inserisci il token qui o in env
  const GUILD_ID = process.env.GUILD_ID; // ID del server Discord

  if (!DISCORD_BOT_TOKEN || !GUILD_ID) {
    return res.status(500).json({ message: 'Configurazione mancante' });
  }

  try {
    const response = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}?with_counts=true`, {
      headers: {
        'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error('Errore nell\'ottenere i dati da Discord');
    }

    const data = await response.json();
    const memberCount = data.approximate_member_count || 0;

    res.status(200).json({ count: memberCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Errore interno del server' });
  }
}