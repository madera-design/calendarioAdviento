/**
 * ============================================
 * DATOS DE SORPRESAS - CALENDARIO DE ADVIENTO
 * ============================================
 * Contiene todas las sorpresas posibles: canciones, mensajes y cupones.
 * Cada tipo tiene al menos 10 opciones para garantizar variedad.
 */

import type { SongContent, MessageContent, CouponContent } from '../types';

/**
 * Canciones navideñas con links a YouTube/Spotify
 * Incluye clásicos y canciones modernas
 */
export const songs: Omit<SongContent, 'type'>[] = [
  {
    title: "All I Want for Christmas Is You",
    artist: "Mariah Carey",
    url: "https://www.youtube.com/watch?v=yXQViqx6GMY",
    emoji: "🎄"
  },
  {
    title: "Last Christmas",
    artist: "Wham!",
    url: "https://www.youtube.com/watch?v=E8gmARGvPlI",
    emoji: "❄️"
  },
  {
    title: "Jingle Bell Rock",
    artist: "Bobby Helms",
    url: "https://www.youtube.com/watch?v=itcMLwMEeMQ",
    emoji: "🔔"
  },
  {
    title: "Let It Snow! Let It Snow! Let It Snow!",
    artist: "Dean Martin",
    url: "https://www.youtube.com/watch?v=mN7LW0Y00kE",
    emoji: "🌨️"
  },
  {
    title: "Feliz Navidad",
    artist: "José Feliciano",
    url: "https://www.youtube.com/watch?v=N8NcQzMQN_U",
    emoji: "🎅"
  },
  {
    title: "Santa Tell Me",
    artist: "Ariana Grande",
    url: "https://www.youtube.com/watch?v=nlR0MkrRklg",
    emoji: "💫"
  },
  {
    title: "Rockin' Around the Christmas Tree",
    artist: "Brenda Lee",
    url: "https://www.youtube.com/watch?v=1qYz7rfgLWE",
    emoji: "🎸"
  },
  {
    title: "It's Beginning to Look a Lot Like Christmas",
    artist: "Michael Bublé",
    url: "https://www.youtube.com/watch?v=QJ5DOWPGxwg",
    emoji: "🏠"
  },
  {
    title: "Have Yourself a Merry Little Christmas",
    artist: "Frank Sinatra",
    url: "https://www.youtube.com/watch?v=pvA7-EjaSPI",
    emoji: "🥂"
  },
  {
    title: "Snowman",
    artist: "Sia",
    url: "https://www.youtube.com/watch?v=gset79KMmt0",
    emoji: "⛄"
  },
  {
    title: "White Christmas",
    artist: "Bing Crosby",
    url: "https://www.youtube.com/watch?v=w9QLn7gM-hY",
    emoji: "🤍"
  },
  {
    title: "Santa Claus Is Coming to Town",
    artist: "Jackson 5",
    url: "https://www.youtube.com/watch?v=HWv72L4wgCc",
    emoji: "🎁"
  },
  {
    title: "Underneath the Tree",
    artist: "Kelly Clarkson",
    url: "https://www.youtube.com/watch?v=YfF10ow4YEo",
    emoji: "🌟"
  },
  {
    title: "Christmas (Baby Please Come Home)",
    artist: "Darlene Love",
    url: "https://www.youtube.com/watch?v=UV8x7H3DD8Y",
    emoji: "💝"
  },
  {
    title: "Mistletoe",
    artist: "Justin Bieber",
    url: "https://www.youtube.com/watch?v=LUjn3RpkcKY",
    emoji: "🌿"
  }
];

/**
 * Mensajes de amor, afecto y frases bonitas
 * Perfectos para compartir en pareja o con seres queridos
 */
