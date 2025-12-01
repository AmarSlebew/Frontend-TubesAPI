import api from './api'

const fallback = {
  quote: 'Mulailah dari hal yang kecil walaupun dampaknya belum kau dapatkan.slebeww',
  author: 'Amar',
}

export async function fetchRandomQuote() {
  try {
    const { data } = await api.get('/quotes/random')
    return data.quote ? data : { quote: data.content || data.quote, author: data.author }
  } catch (error) {
    return fallback
  }
}