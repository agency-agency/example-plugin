// Derived from agency-agency/agency packages/agency/bundle/tests/chain/fixtures/git-addon (the Git plugin fixture).
export const name = 'agency-example-plugin'
export const inject = ['commands']

export const VERSION = '1.0.0'

export function apply(ctx) {
  ctx.commands.register({
    name: 'example.hello',
    summary: 'Says hello from the example plugin.',
    handler: () => ({ hello: 'agency', version: VERSION }),
  })
}
