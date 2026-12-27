import { fetchGitHubPins } from '../server/githubPins.js'

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'Access-Control-Allow-Origin': '*',
}

export default {
  async fetch(request) {
    if (new URL(request.url).pathname !== '/api/github-pins') {
      return new Response(JSON.stringify({ error: 'Not found.' }), { status: 404, headers })
    }
    if (request.method !== 'GET') {
      return new Response(JSON.stringify({ error: 'Method not allowed.' }), { status: 405, headers })
    }
    try {
      return new Response(JSON.stringify(await fetchGitHubPins()), { headers })
    } catch {
      return new Response(JSON.stringify({ error: 'Unable to read GitHub profile pins.' }), {
        status: 502,
        headers,
      })
    }
  },
}
