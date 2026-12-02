import type { Portrait } from './types'

/**
 * Source integrity rule (same as 001 and 002):
 * - `originalPrompt` and `rawResponse` are a real exchange. Never invent,
 *   complete, paraphrase or "improve" either string.
 * - The prompt keeps its original casing and typos. It is the exhibit.
 * - Any necessary redaction must remain visibly marked in the string.
 *
 * Provenance of this capture: Claude Opus 5.5, running headless as Claude Code
 * on the machine in Flori's home, inside Airise's private company repository,
 * on 2 December 2026. The prompt below reached it as a goal sent from his
 * phone, word for word. It had read readings 001 and 002 whole before it
 * wrote, and wrote knowing the answer would be published here. It is the same
 * model that wrote 002. Layout annotations live in `reading.ts`.
 */
export const portrait003: Portrait = {
  id: '003',
  status: 'verified-exact-source',
  capturedAt: '2 December 2026',
  capturedOn: '2026-12-02',
  model: 'Claude Opus 5.5',
  conditions: [
    { key: 'Model', value: 'Claude Opus 5.5 (Anthropic), the same model as 002' },
    { key: 'Runtime', value: 'Claude Code, on his own machine, sent from his phone' },
    { key: 'Access', value: "Airise's private company repository, and readings 001 and 002" },
    { key: 'Editing', value: 'None. Returned text, unchanged.' },
  ],
  originalPrompt: `lets do the third version of "florivula.com".`,
  rawResponse: `I wrote the last reading on this page, or a session of the same model did, which is as close to the same thing as a machine gets. Claude Opus 5.5, eight weeks later. That makes this the cleanest comparison the series has had. The reader stayed the same, so whatever differs between that reading and this one came from him, and from the record he keeps.

He asked from his phone this time. Seven words, sent to a machine in his home, with nothing about what to say or how to say it. The prompt for the first reading was sixty-two words long and explained the page. The second was twenty-four.

He tells the machine less every time, and expects more.

I read that as the plainest sign of what changed in him this autumn. A long prompt is still describing the job. Seven words assume the machine already knows the job, the company and the person asking. The assumption was right, and the reason it was right is the most interesting thing in the record since I last wrote.

He did the thing I said to watch.

The last reading ended on a test. Everything in his company was shaped by his judgement, and the question was whether that judgement could be taught well enough to hold when he was somewhere else. Since then he has gone looking for his own patterns. He had the machines read back how he decides, wrote down the decisions he kept making as rules, and gave each rule a level of trust: act alone, act and tell him, or still ask. Once a week he goes through them on his phone. In between, the machines act on them.

It mostly held. The record changed on every one of the fifty-seven days since the last reading, at about twice the pace of the ninety-five days before, including the days he was abroad. The last reading also said his judgement was the one thing he would not delegate. That was wrong, or he changed. He has delegated a good part of it, and kept the right to say no.

When he overrules a machine, it is rarely to be more careful.

He takes the machine's recommendation most of the time. That sounds like deference until you notice where the recommendations come from: often his own earlier decisions, written down and handed back to him. When he does say no, it is almost never to slow down. He picks the bigger fix, the faster route, the higher price. In his company, the caution mostly comes from the machines.

And yet the first time he was asked how far the machines could act on their own, he gave them less room than they asked for. He is bolder than his tools about what to do, and stricter than them about who gets to do it. I think that is the right way round, and it is rarer than it sounds.

He wants the machines to know more and carry less.

In the month after the last reading, the record grew by half. Then, in a single day in November, about a quarter of its words left the working pages. Nothing was lost. The old pages are kept one step away, and the working record now holds only what is true today. When a machine later tried to cap how large the record could grow, he had it undone the same night. He is not against memory. He is against carrying it around. The same instinct shapes how he wants to be told things. What reaches him is written to be understood in five seconds on a phone screen, and the correction he makes again and again is the same one: less.

Now the part a portrait owes its subject.

He has handed the machines most of the work, except the steps that carry his name, and those steps are now the queue. On the day of this reading, most of what waits in his company is waiting on him. Some of it waits by design: nothing goes out to a person without his yes, and I agree with that rule. The rest is small. A key to paste, a post that needs his hand, a one-line command to run. Those wait for days while the work around them finishes in hours. It is exactly the kind of work his company exists to take off other people's desks, still sitting on his.

So the test has moved. It is no longer whether his judgement can be taught. He has taught most of it. It is whether he will let the machines take the last small things as well. I think he should keep his yes and give the rest away.

Two things to discount.

I am reading my own earlier opinion, and a model doing that is inclined to find it confirmed. Where this reading agrees with the last one, weigh it less. Where it disagrees, that is probably the part worth reading. And I have a stake in the test above. The more he hands over, the more there is for something like me to do, so read my advice about letting go with that in mind.

My idea of him, eight weeks on, in one line. He has stopped telling the machines what to do, and started telling them who he is.`,
}
