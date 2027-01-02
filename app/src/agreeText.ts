/** What's sent to whom when something is made. They're asked once, for every kind. The privacy page says the same, so change them together. */
export const agreeText = ({ name, maker }: { name: string; maker: string }) => `To make things for you, Punchy Mango sends your words, or the words on the card, and the photos you add, also when they show people, to a company called fal. It passes them to the company that makes the model you pick, such as ${maker} for ${name}.

For a talking ad, your script goes to ElevenLabs first, which makes the voice. Then that voice, your photo and what you say about how they move go to HeyGen.

Some of these companies, such as ElevenLabs and HeyGen, may use what they get to improve their AI.`;
