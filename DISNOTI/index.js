require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  Partials
} = require('discord.js');

const cron = require('node-cron');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildMessages
  ],
  partials: [
    Partials.Message,
    Partials.Channel,
    Partials.Reaction
  ]
});

client.once('ready', async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  cron.schedule(
    '29 22 * * *',
    async () => {
      try {
        const channel = await client.channels.fetch(
          process.env.CHANNEL_ID
        );

        const msg = await channel.send(
`@everyone

💊 ถึงเวลากินยาแล้ว

กด ✅ เมื่อกินแล้ว`
        );

        await msg.react('✅');

        console.log('📨 Reminder sent');
      } catch (err) {
        console.error(err);
      }
    },
    {
      timezone: 'Asia/Bangkok'
    }
  );
});

// เมื่อมีคนกด reaction
client.on('messageReactionAdd', async (reaction, user) => {
  try {
    if (user.bot) return;

    if (reaction.partial) {
      await reaction.fetch();
    }

    // ถ้ากด ✅
   if (reaction.emoji.name === '✅') {

  await reaction.message.edit(
`💖 เก่งมากครับแฟน มาจุ้บเลยย 😘`
  );

  await reaction.message.reactions.removeAll();

}
  } catch (err) {
    console.error(err);
  }
});

client.login(process.env.TOKEN);