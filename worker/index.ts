export default {
  fetch(request) {
    const { pathname, searchParams } = new URL(request.url)

    if (pathname === '/api/hello') {
      const name = searchParams.get('name')?.trim() || 'мир'
      return Response.json({
        message: `Привет, ${name}!`,
        time: new Date().toISOString(),
      })
    }

    return new Response('Not found', { status: 404 })
  },
} satisfies ExportedHandler<Env>