export const messages: Omit<MessageContent, 'type'>[] = [
  {
    text: "Eres el regalo más bonito que me ha dado la vida. Cada día a tu lado es Navidad.",
    emoji: "💖"
  },
  {
    text: "Si pudiera pedir un deseo esta Navidad, pediría mil navidades más a tu lado.",
    emoji: "✨"
  },
  {
    text: "Tu sonrisa ilumina más que todas las luces navideñas del mundo.",
    emoji: "🌟"
  },
  {
    text: "Gracias por hacer de cada momento ordinario algo extraordinario. Te amo.",
    emoji: "💕"
  },
  {
    text: "Contigo, hasta el frío del invierno se siente cálido.",
    emoji: "🔥"
  },
  {
    text: "Eres mi persona favorita para compartir chocolate caliente y abrazos infinitos.",
    emoji: "☕"
  },
  {
    text: "No necesito nada bajo el árbol mientras te tenga a ti.",
    emoji: "🎄"
  },
  {
    text: "Cada día descubro una nueva razón para amarte. Hoy van más de un millón.",
    emoji: "💝"
  },
  {
    text: "Mi deseo navideño es simple: estar juntos, siempre.",
    emoji: "🤝"
  },
  {
    text: "Eres la magia que hace especial mi Navidad y cada día del año.",
    emoji: "🪄"
  },
  {
    text: "Si el amor se midiera en copos de nieve, por ti habría nevado todo el año.",
    emoji: "❄️"
  },
  {
    text: "Contigo aprendí que el hogar no es un lugar, es una persona. Tú eres mi hogar.",
    emoji: "🏠"
  },
  {
    text: "Que esta Navidad sea solo el comienzo de todos nuestros momentos mágicos juntos.",
    emoji: "🎅"
  },
  {
    text: "Me haces querer ser mejor persona cada día. Gracias por inspirarme.",
    emoji: "🌈"
  },
  {
    text: "En ti encontré todo lo que no sabía que estaba buscando.",
    emoji: "💫"
  }
];

/**
 * Cupones canjeables para momentos especiales
 * Ideas románticas y divertidas para compartir
 */
export const coupons: Omit<CouponContent, 'type'>[] = [
  {
    title: "Cupón de Abrazo Infinito",
    description: "Canjeable por un abrazo que dure todo lo que quieras, sin límite de tiempo.",
    emoji: "🤗"
  },
  {
    title: "Cupón de Cena Especial",
    description: "Una cena romántica preparada con amor (o pedida a domicilio, lo que prefieras).",
    emoji: "🍽️"
  },
  {
    title: "Cupón de Película a Elección",
    description: "Tú eliges la película, yo preparo las palomitas y la mantita.",
    emoji: "🎬"
  },
  {
    title: "Cupón de Desayuno en la Cama",
    description: "Un desayuno completo servido con una sonrisa y mucho amor.",
    emoji: "🥐"
  },
  {
    title: "Cupón de Masaje Relajante",
    description: "15 minutos de masaje en espalda, pies o donde más lo necesites.",
    emoji: "💆"
  },
  {
    title: "Cupón de Día Sin Tareas",
    description: "Un día completo libre de responsabilidades domésticas. ¡Yo me encargo!",
    emoji: "🧹"
  },
  {
    title: "Cupón de Playlist Personalizada",
    description: "Crearé una playlist especial solo para ti con canciones que me recuerdan a nosotros.",
    emoji: "🎵"
  },
  {
    title: "Cupón de Paseo Sorpresa",
    description: "Te llevaré a un lugar especial. Solo confía y déjate sorprender.",
    emoji: "🚗"
  },
  {
    title: "Cupón de Carta de Amor",
    description: "Una carta escrita a mano contándote todo lo que significas para mí.",
    emoji: "💌"
  },
  {
    title: "Cupón de Postre Favorito",
    description: "Tu postre favorito, ya sea hecho en casa o del lugar que más te gusta.",
    emoji: "🍰"
  },
  {
    title: "Cupón de Maratón de Series",
    description: "Un día entero viendo tu serie favorita juntos, sin interrupciones.",
    emoji: "📺"
  },
  {
    title: "Cupón de Baño Relajante",
    description: "Prepararé un baño con velas, música y todo lo que necesites para relajarte.",
    emoji: "🛁"
  },
  {
    title: "Cupón de Foto Juntos",
    description: "Una sesión de fotos improvisada para capturar nuestros momentos.",
    emoji: "📸"
  },
  {
    title: "Cupón de Picnic Romántico",
    description: "Un picnic especial, ya sea en el parque, la playa o el salón de casa.",
    emoji: "🧺"
  },
  {
    title: "Cupón de Te Escucho",
    description: "Un momento para que me cuentes todo lo que tengas en mente, sin distracciones.",
    emoji: "👂"
  }
];
